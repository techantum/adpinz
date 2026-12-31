import Link from "next/link";
import { db } from "@/lib/db";
import { decimal, inr } from "@/lib/format";
import { resolvePublicPartner } from "@/lib/partner-context";
import { getPublicCms } from "@/lib/cms";
import { PartnerSiteShell, PartnerUnavailable } from "@/components/partner/PartnerSiteShell";

export default async function PartnerLandingPage() {
  const scoped = await resolvePublicPartner();
  if (scoped.state === "agent") {
    return <PartnerUnavailable title="Agent workspace" message="Please access your Agent account through your Partner's login page." />;
  }
  if (scoped.state === "missing" || !scoped.partner) {
    return <PartnerUnavailable title="Partner workspace not found" message="This Partner workspace is not registered on Adpinz." />;
  }
  if (scoped.state !== "ready") {
    return <PartnerUnavailable title="Partner workspace unavailable" message="This Partner is currently inactive or suspended." />;
  }

  const partner = scoped.partner;
  const [listings, cms] = await Promise.all([
    db.mediaListing.findMany({
      where: { providerId: partner.id, status: "ACTIVE", approvalStatus: "APPROVED" },
      include: { category: true, subcategory: true, genre: true, availability: true },
      orderBy: { createdAt: "desc" },
    }),
    getPublicCms(["global"]),
  ]);
  const defaultImg = cms.branding.config.defaultListingImage || "";
  const cities = [...new Set(listings.map((listing) => listing.city))];
  const categories = [...new Set(listings.map((listing) => listing.category.name))];
  const featured = listings.slice(0, 6);

  return (
    <PartnerSiteShell partner={partner} categories={categories}>
      <section className="bg-sidebar-bg text-surface">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <p className="font-label text-label-sm text-adpinz-yellow">Partner advertising workspace</p>
            <h1 className="font-display text-display-lg">{partner.companyName}</h1>
            <p className="font-body text-body-lg text-sidebar-text">
              {partner.description || `${partner.companyName} lists verified indoor, outdoor, and digital advertising inventory for Agents and business buyers.`}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={`/${partner.slug}/listings`} className="inline-flex h-11 items-center px-5 rounded bg-adpinz-yellow text-on-adpinz-yellow font-button">
                Browse listings
              </Link>
              <Link href={`/${partner.slug}/login`} className="inline-flex h-11 items-center px-5 rounded border border-sidebar-border font-button">
                Login
              </Link>
            </div>
          </div>
          {partner.heroPath || partner.logoPath || defaultImg ? (
            <img
              src={partner.heroPath || partner.logoPath || defaultImg}
              alt=""
              className="w-full h-72 object-cover rounded-xl border border-sidebar-border"
            />
          ) : null}
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <form action={`/${partner.slug}/listings`} className="flex flex-col sm:flex-row gap-3">
          <input name="q" placeholder="Search this Partner's inventory" className="h-11 flex-1 rounded-lg border border-border px-3" />
          <button className="h-11 px-5 rounded bg-adpinz-yellow font-button text-on-adpinz-yellow">Search</button>
        </form>

        <div className="grid sm:grid-cols-3 gap-4">
          {categories.map((category) => (
            <Link key={category} href={`/${partner.slug}/listings?category=${encodeURIComponent(category.toLowerCase())}`} className="rounded-xl border border-border bg-surface p-5">
              <p className="font-label text-label-sm text-on-surface-muted">Category</p>
              <h2 className="font-title text-title-lg mt-1">{category}</h2>
            </Link>
          ))}
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-headline-md">Featured listings</h2>
            <Link href={`/${partner.slug}/listings`} className="font-label text-label-md">View all</Link>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {featured.map((listing) => (
              <Link key={listing.id} href={`/${partner.slug}/listings/${listing.slug}`} className="rounded-xl border border-border bg-surface overflow-hidden hover:border-adpinz-yellow">
                <img
                  src={
                    (Array.isArray(listing.imagesJson) && listing.imagesJson[0] ? String(listing.imagesJson[0]) : "") ||
                    listing.subcategory?.coverImagePath ||
                    listing.category.imagePath ||
                    defaultImg
                  }
                  alt=""
                  className="h-44 w-full object-cover"
                />
                <div className="p-4 space-y-1">
                  <h3 className="font-title text-title-md">{listing.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-muted">{listing.area}, {listing.city}</p>
                  <p className="font-title text-title-md">{inr(decimal(listing.pricePerMonth))} / mo</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div id="about" className="rounded-xl border border-border bg-surface p-6 grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="font-display text-headline-md">Partner information</h2>
            <p className="mt-2 font-body text-body-md text-on-surface-muted">{partner.address}</p>
            <p className="font-body text-body-md">{partner.city}</p>
            <p className="mt-2 font-body text-body-sm">Categories: {partner.primaryCategory || categories.join(", ") || "Advertising"}</p>
          </div>
          <div>
            <h2 className="font-display text-headline-md">Service locations</h2>
            <p className="mt-2 font-body text-body-md">{cities.join(" · ") || partner.city}</p>
            <p className="mt-4 font-body text-body-sm text-on-surface-muted">{listings.length} available advertising opportunities</p>
          </div>
        </div>
      </section>
    </PartnerSiteShell>
  );
}
