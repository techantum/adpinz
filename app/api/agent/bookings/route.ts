import { z } from "zod";
import { db, type PaymentMethod } from "@/lib/db";
import { jsonError, requireAgentWorkspace } from "@/lib/guards";
import { decimal } from "@/lib/format";
import { assertListingAvailable } from "@/lib/availability";
import { logAudit, notifyUser } from "@/lib/audit";
import { sendNoticeEmail } from "@/lib/mail";
import { getInvoiceSetup } from "@/lib/invoice-settings";
import { isPartnerAuthorized } from "@/lib/partner-onboarding";

const bookingSchema = z.object({
  listingId: z.string().min(1),
  campaignName: z.string().min(2, "Enter a campaign name."),
  brandName: z.string().min(2, "Enter a client or brand name."),
  startDate: z.string().min(4),
  durationMonths: z.number().int().min(1).max(24),
  paymentMethod: z.enum(["UPI", "CARD", "NETBANKING", "PO_NEFT"]).default("PO_NEFT"),
  notes: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const workspace = await requireAgentWorkspace();
    const parsed = bookingSchema.safeParse(await request.json());
    if (!parsed.success) {
      return Response.json(
        { error: parsed.error.issues[0]?.message || "Complete all required booking fields." },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const listing = await db.mediaListing.findUnique({
      where: { id: input.listingId },
      include: { provider: true, category: true },
    });

    if (!listing || listing.approvalStatus !== "APPROVED" || listing.status !== "ACTIVE" || !isPartnerAuthorized(listing.provider)) {
      return Response.json({ error: "This listing is not available for booking." }, { status: 404 });
    }

    const relationship = await db.partnerAgentRelationship.findUnique({
      where: {
        partnerId_agentId: {
          partnerId: listing.providerId,
          agentId: workspace.agentId,
        },
      },
    });

    if (!relationship || relationship.status !== "ACTIVE" || !relationship.loginEnabled) {
      return Response.json(
        { error: "You do not have active Agent access to book this Partner's listing." },
        { status: 403 }
      );
    }

    const startDate = new Date(input.startDate);
    if (Number.isNaN(startDate.getTime())) {
      return Response.json({ error: "Invalid start date." }, { status: 400 });
    }
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + input.durationMonths);

    await assertListingAvailable(listing.id, startDate, endDate);

    const [settings, invoiceSetup] = await Promise.all([
      db.platformSetting.findUnique({ where: { id: "default" } }),
      getInvoiceSetup(),
    ]);
    const invoicePrefix = invoiceSetup.invoicePrefix || "INV";
    const gstRate = decimal(settings?.gstRate ?? 18) / 100;
    const subtotal = Math.round(decimal(listing.pricePerMonth) * input.durationMonths);
    const gstAmount = Math.round(subtotal * gstRate);
    const totalAmount = subtotal + gstAmount;

    const paid = input.paymentMethod !== "PO_NEFT";
    const campaign = await db.campaign.create({
      data: {
        name: input.campaignName.trim(),
        brandName: input.brandName.trim(),
        advertiserId: workspace.user.id,
        status: "ACTIVE",
      },
    });

    const booking = await db.booking.create({
      data: {
        campaignId: campaign.id,
        campaignName: campaign.name,
        advertiserId: workspace.user.id,
        providerId: listing.providerId,
        listingId: listing.id,
        startDate,
        endDate,
        subtotal,
        gstAmount,
        totalAmount,
        status: paid ? "CONFIRMED" : "PENDING",
        source: "AGENT",
        channel: "B2B_AGENT",
        agentId: workspace.agentId,
      },
    });

    const suffix = `${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
    const transactionId = `TXN-AGT-${suffix}`;
    const invoiceNumber = `${invoicePrefix}-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}-${booking.id.slice(-3).toUpperCase()}`;

    await db.payment.create({
      data: {
        bookingId: booking.id,
        providerId: listing.providerId,
        transactionId,
        paymentMethod: input.paymentMethod as PaymentMethod,
        amount: totalAmount,
        status: paid ? "PAID" : "PENDING",
        paidAt: paid ? new Date() : null,
        notes: input.notes?.trim() || `Booked by Agent ${workspace.user.name}`,
      },
    });

    const invoice = await db.invoice.create({
      data: {
        bookingId: booking.id,
        invoiceNumber,
        amount: totalAmount,
        gstAmount,
      },
    });

    await db.listingAvailability.create({
      data: {
        listingId: listing.id,
        startDate,
        endDate,
        status: "BOOKED",
      },
    });

    await logAudit({
      actorId: workspace.user.id,
      partnerId: listing.providerId,
      action: "AGENT_BOOKING_CREATED",
      entityType: "Booking",
      entityId: booking.id,
      detail: `${listing.title} (${input.durationMonths} mo · ${input.brandName.trim()})`,
    });

    await notifyUser({
      userId: listing.provider.userId,
      title: "New Agent booking",
      body: `${workspace.user.name} booked "${listing.title}" for ${input.brandName.trim()} (${invoiceNumber}).`,
      href: "/bookings",
    });

    if (workspace.user.email) {
      await sendNoticeEmail(
        workspace.user.email,
        `Booking created · ${invoiceNumber}`,
        `Campaign "${campaign.name}" for ${campaign.brandName} on "${listing.title}" (${listing.provider.companyName}) has been booked. Total ₹${totalAmount.toLocaleString("en-IN")}. Invoice ${invoiceNumber}.`
      ).catch(() => undefined);
    }

    return Response.json(
      {
        bookingId: booking.id,
        invoiceNumber: invoice.invoiceNumber,
        transactionId,
        status: booking.status,
        paymentStatus: paid ? "PAID" : "PENDING",
        subtotal,
        gstAmount,
        totalAmount,
        invoiceUrl: `/api/invoices/${booking.id}?download=1`,
      },
      { status: 201 }
    );
  } catch (error) {
    return jsonError(error);
  }
}
