import { z } from "zod";
import { db } from "@/lib/db";
import { jsonError, requireUser } from "@/lib/guards";
import { decimal } from "@/lib/format";
import { detectPortal } from "@/lib/portal";
import { resolveRequestPartnerFromHttp } from "@/lib/partner-context";
import { partnerIsPubliclyAvailable } from "@/lib/partner-access";
import { isPartnerAuthorized } from "@/lib/partner-onboarding";

const addSchema = z.object({
  listingId: z.string().min(1),
  durationMonths: z.number().int().min(1).max(12).default(1),
  startDate: z.string().optional(),
});

export async function GET() {
  try {
    const user = await requireUser();
    const items = await db.cartItem.findMany({
      where: { userId: user.id },
      include: { listing: { include: { genre: true, provider: true } } },
    });
    return Response.json(
      items.map((item) => ({
        id: item.id,
        listingId: item.listingId,
        durationMonths: item.durationMonths,
        startDate: item.startDate,
        title: item.listing.title,
        slug: item.listing.slug,
        city: item.listing.city,
        genre: item.listing.genre.name,
        provider: item.listing.provider.companyName,
        price: decimal(item.listing.pricePerMonth),
        image: Array.isArray(item.listing.imagesJson) ? item.listing.imagesJson[0] : "",
      }))
    );
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const parsed = addSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Invalid cart item." }, { status: 400 });
    const listing = await db.mediaListing.findUnique({
      where: { id: parsed.data.listingId },
      include: { provider: true },
    });
    if (!listing || listing.status !== "ACTIVE" || listing.approvalStatus !== "APPROVED" || !isPartnerAuthorized(listing.provider)) {
      return Response.json({ error: "This listing is not available for booking." }, { status: 403 });
    }
    if (detectPortal(request.headers.get("host")) === "partner") {
      const partner = await resolveRequestPartnerFromHttp(request);
      if (!partner || !partnerIsPubliclyAvailable(partner) || listing.providerId !== partner.id) {
        return Response.json({ error: "This listing is not available on this Partner site." }, { status: 403 });
      }
    }
    const item = await db.cartItem.upsert({
      where: { userId_listingId: { userId: user.id, listingId: parsed.data.listingId } },
      update: { durationMonths: parsed.data.durationMonths },
      create: {
        userId: user.id,
        listingId: parsed.data.listingId,
        durationMonths: parsed.data.durationMonths,
        startDate: parsed.data.startDate ? new Date(parsed.data.startDate) : new Date(),
      },
    });
    return Response.json(item);
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const user = await requireUser();
    const body = await request.json();
    const id = String(body.id || "");
    const durationMonths = Number(body.durationMonths || 1);
    await db.cartItem.updateMany({
      where: { id, userId: user.id },
      data: { durationMonths },
    });
    return Response.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const user = await requireUser();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) return Response.json({ error: "Missing id" }, { status: 400 });
    await db.cartItem.deleteMany({ where: { id, userId: user.id } });
    return Response.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
