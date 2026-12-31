import { db } from "@/lib/db";
import { decimal, inr } from "@/lib/format";
import { getPublicCms, resolveOgImage, sectionArray, sectionText } from "@/lib/cms";
import { getPublicCatalog } from "@/lib/public-catalog";
import { getMasterDropdowns } from "@/lib/master-data";
import { PublicHeader } from "@/components/public/PublicHeader";
import { PublicFooter } from "@/components/public/PublicFooter";
import { HomeServiceDirectory } from "@/components/public/HomeServiceDirectory";
import { MarketplaceHydrator } from "@/components/marketplace/MarketplaceHydrator";
import { Icon } from "@/components/ui/Icon";

export async function generateMetadata() {
  const cms = await getPublicCms(["home"]);
  const home = cms.pages.home;
  const ogImage = resolveOgImage(home?.ogImagePath, cms.branding.ogImagePath);
  return {
    title: home?.metaTitle || `${cms.branding.config.wordmark || "Adpinz"} — ${cms.branding.config.tagline}`,
    description: home?.metaDescription || sectionText(home, "heroSubtitle"),
    openGraph: ogImage ? { images: [ogImage] } : undefined,
    twitter: ogImage ? { card: "summary_large_image" as const, images: [ogImage] } : undefined,
  };
}

export default async function HomePage() {
  const [cms, catalog, masters, listings] = await Promise.all([
    getPublicCms(["home", "global"]),
    getPublicCatalog(),
    getMasterDropdowns({ groups: ["city"] }),
    db.mediaListing.findMany({
      where: {
        approvalStatus: "APPROVED",
        status: "ACTIVE",
        provider: { kycStatus: "APPROVED", onboardingStatus: "APPROVED", accountStatus: "ACTIVE" },
      },
      include: { category: true, subcategory: true, genre: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
  ]);

  const home = cms.pages.home;
  const branding = cms.branding;
  const fallbackImage = branding.config.defaultListingImage || "";
  const heroPrimaryImage = sectionText(home, "heroPrimaryImage", fallbackImage);
  const heroSecondaryImage = sectionText(home, "heroSecondaryImage", fallbackImage);
  const valueProps = sectionArray<{ icon: string; title: string; subtitle: string }>(home, "valueProps");
  const whyChooseCards = sectionArray<{ icon: string; title: string; description: string }>(home, "whyChooseCards");
  const cities = masters.byGroup.city || [];
  const totalFormats = catalog.subcategories.length;

  const topListings = listings.map((item) => ({
    id: item.id,
    slug: item.slug,
    title: item.title,
    city: item.city,
    area: item.area,
    dimensions: item.dimensions,
    genre: item.genre.name,
    categoryName: item.category.name,
    subcategoryName: item.subcategory?.name || "",
    price: decimal(item.pricePerMonth),
    image:
      (Array.isArray(item.imagesJson) && item.imagesJson[0] ? String(item.imagesJson[0]) : "") ||
      item.subcategory?.coverImagePath ||
      item.category.imagePath ||
      fallbackImage,
  }));

  return (
    <div className="bg-canvas-bg text-on-surface font-body antialiased min-h-screen flex flex-col">
      <PublicHeader showCategoryBar />

      <main className="site-width flex-1">
        {/* Hero Card (exact original Stitch UI/UX structure) */}
        <section className="px-4 sm:px-6 lg:px-0 pt-6 pb-4">
          <div className="bg-gradient-to-br from-surface via-surface to-adpinz-yellow-soft rounded-xl border border-border shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-adpinz-yellow-soft border border-adpinz-yellow/60">
                  <span className="w-2 h-2 rounded-full bg-adpinz-yellow" />
                  <span id="cms-hero-badge" className="font-label text-label-sm text-on-surface">
                    {sectionText(home, "heroBadge", "Enterprise Advertising Marketplace")}
                  </span>
                </div>

                <h1 id="cms-hero-title" className="font-display text-display-md text-on-surface">
                  {sectionText(home, "heroTitlePrefix", "Find Media Rates Across")}{" "}
                  <span className="relative inline-block text-on-surface">
                    {sectionText(home, "heroTitleHighlight", "Indoor, Outdoor")}
                    <span className="block h-1.5 w-full bg-adpinz-yellow rounded-full mt-0.5" />
                  </span>{" "}
                  {sectionText(home, "heroTitleSuffix", "& Digital")}
                </h1>

                {valueProps.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {valueProps.map((prop, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-surface/90 border border-border-subtle">
                        <span className="w-9 h-9 rounded-lg bg-adpinz-yellow-soft text-on-adpinz-yellow flex items-center justify-center shrink-0">
                          <Icon name={prop.icon || "verified"} className="text-[18px]" />
                        </span>
                        <div>
                          <p className="font-title text-label-lg text-on-surface">{prop.title}</p>
                          <p className="font-caption text-caption text-on-surface-muted">{prop.subtitle}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}

                <form
                  action="/services"
                  method="get"
                  className="bg-surface border-2 border-adpinz-yellow rounded-xl p-2 shadow-md flex flex-col sm:flex-row gap-2"
                >
                  <select
                    name="city"
                    aria-label="Select city"
                    className="h-11 px-3.5 rounded-lg border border-border bg-surface-subtle font-body text-body-md text-on-surface sm:w-40"
                  >
                    <option value="">{sectionText(home, "heroCityPlaceholder", "All Cities")}</option>
                    {cities.map((c) => (
                      <option key={c.id} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <select
                    id="home-category-select"
                    name="category"
                    aria-label="Select category"
                    className="h-11 px-3.5 rounded-lg border border-border bg-surface-subtle font-body text-body-md text-on-surface flex-1"
                  >
                    <option value="">
                      {sectionText(home, "heroCategoryPlaceholder", "All Media Categories")} ({totalFormats} Formats)
                    </option>
                    {catalog.categories.map((cat) => (
                      <option key={cat.id} value={cat.slug}>
                        {cat.name} Advertising ({cat.subcategories.length} Formats)
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow shadow-sm transition-colors shrink-0"
                  >
                    <span id="cms-hero-cta">{sectionText(home, "heroCtaLabel", "Find Media")}</span>
                    <Icon name={sectionText(home, "heroCtaIcon", "search")} className="text-[18px]" />
                  </button>
                </form>
              </div>

              <div className="lg:col-span-5">
                <div className="grid grid-cols-2 gap-3 relative">
                  <div className="relative rounded-xl overflow-hidden border border-border bg-surface shadow-sm h-[320px] sm:h-[380px]">
                    {heroPrimaryImage ? (
                      <img
                        src={heroPrimaryImage}
                        alt={sectionText(home, "heroPrimaryImageAlt", "Featured advertising media")}
                        className="w-full h-full object-cover"
                      />
                    ) : null}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sidebar-bg/70 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="px-2 py-0.5 rounded bg-adpinz-yellow text-on-adpinz-yellow font-label text-caption">
                        {sectionText(home, "heroPrimaryBadge", "DOOH · 3D LED")}
                      </span>
                      <p className="font-title text-label-md text-surface mt-1">
                        {sectionText(home, "heroPrimaryCaption", "Prime City Corners")}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 h-[320px] sm:h-[380px]">
                    <div className="relative rounded-xl overflow-hidden border border-border bg-surface shadow-sm flex-1">
                      {heroSecondaryImage ? (
                        <img
                          src={heroSecondaryImage}
                          alt={sectionText(home, "heroSecondaryImageAlt", "Indoor and transit advertising")}
                          className="w-full h-full object-cover"
                        />
                      ) : null}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sidebar-bg/70 via-transparent to-transparent" />
                      <p className="absolute bottom-2.5 left-3 font-label text-label-sm text-surface">
                        {sectionText(home, "heroSecondaryCaption", "Airport Terminals")}
                      </p>
                    </div>

                    <div className="bg-adpinz-yellow text-on-adpinz-yellow rounded-xl p-3.5 flex items-center gap-3 shadow-md border border-adpinz-yellow-hover">
                      <div className="w-9 h-9 rounded-full bg-surface flex items-center justify-center shrink-0 text-on-surface">
                        <Icon name={sectionText(home, "campaignDeskIcon", "call")} className="text-[18px]" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-label text-caption text-on-adpinz-yellow">
                          {sectionText(home, "campaignDeskLabel", "Campaign Desk")}
                        </p>
                        <p className="font-title text-title-md text-on-adpinz-yellow tabular-nums truncate">
                          {branding.phone}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Browse Media by Category & Genre (exact 7-column tile grid from DB Genres/Subcategories) */}
        <section className="px-4 sm:px-6 lg:px-0 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                {sectionText(home, "browseTitle", "Browse Media by Category & Genre")}
              </h2>
              <p className="font-caption text-caption text-on-surface-muted mt-0.5">
                {sectionText(home, "browseSubtitle", "All media genres & categories synced live from catalog settings")}
              </p>
            </div>
            <a href="/services" className="inline-flex items-center gap-1 font-label text-label-md text-on-surface hover:underline">
              {sectionText(home, "browseLinkLabel", "View all genres")}
              <Icon name={sectionText(home, "browseLinkIcon", "arrow_forward")} className="text-[16px]" />
            </a>
          </div>

          <div id="home-genre-grid" className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {catalog.genres.slice(0, 14).map((genre) => (
              <a
                key={genre.id}
                href={`/services?category=${encodeURIComponent(genre.categorySlug)}&q=${encodeURIComponent(genre.name)}`}
                className="bg-surface border border-border rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-adpinz-yellow hover:bg-adpinz-yellow-soft/40 hover:shadow-md transition-all group text-center"
              >
                <Icon name={genre.icon || "category"} className="text-[24px] text-on-surface group-hover:text-on-adpinz-yellow" />
                <span className="font-label text-caption uppercase tracking-wider text-on-surface">
                  {genre.name}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Top Viewed Media (exact 3-column grid from live DB MediaListing, zero overlap) */}
        <section className="px-4 sm:px-6 lg:px-0 py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-headline text-headline-md text-on-surface">
              {sectionText(home, "topViewedTitle", "Top Viewed Media")}
            </h2>
            <a href="/services" className="inline-flex items-center gap-1 font-label text-label-md text-on-surface hover:underline">
              {sectionText(home, "topViewedLinkLabel", "Explore all spaces")}
              <Icon name={sectionText(home, "topViewedLinkIcon", "arrow_forward")} className="text-[16px]" />
            </a>
          </div>

          {topListings.length === 0 ? (
            <div className="bg-surface border border-border rounded-xl p-8 text-center font-body text-body-sm text-on-surface-muted shadow-sm">
              No approved media listings published yet.
            </div>
          ) : (
            <div id="top-media-grid" data-ssr-hydrated="1" className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {topListings.map((item, idx) => (
                <a
                  key={item.id}
                  href={`/services/${item.slug}`}
                  className="bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all group"
                >
                  <div className="relative h-44 bg-surface-subtle overflow-hidden">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                      />
                    ) : null}
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-success text-surface font-label text-caption tabular-nums shadow-sm">
                      #{idx + 1}
                    </span>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-title text-title-md text-on-surface truncate">{item.title}</h3>
                      <p className="font-caption text-caption text-on-surface-muted mt-0.5 truncate">
                        {item.genre} · {item.city} {item.dimensions ? `· ${item.dimensions}` : ""}
                      </p>
                    </div>
                    <span className="font-title text-label-md text-on-surface tabular-nums shrink-0">
                      {inr(item.price)}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* Service Directory (exact original card with yellow filter bar + 3-column grid from DB Categories & Subcategories) */}
        <section id="services" className="px-4 sm:px-6 lg:px-0 py-10">
          <HomeServiceDirectory
            categories={catalog.categories}
            fallbackImage={fallbackImage}
            eyebrow={sectionText(home, "directoryEyebrow", "Service Directory")}
            heading={sectionText(home, "directoryTitle", "Explore our services")}
          />
        </section>

        {/* Why Brands Choose Adpinz (exact original dark 3-column banner from CMS) */}
        {whyChooseCards.length > 0 ? (
          <section className="px-4 sm:px-6 lg:px-0 py-10">
            <div className="bg-sidebar-bg text-sidebar-text rounded-xl p-8 border border-sidebar-border grid grid-cols-1 md:grid-cols-3 gap-6">
              {whyChooseCards.map((card, idx) => (
                <div key={idx}>
                  {idx === 0 ? (
                    <h2 className="font-headline text-headline-md text-surface">{card.title}</h2>
                  ) : (
                    <p className="font-title text-title-md text-adpinz-yellow">{card.title}</p>
                  )}
                  <p className="font-body text-body-sm text-sidebar-muted mt-2">{card.description}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </main>

      <PublicFooter />
      <MarketplaceHydrator />
    </div>
  );
}
