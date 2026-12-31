import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { decimal } from "@/lib/format";
import { resolvePublicPartner } from "@/lib/partner-context";
import { getPublicCms } from "@/lib/cms";
import { DynamicServiceDetail, type RelatedListingCard, type ServiceDetailData } from "@/components/public/DynamicServiceDetail";
import { MarketplaceHydrator } from "@/components/marketplace/MarketplaceHydrator";

function extractSpecs(attributesJson: unknown): Array<{ label: string; value: string }> {
  if (!attributesJson || typeof attributesJson !== "object" || Array.isArray(attributesJson)) return [];
  const entries = Object.entries(attributesJson as Record<string, unknown>);
  const specs: Array<{ label: string; value: string }> = [];
  for (const [k, v] of entries) {
    if (v === null || v === undefined || v === "" || typeof v === "object") continue;
    specs.push({
      label: k.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      value: String(v),
    });
  }
  return specs.slice(0, 8);
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [listing, cms] = await Promise.all([
    db.mediaListing.findUnique({
      where: { slug },
      include: { genre: true, category: true, subcategory: true, provider: true, availability: true },
    }),
    getPublicCms(["global"]),
  ]);
  if (!listing || listing.approvalStatus !== "APPROVED") notFound();
  const scoped = await resolvePublicPartner();
  if (scoped.partner && listing.providerId !== scoped.partner.id) notFound();

  const fallbackImg = listing.subcategory?.coverImagePath || listing.category.imagePath || cms.branding.config.defaultListingImage || "";
  const images = Array.isArray(listing.imagesJson) ? listing.imagesJson.map(String).filter(Boolean) : [];
  const primaryImage = images[0] || fallbackImg;

  const relatedRows = await db.mediaListing.findMany({
    where: {
      approvalStatus: "APPROVED",
      status: "ACTIVE",
      slug: { not: listing.slug },
      city: listing.city,
      ...(scoped.partner ? { providerId: scoped.partner.id } : {}),
    },
    include: { genre: true, category: true, subcategory: true },
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  const related: RelatedListingCard[] = relatedRows.map((item) => ({
    slug: item.slug,
    title: item.title,
    city: item.city,
    genre: item.genre.name,
    price: decimal(item.pricePerMonth),
    image:
      (Array.isArray(item.imagesJson) && item.imagesJson[0] ? String(item.imagesJson[0]) : "") ||
      item.subcategory?.coverImagePath ||
      item.category.imagePath ||
      cms.branding.config.defaultListingImage ||
      "",
  }));

  const detail: ServiceDetailData = {
    id: listing.id,
    slug: listing.slug,
    title: listing.title,
    city: listing.city,
    area: listing.area,
    address: listing.address,
    dimensions: listing.dimensions,
    illumination: listing.illumination,
    price: decimal(listing.pricePerMonth),
    image: primaryImage,
    images: images.length ? images : primaryImage ? [primaryImage] : [],
    genre: listing.genre.name,
    categorySlug: listing.category.slug,
    categoryName: listing.category.name,
    subcategoryName: listing.subcategory?.name || "",
    subcategoryIcon: listing.subcategory?.icon || listing.category.icon || "campaign",
    provider: listing.provider.companyName,
    available: listing.availability.some((slot) => slot.status === "AVAILABLE"),
    specs: extractSpecs(listing.attributesJson),
  };

  return (
    <>
      <DynamicServiceDetail listing={detail} related={related} />
      <MarketplaceHydrator listing={detail} />
    </>
  );
}
