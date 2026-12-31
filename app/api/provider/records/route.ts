import { z } from "zod";
import { db } from "@/lib/db";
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
  groupLabel: z.string().optional(),
  moduleName: z.string().optional(),
  label: z.string().optional(),
  value: z.string().optional(),
  parentValue: z.string().optional(),
  displayOrder: z.number().int().optional(),
  isActive: z.boolean().optional(),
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
  const settings = await db.platformSetting.findUnique({ where: { id: "default" } });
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
      const record = await db.serviceProvider.update({
        where: { id: providerId },
        data: { preferencesJson: body.preferences || {} },
      });
      return Response.json(record);
    }

    if (resource === "customer") {
      const record = await db.customer.create({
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
      const record = await db.partner.create({
        data: {
          providerId,
          name: body.name || "",
          email,
          phone: body.phone || "",
          roleTitle: body.roleTitle || "Sales User",
          status: "INVITED",
        },
      });
      await db.invitation.create({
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
      const groupKey = (body.groupKey || "custom").trim().toLowerCase().replace(/[^a-z0-9]+/g, "_");
      const label = (body.label || "").trim();
      const value = (body.value || label).trim();
      const record = await db.masterDropdown.create({
        data: {
          groupKey,
          groupLabel: body.groupLabel?.trim() || groupKey.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
          moduleName: body.moduleName?.trim() || "General",
          label,
          value,
          parentValue: body.parentValue?.trim() || "",
          displayOrder: body.displayOrder ?? 0,
          isActive: body.isActive !== false,
        },
      });
      return Response.json(record);
    }

    if (resource === "quotation") {
      const subtotal = Number(body.subtotal || 0);
      const gstAmount = Math.round(subtotal * (await gstRate()));
      const record = await db.quotation.create({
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
        await db.enquiry.update({ where: { id: body.enquiryId }, data: { status: "QUOTED" } });
      }
      return Response.json(record);
    }

    if (resource === "booking") {
      const { user: actor } = await requireProvider();
      if (!(await hasValidStepUp(actor.id))) {
        return Response.json({ error: "Verify your mobile number to confirm this booking.", code: "STEP_UP_REQUIRED" }, { status: 403 });
      }
      const listing = await db.mediaListing.findFirst({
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
      const advertiser = await db.user.findFirst({ where: { roles: { some: { role: { slug: "advertiser" } } } } });
      if (!advertiser) return Response.json({ error: "No advertiser available" }, { status: 400 });
      const subtotal = Number(listing.pricePerMonth);
      const gstAmount = Math.round(subtotal * (await gstRate()));
      const record = await db.booking.create({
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
      await db.listingAvailability.create({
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
      const booking = await db.booking.findFirst({
        where: { id: body.bookingId, providerId },
      });
      if (!booking) return Response.json({ error: "Booking not found" }, { status: 404 });
      const record = await db.payment.create({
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
      const booking = await db.booking.findFirst({
        where: { id: body.bookingId, providerId },
      });
      if (!booking) return Response.json({ error: "Booking not found" }, { status: 404 });
      const record = await db.siteProof.create({
        data: {
          bookingId: booking.id,
          imagePath: body.imagePath || "",
          gpsCoords: body.gpsCoords || "",
          notes: body.notes || "",
        },
      });
      await db.booking.update({ where: { id: booking.id }, data: { status: "IN_EXECUTION" } });
      return Response.json(record);
    }

    if (resource === "profile") {
      await requireProvider();
      const existing = await db.serviceProvider.findUnique({ where: { id: providerId } });
      const sensitiveChange =
        (body.companyName && body.companyName !== existing?.companyName) ||
        (body.gstNumber && body.gstNumber !== existing?.gstNumber) ||
        (body.address && body.address !== existing?.address) ||
        (body.notes && body.notes !== existing?.bankAccount);
      if (sensitiveChange) {
        return Response.json(
          { error: "Sensitive business details require a change request from Business Profile.", code: "CHANGE_REQUEST_REQUIRED" },
          { status: 403 }
        );
      }
      const record = await db.serviceProvider.update({
        where: { id: providerId },
        data: {
          city: body.city || existing?.city || "",
          logoPath: body.logoPath || undefined,
        },
      });
      return Response.json(record);
    }

    if (resource === "availability") {
      const listing = await db.mediaListing.findFirst({
        where: { id: body.listingId, providerId },
      });
      if (!listing) return Response.json({ error: "Listing not found" }, { status: 404 });
      const record = await db.listingAvailability.create({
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
      const existing = await db.customer.findFirst({ where: { id: body.id, providerId } });
      if (!existing) return Response.json({ error: "Customer not found." }, { status: 404 });
      const record = await db.customer.update({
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
      const existing = await db.partner.findFirst({ where: { id: body.id, providerId } });
      if (!existing) return Response.json({ error: "Partner not found." }, { status: 404 });
      const record = await db.partner.update({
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
      const record = await db.masterDropdown.update({
        where: { id: body.id },
        data: {
          groupKey: body.groupKey,
          groupLabel: body.groupLabel,
          moduleName: body.moduleName,
          label: body.label,
          value: body.value,
          parentValue: body.parentValue,
          displayOrder: body.displayOrder,
          isActive: body.isActive,
        },
      });
      return Response.json(record);
    }

    if (body.resource === "booking") {
      const existing = await db.booking.findFirst({ where: { id: body.id, providerId } });
      if (!existing) return Response.json({ error: "Booking not found." }, { status: 404 });
      if (body.status === "CANCELLED" && existing.status === "CONFIRMED") {
        const { user: actor } = await requireProvider();
        if (!(await hasValidStepUp(actor.id))) {
          return Response.json({ error: "Verify your mobile number to cancel a confirmed booking.", code: "STEP_UP_REQUIRED" }, { status: 403 });
        }
      }
      const record = await db.booking.update({
        where: { id: existing.id },
        data: {
          campaignName: body.campaignName || existing.campaignName,
          status: (body.status as "PENDING" | "CONFIRMED" | "IN_EXECUTION" | "COMPLETED" | "CANCELLED") || existing.status,
        },
      });
      return Response.json(record);
    }

    if (body.resource === "availability") {
      const existing = await db.listingAvailability.findFirst({
        where: { id: body.id, listing: { providerId } },
      });
      if (!existing) return Response.json({ error: "Slot not found." }, { status: 404 });
      const record = await db.listingAvailability.update({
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
