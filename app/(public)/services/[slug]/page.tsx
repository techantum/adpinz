import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { ServiceDetailScreen } from "@/components/screens/service-detail";
import { MarketplaceHydrator } from "@/components/marketplace/MarketplaceHydrator";
import { decimal } from "@/lib/format";

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = await prisma.mediaListing.findUnique({
    where: { slug },
    include: { genre: true, category: true, provider: true, availability: true },
  });
  if (!listing || listing.approvalStatus !== "APPROVED") notFound();

  return (
    <ScreenPage>
      <ServiceDetailScreen />
      <MarketplaceHydrator
        listing={{
          id: listing.id,
          slug: listing.slug,
          title: listing.title,
          city: listing.city,
          area: listing.area,
          address: listing.address,
          dimensions: listing.dimensions,
          illumination: listing.illumination,
          price: decimal(listing.pricePerMonth),
          image: Array.isArray(listing.imagesJson) ? String(listing.imagesJson[0]) : "/images/hoarding_necklace_road.jpg",
          genre: listing.genre.name,
          provider: listing.provider.companyName,
          available: listing.availability.some((slot) => slot.status === "AVAILABLE"),
        }}
      />
    </ScreenPage>
  );
}
