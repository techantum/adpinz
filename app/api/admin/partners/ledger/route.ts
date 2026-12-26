import { prisma } from "@/lib/prisma";
import { jsonError, requireRole } from "@/lib/guards";
import { decimal } from "@/lib/format";

type LedgerRow = {
  id: string;
  partnerId: string;
  partner: string;
  partnerCode: string;
  booking: string;
  listing: string;
  advertiser: string;
  invoiceNumber: string;
  amount: number;
  method: string;
  status: string;
  channel: string;
  source: string;
  agent: string;
};

export async function GET(request: Request) {
  try {
    await requireRole(["superadmin"]);
    const url = new URL(request.url);
    const kind = url.searchParams.get("kind") || "orders";
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const partnerId = url.searchParams.get("partnerId") || "";

    const bookings = await prisma.booking.findMany({
      where: partnerId ? { providerId: partnerId } : undefined,
      include: { listing: true, provider: true, advertiser: true, payments: true, invoice: true, agent: true },
      orderBy: { createdAt: "desc" },
    });

    const rows = bookings
      .filter((booking) => {
        if (kind === "invoices") return Boolean(booking.invoice);
        if (kind === "payments") return booking.payments.length > 0;
        return true;
      })
      .flatMap((booking): LedgerRow[] => {
        if (kind === "payments") {
          return booking.payments.map((payment) => ({
            id: payment.id,
            partnerId: booking.providerId,
            partner: booking.provider.companyName,
            partnerCode: booking.provider.partnerCode || "",
            booking: booking.campaignName,
            listing: booking.listing.title,
            advertiser: booking.advertiser.name,
            invoiceNumber: booking.invoice?.invoiceNumber || "",
            amount: decimal(payment.amount),
            method: payment.paymentMethod,
            status: payment.status,
            channel: booking.channel,
            source: booking.source,
            agent: booking.agent?.name || "",
          }));
        }
        return [
          {
            id: booking.id,
            partnerId: booking.providerId,
            partner: booking.provider.companyName,
            partnerCode: booking.provider.partnerCode || "",
            booking: booking.campaignName,
            listing: booking.listing.title,
            advertiser: booking.advertiser.name,
            invoiceNumber: booking.invoice?.invoiceNumber || "",
            amount: decimal(kind === "invoices" ? booking.invoice?.amount || booking.totalAmount : booking.totalAmount),
            method: "",
            status: booking.status,
            channel: booking.channel,
            source: booking.source,
            agent: booking.agent?.name || "",
          },
        ];
      })
      .filter((row) => {
        if (!q) return true;
        return `${row.partner} ${row.partnerCode} ${row.booking} ${row.listing} ${row.advertiser} ${row.invoiceNumber}`.toLowerCase().includes(q);
      });

    return Response.json({ rows });
  } catch (error) {
    return jsonError(error);
  }
}
