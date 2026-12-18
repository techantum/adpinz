import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { jsonError, requireRole } from "@/lib/guards";
import { canPublishInventory } from "@/lib/provider-onboarding";
import { hasValidStepUp } from "@/lib/step-up";

const schema = z.object({
  id: z.string().optional(),
  title: z.string().min(3),
  city: z.string().min(2),
  area: z.string().min(2),
  address: z.string().min(3),
  dimensions: z.string().min(1),
  illumination: z.string().min(1),
  pricePerMonth: z.number().positive(),
  genreId: z.string().min(1),
  imagePath: z.string().min(1),
  status: z.enum(["DRAFT", "ACTIVE", "PAUSED"]).optional(),
});

async function saveListing(request: Request, mode: "create" | "update") {
  const user = await requireRole(["provider"]);
  if (!user.providerId) return Response.json({ error: "Provider profile missing." }, { status: 400 });
  const provider = await prisma.serviceProvider.findUnique({ where: { id: user.providerId } });
  if (!provider) return Response.json({ error: "Provider profile missing." }, { status: 400 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: "Complete all listing fields and upload an image." }, { status: 400 });
  const genre = await prisma.genre.findUnique({ where: { id: parsed.data.genreId } });
  if (!genre) return Response.json({ error: "Unknown genre." }, { status: 400 });

  if (mode === "update") {
    if (!parsed.data.id) return Response.json({ error: "Missing listing id." }, { status: 400 });
    const existing = await prisma.mediaListing.findFirst({
      where: { id: parsed.data.id, providerId: user.providerId },
    });
    if (!existing) return Response.json({ error: "Listing not found." }, { status: 404 });
    const nextStatus = parsed.data.status || existing.status;
    if (nextStatus === "ACTIVE" && !canPublishInventory(provider)) {
      return Response.json({ error: "Inventory can be saved as draft until Adpinz approval." }, { status: 403 });
    }
    if (nextStatus === "ACTIVE" && existing.status !== "ACTIVE" && !(await hasValidStepUp(user.id))) {
      return Response.json({ error: "Verify your mobile number to publish inventory.", code: "STEP_UP_REQUIRED" }, { status: 403 });
    }
    const listing = await prisma.mediaListing.update({
      where: { id: existing.id },
      data: {
        categoryId: genre.categoryId,
        genreId: genre.id,
        title: parsed.data.title,
        city: parsed.data.city,
        area: parsed.data.area,
        address: parsed.data.address,
        dimensions: parsed.data.dimensions,
        illumination: parsed.data.illumination,
        pricePerMonth: parsed.data.pricePerMonth,
        status: nextStatus === "ACTIVE" && !canPublishInventory(provider) ? "DRAFT" : nextStatus,
        imagesJson: [parsed.data.imagePath],
      },
    });
    return Response.json(listing);
  }

  const slug = `${parsed.data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;
  const listing = await prisma.mediaListing.create({
    data: {
      providerId: user.providerId,
      categoryId: genre.categoryId,
      genreId: genre.id,
      title: parsed.data.title,
      slug,
      city: parsed.data.city,
      area: parsed.data.area,
      address: parsed.data.address,
      dimensions: parsed.data.dimensions,
      illumination: parsed.data.illumination,
      pricePerMonth: parsed.data.pricePerMonth,
      status: canPublishInventory(provider) ? parsed.data.status || "DRAFT" : "DRAFT",
      approvalStatus: "PENDING",
      attributesJson: {},
      imagesJson: [parsed.data.imagePath],
    },
  });
  await prisma.listingAvailability.create({
    data: {
      listingId: listing.id,
      startDate: new Date(),
      endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      status: "AVAILABLE",
    },
  });
  return Response.json(listing);
}

export async function POST(request: Request) {
  try {
    return await saveListing(request, "create");
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    return await saveListing(request, "update");
  } catch (error) {
    return jsonError(error);
  }
}
