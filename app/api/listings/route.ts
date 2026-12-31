import { db } from "@/lib/db";
import { decimal } from "@/lib/format";
import { resolveRequestPartnerFromHttp } from "@/lib/partner-context";
import { detectPortal } from "@/lib/portal";
import { authorizedMarketplaceProviderWhere, partnerIsPubliclyAvailable } from "@/lib/partner-access";
import { getPublicCms } from "@/lib/cms";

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

  const [listings, cms] = await Promise.all([
    db.mediaListing.findMany({
      where: {
        approvalStatus: "APPROVED",
        status: "ACTIVE",
        ...(partner ? { providerId: partner.id } : { provider: authorizedMarketplaceProviderWhere }),
        ...(category ? { category: { slug: category } } : {}),
        ...(genre ? { genre: { slug: genre } } : {}),
        ...(city && city !== "all" && city !== "All Cities" ? { city } : {}),
      },
      include: { category: true, genre: true, subcategory: true, provider: true, availability: true },
      orderBy: { createdAt: "desc" },
    }),
    getPublicCms(["global"]),
  ]);

  const fallbackImg = cms.branding.config.defaultListingImage || "";

  const filtered = listings.filter((listing) => {
    if (!q) return true;
    return `${listing.title} ${listing.city} ${listing.area} ${listing.genre.name} ${listing.subcategory?.name || ""}`
      .toLowerCase()
      .includes(q);
  });

  return Response.json(
    filtered.map((listing) => {
      const ownImage = Array.isArray(listing.imagesJson) && listing.imagesJson[0] ? String(listing.imagesJson[0]) : "";
      const image = ownImage || listing.subcategory?.coverImagePath || listing.category.imagePath || fallbackImg;
      return {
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
        categoryName: listing.category.name,
        subcategory: listing.subcategory?.slug || "",
        subcategoryName: listing.subcategory?.name || "",
        genre: listing.genre.name,
        genreSlug: listing.genre.slug,
        provider: listing.provider.companyName,
        image,
        available: listing.availability.some((slot) => slot.status === "AVAILABLE"),
      };
    })
  );
}
