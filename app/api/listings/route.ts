import { db } from "@/lib/db";
import { decimal } from "@/lib/format";
import { resolveRequestPartnerFromHttp } from "@/lib/partner-context";
import { detectPortal } from "@/lib/portal";
import { partnerIsPubliclyAvailable } from "@/lib/partner-access";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.toLowerCase() || "";
  const category = searchParams.get("category");
  const genre = searchParams.get("genre");
  const city = searchParams.get("city");
  const partnerPortal = detectPortal(request.headers.get("host")) === "partner";
  const partner = partnerPortal ? await resolveRequestPartnerFromHttp(request) : null;
  if (partnerPortal && (!partner || !partnerIsPubliclyAvailable(partner))) {
    return Response.json([]);
  }

  const listings = await db.mediaListing.findMany({
    where: {
      approvalStatus: "APPROVED",
      status: "ACTIVE",
      ...(partner ? { providerId: partner.id } : { provider: { kycStatus: "APPROVED", onboardingStatus: "APPROVED" } }),
      ...(category ? { category: { slug: category } } : {}),
      ...(genre ? { genre: { slug: genre } } : {}),
      ...(city && city !== "all" && city !== "All Cities" ? { city } : {}),
    },
    include: { category: true, genre: true, provider: true, availability: true },
    orderBy: { createdAt: "desc" },
  });

  const filtered = listings.filter((listing) => {
    if (!q) return true;
    return `${listing.title} ${listing.city} ${listing.area} ${listing.genre.name}`.toLowerCase().includes(q);
  });

  return Response.json(
    filtered.map((listing) => ({
      id: listing.id,
      slug: listing.slug,
      title: listing.title,
      city: listing.city,
      area: listing.area,
      address: listing.address,
      price: decimal(listing.pricePerMonth),
      dimensions: listing.dimensions,
      illumination: listing.illumination,
      category: listing.category.slug,
      genre: listing.genre.name,
      genreSlug: listing.genre.slug,
      provider: listing.provider.companyName,
      image: Array.isArray(listing.imagesJson) ? listing.imagesJson[0] : "/images/hoarding_necklace_road.jpg",
      available: listing.availability.some((slot) => slot.status === "AVAILABLE"),
    }))
  );
}
