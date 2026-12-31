import { z } from "zod";
import { db, type InputJsonValue } from "@/lib/db";
import { jsonError, requireProvider } from "@/lib/guards";
import { canPublishInventory } from "@/lib/provider-onboarding";
import { hasValidStepUp } from "@/lib/step-up";
import { isServiceAuthorizedForPartner } from "@/lib/partner-onboarding";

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
  subcategoryId: z.string().optional(),
  attributesJson: z.record(z.string(), z.unknown()).optional(),
});

async function saveListing(request: Request, mode: "create" | "update") {
  const { user, providerId } = await requireProvider();
  const provider = await db.serviceProvider.findUnique({ where: { id: providerId } });
  if (!provider) return Response.json({ error: "Provider profile missing." }, { status: 400 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: "Complete all listing fields and upload an image." }, { status: 400 });
  const genre = await db.genre.findUnique({ where: { id: parsed.data.genreId }, include: { category: true } });
  if (!genre) return Response.json({ error: "Unknown genre." }, { status: 400 });
  let subcategoryId = parsed.data.subcategoryId || null;
  let subcategoryName: string | null = null;
  if (subcategoryId) {
    const subcategory = await db.subcategory.findUnique({
      where: { id: subcategoryId },
      include: { category: true },
    });
    if (!subcategory) return Response.json({ error: "Unknown subcategory." }, { status: 400 });
    if (subcategory.status !== "ACTIVE" || subcategory.category.status !== "ACTIVE" || !subcategory.category.isActive) {
      return Response.json({ error: "This subcategory is not available for new listings." }, { status: 403 });
    }
    subcategoryId = subcategory.id;
    subcategoryName = subcategory.name;
  }
  if (
    !isServiceAuthorizedForPartner(provider, {
      categoryId: genre.categoryId,
      categoryName: genre.category.name,
      categorySlug: genre.category.slug,
      subcategoryId,
      subcategoryName,
      genreName: genre.name,
    })
  ) {
    return Response.json(
      { error: "This advertising service is not authorized for your Partner account. Request additional services from Business Profile." },
      { status: 403 }
    );
  }

  if (mode === "update") {
    if (!parsed.data.id) return Response.json({ error: "Missing listing id." }, { status: 400 });
    const existing = await db.mediaListing.findFirst({
      where: { id: parsed.data.id, providerId },
    });
    if (!existing) return Response.json({ error: "Listing not found." }, { status: 404 });
    const nextStatus = parsed.data.status || existing.status;
    if (nextStatus === "ACTIVE" && !canPublishInventory(provider)) {
      return Response.json({ error: "Inventory can be saved as draft until Adpinz approval." }, { status: 403 });
    }
    if (nextStatus === "ACTIVE" && existing.status !== "ACTIVE" && !(await hasValidStepUp(user.id))) {
      return Response.json({ error: "Verify your mobile number to publish inventory.", code: "STEP_UP_REQUIRED" }, { status: 403 });
    }
    const listing = await db.mediaListing.update({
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
        ...(existing.approvalStatus === "REJECTED" ? { approvalStatus: "PENDING" } : {}),
        imagesJson: [parsed.data.imagePath],
        ...(subcategoryId ? { subcategoryId } : {}),
        ...(parsed.data.attributesJson ? { attributesJson: parsed.data.attributesJson as InputJsonValue } : {}),
      },
    });
    return Response.json(listing);
  }

  const slug = `${parsed.data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;
  const listing = await db.mediaListing.create({
    data: {
      providerId,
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
      subcategoryId,
      attributesJson: (parsed.data.attributesJson || {}) as InputJsonValue,
      imagesJson: [parsed.data.imagePath],
    },
  });
  await db.listingAvailability.create({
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
