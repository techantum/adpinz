import { db } from "@/lib/db";
import { jsonError, requireRole } from "@/lib/guards";
import { decimal } from "@/lib/format";

export type LedgerPaymentItem = {
  id: string;
  transactionId: string;
  method: string;
  amount: number;
  status: string;
  paidAt: string | null;
  createdAt: string;
  notes: string;
};

export type LedgerRow = {
  id: string;
  bookingId: string;
  invoiceId: string;
  paymentId: string;
  partnerId: string;
  partner: string;
  partnerCode: string;
  partnerCity: string;
  partnerGst: string;
  partnerAddress: string;
  booking: string;
  brandName: string;
  listingId: string;
  listing: string;
  listingSlug: string;
  listingCity: string;
  listingArea: string;
  listingCategory: string;
  listingDimensions: string;
  listingIllumination: string;
  listingImage: string;
  advertiser: string;
  advertiserEmail: string;
  advertiserPhone: string;
  startDate: string;
  endDate: string;
  createdAt: string;
  subtotal: number;
  gstAmount: number;
  totalAmount: number;
  commissionRate: number;
  commissionAmount: number;
  netPartnerPayout: number;
  invoiceNumber: string;
  invoiceIssuedAt: string | null;
  amount: number;
  method: string;
  transactionId: string;
  paidAt: string | null;
  orderStatus: string;
  paymentStatus: string;
  status: string;
  channel: string;
  source: string;
  agent: string;
  agentCode: string;
  proofCount: number;
  payments: LedgerPaymentItem[];
};

export async function GET(request: Request) {
  try {
    await requireRole(["superadmin"]);
    const url = new URL(request.url);
    const kind = url.searchParams.get("kind") || "orders";
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const partnerId = url.searchParams.get("partnerId") || "";
    const statusFilter = (url.searchParams.get("status") || "").trim().toUpperCase();

    const [bookings, providers, settings] = await Promise.all([
      db.booking.findMany({
        where: partnerId ? { providerId: partnerId } : undefined,
        include: {
          listing: { include: { category: true, subcategory: true } },
          provider: true,
          advertiser: true,
          payments: true,
          invoice: true,
          agent: true,
          campaign: true,
          proofs: { select: { id: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      db.serviceProvider.findMany({
        select: { id: true, companyName: true, partnerCode: true, city: true },
        orderBy: { companyName: "asc" },
      }),
      db.platformSetting.findUnique({ where: { id: "default" } }),
    ]);

    const defaultCommission = decimal(settings?.defaultCommission ?? 10);

    const allRows = bookings
      .filter((booking) => {
        if (kind === "invoices") return Boolean(booking.invoice);
        if (kind === "payments") return booking.payments.length > 0;
        return true;
      })
      .flatMap((booking): LedgerRow[] => {
        const subtotal = decimal(booking.subtotal);
        const gstAmount = decimal(booking.gstAmount);
        const totalAmount = decimal(booking.totalAmount);
        const commissionRate = decimal(booking.provider.commissionRate ?? defaultCommission);
        const commissionAmount = Math.round((subtotal * commissionRate) / 100);
        const netPartnerPayout = Math.max(0, totalAmount - commissionAmount);
        const listingImage =
          (Array.isArray(booking.listing.imagesJson) && booking.listing.imagesJson[0]
            ? String(booking.listing.imagesJson[0])
            : "") ||
          booking.listing.subcategory?.coverImagePath ||
          booking.listing.category?.imagePath ||
          "";

        const payments: LedgerPaymentItem[] = booking.payments.map((p) => ({
          id: p.id,
          transactionId: p.transactionId,
          method: p.paymentMethod,
          amount: decimal(p.amount),
          status: p.status,
          paidAt: p.paidAt ? p.paidAt.toISOString() : null,
          createdAt: p.paidAt ? p.paidAt.toISOString() : booking.createdAt.toISOString(),
          notes: p.notes || "",
        }));

        const latestPayment = payments[0];
        const base = {
          bookingId: booking.id,
          invoiceId: booking.invoice?.id || "",
          partnerId: booking.providerId,
          partner: booking.provider.companyName,
          partnerCode: booking.provider.partnerCode || "",
          partnerCity: booking.provider.city || "",
          partnerGst: booking.provider.gstNumber || "",
          partnerAddress: booking.provider.address || "",
          booking: booking.campaignName,
          brandName: booking.campaign?.brandName || "",
          listingId: booking.listingId,
          listing: booking.listing.title,
          listingSlug: booking.listing.slug,
          listingCity: booking.listing.city,
          listingArea: booking.listing.area,
          listingCategory: booking.listing.category?.name || "",
          listingDimensions: booking.listing.dimensions,
          listingIllumination: booking.listing.illumination,
          listingImage,
          advertiser: booking.advertiser.name,
          advertiserEmail: booking.advertiser.email,
          advertiserPhone: booking.advertiser.phone || "",
          startDate: booking.startDate.toISOString(),
          endDate: booking.endDate.toISOString(),
          createdAt: booking.createdAt.toISOString(),
          subtotal,
          gstAmount,
          totalAmount,
          commissionRate,
          commissionAmount,
          netPartnerPayout,
          invoiceNumber: booking.invoice?.invoiceNumber || `INV-${booking.id.slice(-6).toUpperCase()}`,
          invoiceIssuedAt: booking.invoice?.issuedAt ? booking.invoice.issuedAt.toISOString() : null,
          orderStatus: booking.status,
          paymentStatus: latestPayment?.status || "PENDING",
          channel: booking.channel,
          source: booking.source,
          agent: booking.agent?.name || "",
          agentCode: booking.agent?.agentCode || "",
          proofCount: booking.proofs.length,
          payments,
        };

        if (kind === "payments") {
          return payments.map((payment) => ({
            ...base,
            id: payment.id,
            paymentId: payment.id,
            amount: payment.amount,
            method: payment.method,
            transactionId: payment.transactionId,
            paidAt: payment.paidAt,
            paymentStatus: payment.status,
            status: payment.status,
          }));
        }

        if (kind === "invoices") {
          const invoiceStatus = latestPayment?.status || (booking.status === "CANCELLED" ? "CANCELLED" : "PENDING");
          return [
            {
              ...base,
              id: booking.invoice?.id || booking.id,
              paymentId: latestPayment?.id || "",
              amount: decimal(booking.invoice?.amount || booking.totalAmount),
              method: latestPayment?.method || "—",
              transactionId: latestPayment?.transactionId || "",
              paidAt: latestPayment?.paidAt || null,
              status: invoiceStatus,
            },
          ];
        }

        return [
          {
            ...base,
            id: booking.id,
            paymentId: latestPayment?.id || "",
            amount: totalAmount,
            method: latestPayment?.method || "—",
            transactionId: latestPayment?.transactionId || "",
            paidAt: latestPayment?.paidAt || null,
            status: booking.status,
          },
        ];
      });

    const statusCounts: Record<string, number> = {};
    for (const row of allRows) {
      statusCounts[row.status] = (statusCounts[row.status] || 0) + 1;
    }

    const rows = allRows.filter((row) => {
      if (statusFilter && statusFilter !== "ALL" && row.status.toUpperCase() !== statusFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = `${row.id} ${row.bookingId} ${row.partner} ${row.partnerCode} ${row.booking} ${row.brandName} ${row.listing} ${row.listingCity} ${row.advertiser} ${row.advertiserEmail} ${row.invoiceNumber} ${row.transactionId} ${row.agent}`.toLowerCase();
      return haystack.includes(q);
    });

    const statuses = Object.keys(statusCounts).sort();

    return Response.json({
      rows,
      totalCount: allRows.length,
      statuses,
      statusCounts,
      providers: providers.map((p) => ({
        id: p.id,
        companyName: p.companyName,
        partnerCode: p.partnerCode || "",
        city: p.city || "",
      })),
    });
  } catch (error) {
    return jsonError(error);
  }
}
