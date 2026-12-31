import { getPublicCms, resolveOgImage, sectionText } from "@/lib/cms";
import { PublicHeader } from "@/components/public/PublicHeader";
import { PublicFooter } from "@/components/public/PublicFooter";
import { BookingModal } from "@/components/public/BookingModal";
import { SearchResultsMount } from "@/components/marketplace/SearchResultsMount";
import { MarketplaceHydrator } from "@/components/marketplace/MarketplaceHydrator";

export async function generateMetadata() {
  const cms = await getPublicCms(["services"]);
  const page = cms.pages.services;
  const ogImage = resolveOgImage(page?.ogImagePath, cms.branding.ogImagePath);
  return {
    title: page?.metaTitle || `Explore Services · ${cms.branding.config.wordmark || "Adpinz"}`,
    description: page?.metaDescription || sectionText(page, "pageSubtitle"),
    openGraph: ogImage ? { images: [ogImage] } : undefined,
    twitter: ogImage ? { card: "summary_large_image" as const, images: [ogImage] } : undefined,
  };
}

export default async function ServicesPage() {
  const cms = await getPublicCms(["services"]);
  const page = cms.pages.services;

  return (
    <div className="min-h-screen flex flex-col bg-canvas-bg font-body text-on-surface antialiased">
      <PublicHeader showCategoryBar />

      <main className="site-width flex-1 px-4 sm:px-6 lg:px-0 py-6 space-y-5">
        <div className="bg-surface border border-border rounded-xl px-6 py-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">
              {sectionText(page, "pageEyebrow", "Verified Media Marketplace")}
            </p>
            <h1 className="font-headline text-headline-lg text-on-surface mt-0.5">
              {sectionText(page, "pageTitle", "Explore Advertising Services")}
            </h1>
            <p className="font-body text-body-sm text-on-surface-muted mt-1">
              {sectionText(page, "pageSubtitle")}
            </p>
          </div>
        </div>
        <div id="adpinz-dynamic-search" />
      </main>

      <BookingModal />
      <PublicFooter />
      <SearchResultsMount />
      <MarketplaceHydrator />
    </div>
  );
}
