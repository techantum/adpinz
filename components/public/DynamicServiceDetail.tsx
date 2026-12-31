import { inr } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";
import { PublicHeader } from "@/components/public/PublicHeader";
import { PublicFooter } from "@/components/public/PublicFooter";
import { getPublicCms, sectionArray, sectionText } from "@/lib/cms";

export type ServiceDetailData = {
  id: string;
  slug: string;
  title: string;
  city: string;
  area: string;
  address: string;
  dimensions: string;
  illumination: string;
  price: number;
  image: string;
  images: string[];
  genre: string;
  categorySlug: string;
  categoryName: string;
  subcategoryName: string;
  subcategoryIcon: string;
  provider: string;
  available: boolean;
  specs: Array<{ label: string; value: string }>;
};

export type RelatedListingCard = {
  slug: string;
  title: string;
  city: string;
  genre: string;
  price: number;
  image: string;
};

export async function DynamicServiceDetail({
  listing,
  related,
  baseHref = "/services",
}: {
  listing: ServiceDetailData;
  related: RelatedListingCard[];
  baseHref?: string;
}) {
  const cms = await getPublicCms(["service-detail", "global"]);
  const page = cms.pages["service-detail"];
  const branding = cms.branding;
  const plannerImage = sectionText(page, "plannerBannerImage");
  const trustBadges = sectionArray<{ icon: string; label: string }>(page, "trustBadges");

  const packages = [
    {
      name: `${listing.title} · 1 Month Standard`,
      description: `${listing.dimensions || "Standard format"} • ${listing.illumination || "Standard lighting"} • ${listing.area || listing.city}`,
      price: listing.price,
    },
    {
      name: `${listing.title} · 3 Months Brand Recall`,
      description: `Continuous visibility in ${listing.city} with printing & installation coordination by ${listing.provider}.`,
      price: Math.round(listing.price * 2.85),
    },
    {
      name: `${listing.title} · 6 Months Dominance`,
      description: `Priority slot lock with mid-campaign creative refresh and proof-of-execution photos.`,
      price: Math.round(listing.price * 5.4),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-canvas-bg font-body text-on-surface antialiased">
      <PublicHeader showCategoryBar />

      <main className="site-width flex-1 px-4 sm:px-6 lg:px-0 py-6 space-y-8">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 font-caption text-caption text-on-surface-muted">
          <a href="/" className="hover:text-on-surface">Home</a>
          <span>/</span>
          <a href={`/services?category=${encodeURIComponent(listing.categorySlug)}`} className="hover:text-on-surface">
            {listing.categoryName}
          </a>
          {listing.subcategoryName ? (
            <>
              <span>/</span>
              <span>{listing.subcategoryName}</span>
            </>
          ) : null}
          <span>/</span>
          <span className="text-on-surface font-medium">{listing.title}</span>
        </nav>

        {/* Top Overview Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Gallery & Details */}
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl overflow-hidden border border-border bg-surface shadow-sm">
              <div className="relative aspect-[16/9] bg-surface-subtle">
                {listing.image ? (
                  <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-on-surface-muted">
                    <Icon name={listing.subcategoryIcon || "campaign"} className="text-[48px]" />
                  </div>
                )}
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-surface/95 px-3 py-1 font-label text-caption text-on-surface shadow-sm">
                  <Icon name={listing.subcategoryIcon || "campaign"} className="text-[15px] text-adpinz-yellow" />
                  {listing.subcategoryName || listing.genre}
                </span>
                <span
                  className={`absolute top-4 right-4 rounded-full px-3 py-1 font-label text-caption shadow-sm ${
                    listing.available ? "bg-success text-surface" : "bg-surface-subtle text-on-surface-muted"
                  }`}
                >
                  {listing.available ? "Available Now" : "Check Availability"}
                </span>
              </div>
              {listing.images.length > 1 ? (
                <div className="grid grid-cols-4 gap-2 p-3 border-t border-border bg-surface-subtle">
                  {listing.images.slice(0, 4).map((img, i) => (
                    <img key={i} src={img} alt={`${listing.title} ${i + 1}`} className="h-20 w-full rounded object-cover border border-border" />
                  ))}
                </div>
              ) : null}
            </div>

            <div className="rounded-xl border border-border bg-surface p-6 space-y-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="font-display text-headline-lg text-on-surface">{listing.title}</h1>
                  <p className="font-body text-body-md text-on-surface-muted mt-1 flex items-center gap-1.5">
                    <Icon name="location_on" className="text-[18px] text-adpinz-yellow" />
                    {[listing.address, listing.area, listing.city].filter(Boolean).join(", ")}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-caption text-caption text-on-surface-muted">Starting from</p>
                  <p className="font-display text-headline-md text-on-surface tabular-nums">{inr(listing.price)} / mo</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border">
                <div className="rounded-lg bg-surface-subtle p-3">
                  <p className="font-caption text-caption text-on-surface-muted">Category</p>
                  <p className="font-label text-label-md mt-0.5">{listing.categoryName}</p>
                </div>
                <div className="rounded-lg bg-surface-subtle p-3">
                  <p className="font-caption text-caption text-on-surface-muted">Format / Genre</p>
                  <p className="font-label text-label-md mt-0.5">{listing.subcategoryName || listing.genre}</p>
                </div>
                <div className="rounded-lg bg-surface-subtle p-3">
                  <p className="font-caption text-caption text-on-surface-muted">Dimensions</p>
                  <p className="font-label text-label-md mt-0.5">{listing.dimensions || "Standard"}</p>
                </div>
                <div className="rounded-lg bg-surface-subtle p-3">
                  <p className="font-caption text-caption text-on-surface-muted">Lighting / Spec</p>
                  <p className="font-label text-label-md mt-0.5">{listing.illumination || "Standard"}</p>
                </div>
                {listing.specs.map((spec) => (
                  <div key={spec.label} className="rounded-lg bg-surface-subtle p-3">
                    <p className="font-caption text-caption text-on-surface-muted">{spec.label}</p>
                    <p className="font-label text-label-md mt-0.5">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Advertising Options & Packages */}
            <section className="space-y-4">
              <h2 className="font-headline text-headline-md text-on-surface">
                {sectionText(page, "packagesTitle", "Booking Options & Packages")}
              </h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {packages.map((pack) => (
                  <article key={pack.name} className="rounded-xl border border-border bg-surface p-5 shadow-sm flex flex-col gap-3">
                    <h3 className="font-title text-title-md text-on-surface">{pack.name}</h3>
                    <p className="font-body text-body-sm text-on-surface-muted">{pack.description}</p>
                    <p className="mt-auto pt-2 font-title text-title-lg text-on-surface tabular-nums">
                      {inr(pack.price)} <span className="font-caption text-caption text-on-surface-muted">+ GST</span>
                    </p>
                    <button
                      type="button"
                      data-add-option={pack.name}
                      data-add-price={String(pack.price)}
                      className="add-to-bag-btn h-10 w-full rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow"
                    >
                      Add to Bag
                    </button>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* Sticky Booking & CMS Media Planner Sidebar */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <div className="rounded-xl border border-border bg-surface p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-on-surface-muted">Verified Media Partner</span>
                <span className="font-label text-label-md text-on-surface">{listing.provider}</span>
              </div>
              <button
                type="button"
                data-add-option={listing.title}
                data-add-price={String(listing.price)}
                className="add-to-bag-btn h-11 w-full rounded-lg bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-button-md text-on-adpinz-yellow inline-flex items-center justify-center gap-2"
              >
                <Icon name={sectionText(page, "addToCartIcon", "shopping_bag")} className="text-[18px]" />
                <span id="detail-cart-label">{sectionText(page, "addToCartLabel", "Add to Cart")}</span> · {inr(listing.price)}
              </button>
              <a
                href={sectionText(page, "plannerCtaHref", "/contact")}
                className="h-11 w-full rounded-lg border border-border bg-surface hover:bg-surface-subtle font-button text-button-md text-on-surface inline-flex items-center justify-center gap-2"
              >
                <Icon name={sectionText(page, "plannerIcon", "support_agent")} className="text-[18px]" />
                {sectionText(page, "plannerCtaLabel", "Contact Media Desk")}
              </a>

              {trustBadges.length > 0 ? (
                <ul className="pt-3 border-t border-border space-y-2">
                  {trustBadges.map((badge, i) => (
                    <li key={i} className="flex items-center gap-2 font-body text-body-sm text-on-surface-muted">
                      <Icon name={badge.icon || "verified"} className="text-[17px] text-adpinz-yellow" />
                      <span>{badge.label}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            {/* CMS-managed Media Planner Banner */}
            <div className="rounded-xl border border-border bg-surface overflow-hidden shadow-sm">
              {plannerImage ? (
                <img src={plannerImage} alt={sectionText(page, "plannerBannerAlt", "Media Planner")} className="w-full h-36 object-cover" />
              ) : null}
              <div className="p-5 space-y-2">
                <h3 className="font-title text-title-md text-on-surface">
                  {sectionText(page, "plannerTitle", "Need a Custom Multi-City Media Plan?")}
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted">
                  {sectionText(page, "plannerDescription")}
                </p>
                <p className="font-label text-label-sm text-on-surface pt-1">
                  {branding.phone} · {branding.email}
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Media Opportunities (100% from DB) */}
        <section className="space-y-4 pt-4 border-t border-border">
          <h2 className="font-headline text-headline-md text-on-surface">
            {sectionText(page, "relatedTitle", "Related Media Opportunities")}
          </h2>
          {related.length === 0 ? (
            <p className="font-body text-body-sm text-on-surface-muted">No related media in this city yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((item) => (
                <a
                  key={item.slug}
                  href={`${baseHref}/${item.slug}`}
                  className="bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:border-adpinz-yellow transition-colors group"
                >
                  <div className="h-40 overflow-hidden bg-surface-subtle">
                    {item.image ? (
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : null}
                  </div>
                  <div className="p-4">
                    <p className="font-caption text-caption text-on-surface-muted">
                      {item.genre} · {item.city}
                    </p>
                    <h3 className="font-title text-title-md text-on-surface mt-0.5">{item.title}</h3>
                    <p className="font-label text-label-sm text-on-surface mt-1.5 tabular-nums">
                      From {inr(item.price)} / mo
                    </p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
