import { db, type PaymentMethod, type BookingChannel, type BookingSource } from "@/lib/db";
import { decimal } from "@/lib/format";
import { sendNoticeEmail } from "@/lib/mail";
import { assertListingAvailable } from "@/lib/availability";
import { logAudit, notifyUser } from "@/lib/audit";
import { getInvoiceSetup } from "@/lib/invoice-settings";
import { detectPortal } from "@/lib/portal";
import { partnerIsPubliclyAvailable, resolvePartnerAccess } from "@/lib/partner-access";
import { resolveWorkspaceProviderId } from "@/lib/workspace";
import { isPartnerAuthorized } from "@/lib/partner-onboarding";

export async function resolveCheckoutContext(userId: string, host: string | null, providerIds: string[]) {
  if (detectPortal(host) !== "partner") {
    return { source: "ADPINZ_B2C" as const, channel: "B2C" as const, agentId: null as string | null };
  }
  const partnerId = await resolveWorkspaceProviderId();
  const partner = partnerId ? await db.serviceProvider.findUnique({ where: { id: partnerId } }) : null;
  if (!partner) {
    throw Object.assign(new Error("Partner workspace not found."), { status: 404 });
  }
  if (!partnerIsPubliclyAvailable(partner)) {
    throw Object.assign(new Error("This Partner is not available for booking."), { status: 403 });
  }
  if (providerIds.some((id) => id !== partner.id)) {
    throw Object.assign(new Error("This Partner site can only book this Partner's inventory."), { status: 403 });
  }
  const access = await resolvePartnerAccess(userId, partner.id);
  if (access?.kind === "agent" && access.relationshipStatus === "ACTIVE") {
    return { source: "AGENT" as const, channel: "B2B_AGENT" as const, agentId: access.agentId };
  }
  if (access?.kind === "staff") {
    return { source: "PARTNER_ONLINE" as const, channel: "B2B_PARTNER" as const, agentId: null as string | null };
  }
  return { source: "PARTNER_MICROSITE" as const, channel: "B2C" as const, agentId: null as string | null };
}

export type CheckoutResult = {
  transactionId: string;
  invoiceNumber: string;
  campaignName: string;
  amount: number;
  gstAmount: number;
  bookings: number;
  paymentMethod: PaymentMethod;
  status: "PAID" | "PENDING";
};

export async function cartTotals(userId: string) {
  const items = await db.cartItem.findMany({
    where: { userId },
    include: { listing: true },
  });
  const settings = await db.platformSetting.findUnique({ where: { id: "default" } });
  const gstRate = decimal(settings?.gstRate || 18) / 100;
  let grandTotal = 0;
  let gstTotal = 0;
  for (const item of items) {
    const subtotal = decimal(item.listing.pricePerMonth) * item.durationMonths;
    const gstAmount = Math.round(subtotal * gstRate);
    grandTotal += subtotal + gstAmount;
    gstTotal += gstAmount;
  }
  return { items, gstRate, grandTotal, gstTotal };
}

export async function fulfillCheckout(input: {
  userId: string;
  email: string;
  campaignName: string;
  brandName: string;
  paymentMethod: PaymentMethod;
  paid: boolean;
  transactionPrefix?: string;
  source?: BookingSource;
  channel?: BookingChannel;
  agentId?: string | null;
}) {
  const { items, gstRate } = await cartTotals(input.userId);
  if (!items.length) {
    throw Object.assign(new Error("Your campaign bag is empty."), { status: 400 });
  }
  for (const item of items) {
    const listing = await db.mediaListing.findUnique({
      where: { id: item.listingId },
      include: { provider: true },
    });
    if (!listing || listing.status !== "ACTIVE" || listing.approvalStatus !== "APPROVED" || !isPartnerAuthorized(listing.provider)) {
      throw Object.assign(new Error("One or more listings are not available for booking."), { status: 403 });
    }
  }

  const campaign = await db.campaign.create({
    data: {
      name: input.campaignName,
      brandName: input.brandName,
      advertiserId: input.userId,
      status: "ACTIVE",
    },
  });

  const invoiceSetup = await getInvoiceSetup();
  const invoicePrefix = invoiceSetup.invoicePrefix || "INV";
  const bookings = [];
  let grandTotal = 0;
  let gstTotal = 0;
  const invoiceNumbers: string[] = [];

  for (const item of items) {
    const subtotal = decimal(item.listing.pricePerMonth) * item.durationMonths;
    const gstAmount = Math.round(subtotal * gstRate);
    const totalAmount = subtotal + gstAmount;
    grandTotal += totalAmount;
    gstTotal += gstAmount;
    const startDate = item.startDate;
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + item.durationMonths);
    await assertListingAvailable(item.listingId, startDate, endDate);

    const booking = await db.booking.create({
      data: {
        campaignId: campaign.id,
        campaignName: campaign.name,
        advertiserId: input.userId,
        providerId: item.listing.providerId,
        listingId: item.listingId,
        startDate,
        endDate,
        subtotal,
        gstAmount,
        totalAmount,
        status: input.paid ? "CONFIRMED" : "PENDING",
        source: input.source || "ADPINZ_B2C",
        channel: input.channel || "B2C",
        agentId: input.agentId || undefined,
      },
    });
    if (input.agentId) {
      await logAudit({
        actorId: input.userId,
        partnerId: item.listing.providerId,
        action: "AGENT_BOOKING_CREATED",
        entityType: "Booking",
        entityId: booking.id,
        detail: item.listing.title,
      });
      const partner = await db.serviceProvider.findUnique({ where: { id: item.listing.providerId } });
      if (partner) {
        await notifyUser({
          userId: partner.userId,
          title: "Agent booking created",
          body: `${item.listing.title} was booked by an Agent.`,
          href: "/bookings",
        });
      }
    }
    bookings.push(booking);

    const transactionId = `${input.transactionPrefix || "TXN-ADP"}-${Date.now().toString().slice(-6)}-${bookings.length}`;
    const invoiceNumber = `${invoicePrefix}-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}-${bookings.length}`;
    invoiceNumbers.push(invoiceNumber);

    await db.payment.create({
      data: {
        bookingId: booking.id,
        providerId: item.listing.providerId,
        transactionId,
        paymentMethod: input.paymentMethod,
        amount: totalAmount,
        status: input.paid ? "PAID" : "PENDING",
        paidAt: input.paid ? new Date() : null,
        notes: input.transactionPrefix || null,
      },
    });

    await db.invoice.create({
      data: {
        bookingId: booking.id,
        invoiceNumber,
        amount: totalAmount,
        gstAmount,
      },
    });

    await db.listingAvailability.create({
      data: {
        listingId: item.listingId,
        startDate,
        endDate,
        status: "BOOKED",
      },
    });
  }

  await db.cartItem.deleteMany({ where: { userId: input.userId } });

  const result: CheckoutResult = {
    transactionId: input.transactionPrefix || `TXN-ADP-${campaign.id.slice(-6).toUpperCase()}`,
    invoiceNumber: invoiceNumbers[0],
    campaignName: campaign.name,
    amount: grandTotal,
    gstAmount: gstTotal,
    bookings: bookings.length,
    paymentMethod: input.paymentMethod,
    status: input.paid ? "PAID" : "PENDING",
  };

  try {
    await sendNoticeEmail(
      input.email,
      input.paid ? "Your Adpinz campaign is confirmed" : "Your Adpinz campaign is awaiting payment",
      `${campaign.name} for ${input.brandName} is ${input.paid ? "confirmed" : "pending NEFT settlement"}. Invoice ${result.invoiceNumber}. Amount ₹${grandTotal.toLocaleString("en-IN")}.`
    );
  } catch {
    // Booking fulfillment stays successful even if the notice email is delayed.
  }

  return result;
}
