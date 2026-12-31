import { db } from "@/lib/db";
import { hasAssignedRole, jsonError, requireUser } from "@/lib/guards";
import { userIsPartnerStaff } from "@/lib/partner-access";
import { decimal } from "@/lib/format";
import { channelLabel, sourceLabel } from "@/lib/codes";
import { generateInvoicePdf } from "@/lib/invoice-pdf";
import { getInvoiceSetup } from "@/lib/invoice-settings";

function fmtDate(value: Date | string | null | undefined) {
  if (!value) return "-";
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export async function GET(
  request: Request,
  context: { params: Promise<{ bookingId: string }> }
) {
  try {
    const user = await requireUser();
    const { bookingId } = await context.params;
    const url = new URL(request.url);
    const asDownload = url.searchParams.get("download") === "1";

    const booking = await db.booking.findUnique({
      where: { id: bookingId },
      include: {
        listing: { include: { category: true, subcategory: true, genre: true } },
        provider: true,
        advertiser: true,
        agent: true,
        invoice: true,
        payments: true,
        campaign: true,
      },
    });

    if (!booking) {
      return Response.json({ error: "Order not found." }, { status: 404 });
    }

    const [isAdmin, isStaff] = await Promise.all([
      hasAssignedRole(user.id, ["superadmin"]),
      userIsPartnerStaff(user.id, booking.providerId),
    ]);
    const isBookingAgent = Boolean(booking.agent && booking.agent.userId === user.id);
    const isAdvertiser = booking.advertiserId === user.id;

    if (!isAdmin && !isStaff && !isBookingAgent && !isAdvertiser) {
      return Response.json({ error: "You do not have permission to access this invoice." }, { status: 403 });
    }

    const [invoiceSetup, settings] = await Promise.all([
      getInvoiceSetup(),
      db.platformSetting.findUnique({ where: { id: "default" } }),
    ]);

    let invoice = booking.invoice;
    if (!invoice) {
      const prefix = invoiceSetup.invoicePrefix || "INV";
      const generatedNumber = `${prefix}-${new Date().getFullYear()}-${booking.id.slice(-6).toUpperCase()}`;
      invoice = await db.invoice.create({
        data: {
          bookingId: booking.id,
          invoiceNumber: generatedNumber,
          amount: decimal(booking.totalAmount),
          gstAmount: decimal(booking.gstAmount),
        },
      });
    }

    const gstRate = decimal(settings?.gstRate ?? 18);
    const subtotal = decimal(booking.subtotal);
    const gstAmount = decimal(invoice.gstAmount || booking.gstAmount);
    const totalAmount = decimal(invoice.amount || booking.totalAmount);
    const paidAmount = booking.payments
      .filter((p) => p.status === "PAID")
      .reduce((sum, p) => sum + decimal(p.amount), 0);
    const balanceDue = Math.max(0, totalAmount - paidAmount);
    const latestPayment = booking.payments[0];
    const paymentStatus = latestPayment?.status || (paidAmount >= totalAmount && totalAmount > 0 ? "PAID" : "PENDING");

    const pdfBytes = await generateInvoicePdf({
      // Static customized invoice setup from Super Admin Settings
      logoPath: invoiceSetup.logoPath,
      companyName: invoiceSetup.companyName,
      invoiceTitle: invoiceSetup.invoiceTitle,
      companyGstin: invoiceSetup.gstin,
      companyPan: invoiceSetup.panNumber,
      officeAddress: invoiceSetup.address,
      supportEmail: invoiceSetup.email,
      supportPhone: invoiceSetup.phone,
      website: invoiceSetup.website,
      bankDetails: invoiceSetup.bankDetails,
      termsText: invoiceSetup.termsText,
      footerText: invoiceSetup.footerText,
      signatoryLabel: invoiceSetup.signatoryLabel,

      // Dynamic partner / client / order details
      invoiceNumber: invoice.invoiceNumber,
      issuedAt: fmtDate(invoice.issuedAt),
      orderCode: booking.id.slice(-8).toUpperCase(),
      orderStatus: booking.status,
      paymentStatus,
      channel: channelLabel(booking.channel),
      source: sourceLabel(booking.source),
      campaignPeriod: `${fmtDate(booking.startDate)} - ${fmtDate(booking.endDate)}`,
      provider: {
        companyName: booking.provider.companyName,
        partnerCode: booking.provider.partnerCode || "-",
        gstNumber: booking.provider.gstNumber || "-",
        location: [booking.provider.address, booking.provider.city].filter(Boolean).join(", ") || "-",
      },
      advertiser: {
        name: booking.advertiser.name,
        brandName: booking.campaign?.brandName || "",
        email: booking.advertiser.email,
        phone: booking.advertiser.phone || "-",
        agentLine: booking.agent
          ? `Agent: ${booking.agent.name} (${booking.agent.agentCode || "Agent"})`
          : "",
      },
      item: {
        campaignName: booking.campaignName,
        listingTitle: booking.listing.title,
        categoryLine: [booking.listing.category.name, booking.listing.subcategory?.name].filter(Boolean).join(" - "),
        specsLine: `${booking.listing.dimensions} - ${booking.listing.illumination}`,
        locationLine: `${booking.listing.area}, ${booking.listing.city}`,
        addressLine: booking.listing.address || "",
        startDate: fmtDate(booking.startDate),
        endDate: fmtDate(booking.endDate),
      },
      gstRate,
      subtotal,
      gstAmount,
      totalAmount,
      paidAmount,
      balanceDue,
      payments: booking.payments.map((p) => ({
        transactionId: p.transactionId,
        method: p.paymentMethod,
        date: fmtDate(p.paidAt || booking.createdAt),
        status: p.status,
        amount: decimal(p.amount),
      })),
    });

    const safeFileName = `${invoice.invoiceNumber.replace(/[^a-zA-Z0-9_-]/g, "_")}.pdf`;
    const disposition = asDownload ? "attachment" : "inline";

    return new Response(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${disposition}; filename="${safeFileName}"`,
        "Content-Length": String(pdfBytes.byteLength),
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return jsonError(error);
  }
}
