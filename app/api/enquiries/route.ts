import { z } from "zod";
import { campaignToday } from "@/lib/format";
import { db } from "@/lib/db";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { isPartnerAuthorized } from "@/lib/partner-onboarding";

const quoteRequest = z.object({
  listingId: z.string().min(1).max(100),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254).toLowerCase(),
  startDate: z.iso.date(),
  durationMonths: z.union([z.literal(1), z.literal(3), z.literal(6)]),
  printing: z.boolean(),
  recaptchaToken: z.string().optional(),
});

export async function POST(request: Request) {
  const parsed = quoteRequest.safeParse(await request.json().catch(() => null));
  if (!parsed.success || parsed.data.startDate < campaignToday()) {
    return Response.json({ error: "Check your name, email, campaign start date and duration." }, { status: 400 });
  }
  const { listingId, name, email, startDate, durationMonths, printing, recaptchaToken } = parsed.data;
  const captcha = await verifyRecaptcha(recaptchaToken, "quotation");
  if (!captcha.ok) return Response.json({ error: captcha.error }, { status: 400 });

  const enquiry = await (async () => {
    const listing = await db.mediaListing.findFirst({
      where: { id: listingId, status: "ACTIVE", approvalStatus: "APPROVED" },
      include: { provider: true },
    });
    if (!listing || !isPartnerAuthorized(listing.provider)) return null;

    const { providerId } = listing;
    const contact = { providerId, email, name };
    const customer = await db.customer.findFirst({ where: contact, select: { id: true } });
    const message = `Reply to: ${email}\nStart: ${startDate} · ${durationMonths} month${durationMonths === 1 ? "" : "s"}\nPrinting & mounting: ${printing ? "Yes" : "No"}`;
    if (customer) {
      const recent = await db.enquiry.findFirst({
        where: { providerId, listingId, customerId: customer.id, message, createdAt: { gte: new Date(Date.now() - 60_000) } },
        select: { id: true },
      });
      if (recent) return recent;
    }
    return db.enquiry.create({
      data: {
        providerId,
        customer: customer ? { connect: customer } : { create: contact },
        listingId,
        subject: "Quotation request",
        message,
      },
      select: { id: true },
    });
  })();
  if (!enquiry) return Response.json({ error: "This listing is no longer available." }, { status: 404 });
  return Response.json({ reference: enquiry.id.slice(-8).toUpperCase() });
}
