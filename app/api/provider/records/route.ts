import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { jsonError, requireProvider } from "@/lib/guards";
import { decimal } from "@/lib/format";
import { hasValidStepUp } from "@/lib/step-up";
import { logAuthActivity } from "@/lib/activity";
import { sendNoticeEmail } from "@/lib/mail";
import { assertListingAvailable } from "@/lib/availability";

const bodySchema = z.object({
  resource: z.string().min(1),
  id: z.string().optional(),
  name: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
  company: z.string().optional(),
  city: z.string().optional(),
  roleTitle: z.string().optional(),
  groupKey: z.string().optional(),
  label: z.string().optional(),
  value: z.string().optional(),
  title: z.string().optional(),
  subtotal: z.union([z.string(), z.number()]).optional(),
  enquiryId: z.string().optional(),
  listingId: z.string().optional(),
  campaignName: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  bookingId: z.string().optional(),
  amount: z.union([z.string(), z.number()]).optional(),
  notes: z.string().optional(),
  preferences: z.record(z.string(), z.boolean()).optional(),
  imagePath: z.string().optional(),
  gpsCoords: z.string().optional(),
  companyName: z.string().optional(),
  gstNumber: z.string().optional(),
  address: z.string().optional(),
  logoPath: z.string().optional(),
  status: z.string().optional(),
});

async function gstRate() {
  const settings = await prisma.platformSetting.findUnique({ where: { id: "default" } });
  return decimal(settings?.gstRate || 18) / 100;
}

export async function POST(request: Request) {
  try {
    const { providerId } = await requireProvider();
    const parsed = bodySchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Invalid record payload." }, { status: 400 });
    const body = parsed.data;
    const resource = body.resource;

    if (resource === "settings") {
      const record = await prisma.serviceProvider.update({
        where: { id: providerId },
        data: { preferencesJson: body.preferences || {} },
      });
      return Response.json(record);
    }

    if (resource === "customer") {
      const record = await prisma.customer.create({
        data: {
          providerId,
          name: body.name || "",
          email: body.email || "",
          phone: body.phone || "",
          company: body.company || "",
          city: body.city || "",
          address: body.address || "",
        },
      });
      return Response.json(record);
    }

    if (resource === "partner") {
      const { user } = await requireProvider();
      if (!(await hasValidStepUp(user.id))) {
        return Response.json({ error: "Verify your mobile number to invite a team member.", code: "STEP_UP_REQUIRED" }, { status: 403 });
      }
      const email = (body.email || "").toLowerCase();
      const record = await prisma.partner.create({
        data: {
          providerId,
          name: body.name || "",
          email,
          phone: body.phone || "",
          roleTitle: body.roleTitle || "Sales User",
          status: "INVITED",
        },
      });
      await prisma.invitation.create({
        data: {
          email,
          providerId,
          roleTitle: record.roleTitle,
          invitedById: user.id,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      });
      await sendNoticeEmail(email, "You're invited to Adpinz", `You have been invited to join a provider workspace as ${record.roleTitle}. Sign in with this email to accept.`);
      await logAuthActivity({ userId: user.id, email: user.email, action: "USER_INVITED", detail: email });
      return Response.json(record);
    }

    if (resource === "master") {
      const record = await prisma.masterDropdown.create({
        data: {
          groupKey: body.groupKey || "custom",
          label: body.label || "",
          value: body.value || body.label || "",
        },
      });
      return Response.json(record);
    }

    if (resource === "quotation") {
      const subtotal = Number(body.subtotal || 0);
      const gstAmount = Math.round(subtotal * (await gstRate()));
      const record = await prisma.quotation.create({
        data: {
          providerId,
          enquiryId: body.enquiryId || null,
          title: body.title || "Quotation",
          status: "SENT",
          subtotal,
          gstAmount,
          total: subtotal + gstAmount,
        },
      });
      if (body.enquiryId) {
        await prisma.enquiry.update({ where: { id: body.enquiryId }, data: { status: "QUOTED" } });
      }
      return Response.json(record);
    }

    if (resource === "booking") {
      const { user: actor } = await requireProvider();
      if (!(await hasValidStepUp(actor.id))) {
        return Response.json({ error: "Verify your mobile number to confirm this booking.", code: "STEP_UP_REQUIRED" }, { status: 403 });
      }
      const listing = await prisma.mediaListing.findFirst({
        where: { id: body.listingId, providerId },
      });
      if (!listing) return Response.json({ error: "Listing not found" }, { status: 404 });
      const startDate = new Date(body.startDate || new Date().toISOString());
      const endDate = new Date(body.endDate || new Date().toISOString());
      try {
        await assertListingAvailable(listing.id, startDate, endDate);
      } catch (error) {
        return jsonError(error);
      }
      const advertiser = await prisma.user.findFirst({ where: { roles: { some: { role: { slug: "advertiser" } } } } });
      if (!advertiser) return Response.json({ error: "No advertiser available" }, { status: 400 });
      const subtotal = Number(listing.pricePerMonth);
      const gstAmount = Math.round(subtotal * (await gstRate()));
      const record = await prisma.booking.create({
        data: {
          campaignName: body.campaignName || "Manual booking",
          advertiserId: advertiser.id,
          providerId,
          listingId: listing.id,
          startDate,
          endDate,
          subtotal,
          gstAmount,
          totalAmount: subtotal + gstAmount,
          status: "CONFIRMED",
          source: "PARTNER_MANUAL",
          channel: "B2B_PARTNER",
        },
      });
      await prisma.listingAvailability.create({
        data: {
          listingId: listing.id,
          startDate: record.startDate,
          endDate: record.endDate,
          status: "BOOKED",
        },
      });
      return Response.json(record);
    }

    if (resource === "payment") {
      const booking = await prisma.booking.findFirst({
        where: { id: body.bookingId, providerId },
      });
      if (!booking) return Response.json({ error: "Booking not found" }, { status: 404 });
      const record = await prisma.payment.create({
        data: {
          bookingId: booking.id,
          providerId,
          transactionId: `TXN-MAN-${Date.now()}`,
          paymentMethod: "PO_NEFT",
          amount: Number(body.amount || booking.totalAmount),
          status: "PAID",
          paidAt: new Date(),
          notes: body.notes || "",
        },
      });
      return Response.json(record);
    }

    if (resource === "proof") {
      const booking = await prisma.booking.findFirst({
        where: { id: body.bookingId, providerId },
      });
      if (!booking) return Response.json({ error: "Booking not found" }, { status: 404 });
      const record = await prisma.siteProof.create({
        data: {
          bookingId: booking.id,
          imagePath: body.imagePath || "",
          gpsCoords: body.gpsCoords || "",
          notes: body.notes || "",
        },
      });
      await prisma.booking.update({ where: { id: booking.id }, data: { status: "IN_EXECUTION" } });
      return Response.json(record);
    }

    if (resource === "profile") {
      const { user: actor } = await requireProvider();
      const existing = await prisma.serviceProvider.findUnique({ where: { id: providerId } });
      const gstChanged = Boolean(body.gstNumber && existing?.gstNumber && body.gstNumber !== existing.gstNumber);
      const bankChanged = Boolean(body.notes && existing?.bankAccount && body.notes !== existing.bankAccount);
      if ((gstChanged || bankChanged) && !(await hasValidStepUp(actor.id))) {
        return Response.json({ error: "Verify your mobile number to change tax or settlement details.", code: "STEP_UP_REQUIRED" }, { status: 403 });
      }
      const record = await prisma.serviceProvider.update({
        where: { id: providerId },
        data: {
          companyName: body.companyName || "",
          gstNumber: body.gstNumber || "",
          address: body.address || "",
          city: body.city || "",
          bankAccount: body.notes || existing?.bankAccount || "",
          logoPath: body.logoPath || undefined,
          onboardingStatus:
            existing?.kycStatus === "APPROVED"
              ? "APPROVED"
              : body.gstNumber && body.address
                ? "VERIFICATION_PENDING"
                : "PROFILE_INCOMPLETE",
        },
      });
      return Response.json(record);
    }

    if (resource === "availability") {
      const listing = await prisma.mediaListing.findFirst({
        where: { id: body.listingId, providerId },
      });
      if (!listing) return Response.json({ error: "Listing not found" }, { status: 404 });
      const record = await prisma.listingAvailability.create({
        data: {
          listingId: listing.id,
          startDate: new Date(body.startDate || new Date().toISOString()),
          endDate: new Date(body.endDate || new Date().toISOString()),
          status: (body.status as "AVAILABLE" | "BOOKED" | "BLOCKED") || "BLOCKED",
        },
      });
      return Response.json(record);
    }

    return Response.json({ error: "Unknown resource" }, { status: 400 });
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const { providerId } = await requireProvider();
    const parsed = bodySchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Invalid record payload." }, { status: 400 });
    const body = parsed.data;
    if (!body.id) return Response.json({ error: "Missing id." }, { status: 400 });

    if (body.resource === "customer") {
      const existing = await prisma.customer.findFirst({ where: { id: body.id, providerId } });
      if (!existing) return Response.json({ error: "Customer not found." }, { status: 404 });
      const record = await prisma.customer.update({
        where: { id: existing.id },
        data: {
          name: body.name || existing.name,
          email: body.email || existing.email,
          phone: body.phone || existing.phone,
          company: body.company || existing.company,
          city: body.city || existing.city,
          address: body.address || existing.address,
        },
      });
      return Response.json(record);
    }

    if (body.resource === "partner") {
      const existing = await prisma.partner.findFirst({ where: { id: body.id, providerId } });
      if (!existing) return Response.json({ error: "Partner not found." }, { status: 404 });
      const record = await prisma.partner.update({
        where: { id: existing.id },
        data: {
          name: body.name || existing.name,
          email: body.email || existing.email,
          phone: body.phone || existing.phone,
          roleTitle: body.roleTitle || existing.roleTitle,
          status: body.status || existing.status,
        },
      });
      return Response.json(record);
    }

    if (body.resource === "master") {
      const record = await prisma.masterDropdown.update({
        where: { id: body.id },
        data: {
          groupKey: body.groupKey,
          label: body.label,
          value: body.value,
        },
      });
      return Response.json(record);
    }

    if (body.resource === "booking") {
      const existing = await prisma.booking.findFirst({ where: { id: body.id, providerId } });
      if (!existing) return Response.json({ error: "Booking not found." }, { status: 404 });
      if (body.status === "CANCELLED" && existing.status === "CONFIRMED") {
        const { user: actor } = await requireProvider();
        if (!(await hasValidStepUp(actor.id))) {
          return Response.json({ error: "Verify your mobile number to cancel a confirmed booking.", code: "STEP_UP_REQUIRED" }, { status: 403 });
        }
      }
      const record = await prisma.booking.update({
        where: { id: existing.id },
        data: {
          campaignName: body.campaignName || existing.campaignName,
          status: (body.status as "PENDING" | "CONFIRMED" | "IN_EXECUTION" | "COMPLETED" | "CANCELLED") || existing.status,
        },
      });
      return Response.json(record);
    }

    if (body.resource === "availability") {
      const existing = await prisma.listingAvailability.findFirst({
        where: { id: body.id, listing: { providerId } },
      });
      if (!existing) return Response.json({ error: "Slot not found." }, { status: 404 });
      const record = await prisma.listingAvailability.update({
        where: { id: existing.id },
        data: {
          status: (body.status as "AVAILABLE" | "BOOKED" | "BLOCKED") || existing.status,
        },
      });
      return Response.json(record);
    }

    return Response.json({ error: "Unknown resource" }, { status: 400 });
  } catch (error) {
    return jsonError(error);
  }
}
