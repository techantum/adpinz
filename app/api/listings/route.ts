import { prisma } from "@/lib/prisma";
import { decimal } from "@/lib/format";
import { resolvePublicPartner } from "@/lib/partner-context";
import { partnerSlugFromHost } from "@/lib/portal";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.toLowerCase() || "";
  const category = searchParams.get("category");
  const genre = searchParams.get("genre");
  const city = searchParams.get("city");
  const hostSlug = partnerSlugFromHost(request.headers.get("host"));
  const scoped = hostSlug ? await resolvePublicPartner() : { partner: null, state: "ready" as const };
  if (hostSlug && scoped.state !== "ready") {
    return Response.json([]);
  }

  const listings = await prisma.mediaListing.findMany({
    where: {
      approvalStatus: "APPROVED",
      status: "ACTIVE",
      ...(scoped.partner ? { providerId: scoped.partner.id } : { provider: { kycStatus: "APPROVED", onboardingStatus: "APPROVED" } }),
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
