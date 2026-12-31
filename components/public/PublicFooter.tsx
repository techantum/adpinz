import { Icon } from "@/components/ui/Icon";
import { getPublicCms, sectionArray, sectionText } from "@/lib/cms";
import { getPublicCatalog } from "@/lib/public-catalog";

type NavLink = { label: string; href: string };

export async function PublicFooter() {
  const [cms, catalog] = await Promise.all([getPublicCms(["global"]), getPublicCatalog()]);
  const globalPage = cms.pages.global;
  const branding = cms.branding;
  const wordmark = branding.config.wordmark || "adpinz";
  const brandIcon = branding.config.brandIcon || "campaign";
  const rawFooterLogo = branding.logoDarkPath || branding.logoLightPath || "";
  const footerLogo = rawFooterLogo && !rawFooterLogo.startsWith("/images/welcome_skyline") ? rawFooterLogo : "";
  const platformLinks = sectionArray<NavLink>(globalPage, "platformLinks");
  const legalLinks = sectionArray<NavLink>(globalPage, "legalLinks");
  const socials = Object.entries(branding.socialLinks || {}).filter(([, url]) => Boolean(url));

  return (
    <footer className="bg-sidebar-bg text-sidebar-text border-t border-sidebar-border mt-12">
      <div className="site-width px-4 sm:px-6 pt-12 pb-8 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-sidebar-border">
          <div className="lg:col-span-4 space-y-3">
            <a href="/" className="inline-flex items-center gap-2">
              {footerLogo ? (
                <img src={footerLogo} alt={wordmark} className="min-h-[60px] h-[60px] max-h-[68px] w-auto object-contain" />
              ) : (
                <>
                  <span className="w-8 h-8 rounded bg-adpinz-yellow flex items-center justify-center text-on-adpinz-yellow">
                    <Icon name={brandIcon} />
                  </span>
                  <span id="cms-ftr-wordmark" className="font-display text-headline-md text-surface">
                    {wordmark}
                    <sup className="text-caption text-adpinz-yellow ml-0.5">®</sup>
                  </span>
                </>
              )}
            </a>
            <p id="cms-ftr-bio" className="font-body text-body-sm text-sidebar-muted text-balance">
              {sectionText(globalPage, "footerBio")}
            </p>
            <div className="space-y-1.5 font-body text-body-sm text-sidebar-text pt-1">
              <p className="flex items-center gap-2">
                <Icon name={sectionText(globalPage, "phoneIcon", "call")} className="text-[16px] text-adpinz-yellow" />
                <span id="cms-ftr-phone">{branding.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Icon name={sectionText(globalPage, "emailIcon", "mail")} className="text-[16px] text-adpinz-yellow" />
                <span id="cms-ftr-email">{branding.email}</span>
              </p>
              <p className="flex items-start gap-2">
                <Icon name={sectionText(globalPage, "addressIcon", "location_on")} className="text-[16px] text-adpinz-yellow mt-0.5 shrink-0" />
                <span id="cms-ftr-address">{branding.address}</span>
              </p>
            </div>
            {socials.length > 0 ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {socials.map(([key, url]) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded border border-sidebar-border bg-sidebar-surface px-2.5 py-1 font-label text-caption uppercase text-sidebar-text hover:border-adpinz-yellow hover:text-adpinz-yellow transition-colors"
                  >
                    {key}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-title text-title-md text-surface mb-4">
              {sectionText(globalPage, "footerPlatformTitle", "Platform")}
            </h3>
            <ul className="space-y-2.5 font-body text-body-sm text-sidebar-muted">
              {platformLinks.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <a href={link.href} className="hover:text-surface transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-title text-title-md text-surface mb-4">
              {sectionText(globalPage, "footerGenresTitle", "Popular Genres")}
            </h3>
            <ul id="cms-ftr-genres" className="grid grid-cols-2 gap-x-4 gap-y-2 font-body text-body-sm text-sidebar-muted">
              {catalog.genres.slice(0, 10).map((genre) => (
                <li key={genre.id}>
                  <a
                    href={`/services?category=${encodeURIComponent(genre.categorySlug)}&q=${encodeURIComponent(genre.name)}`}
                    className="hover:text-surface transition-colors"
                  >
                    {genre.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-title text-title-md text-surface">
              {sectionText(globalPage, "newsletterTitle", "Media Alerts Newsletter")}
            </h3>
            <p className="font-body text-body-sm text-sidebar-muted">
              {sectionText(globalPage, "newsletterSubtitle")}
            </p>
            <form id="newsletter-form" className="space-y-2">
              <input
                id="cms-ftr-nl-input"
                type="email"
                required
                placeholder={sectionText(globalPage, "newsletterPlaceholder", "Work email address")}
                className="h-10 w-full rounded border border-sidebar-border bg-sidebar-surface px-3 font-body text-body-sm text-surface placeholder:text-sidebar-muted"
              />
              <button
                id="cms-ftr-nl-btn"
                type="submit"
                className="h-10 w-full rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow transition-colors"
              >
                {sectionText(globalPage, "newsletterButton", "Subscribe")}
              </button>
            </form>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-label text-label-sm uppercase tracking-wider text-adpinz-yellow">
            {sectionText(globalPage, "footerServicesTitle", "All Advertising Services by Category")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {catalog.categories.map((cat) => (
              <div key={cat.id} className="space-y-2">
                <a
                  href={`/services?category=${encodeURIComponent(cat.slug)}`}
                  className="inline-flex items-center gap-2 font-title text-title-sm text-surface hover:text-adpinz-yellow transition-colors"
                >
                  <Icon name={cat.icon} className="text-[18px] text-adpinz-yellow" />
                  {cat.name}
                </a>
                <ul className="flex flex-wrap gap-x-3 gap-y-1.5 font-body text-caption text-sidebar-muted">
                  {cat.subcategories.map((sub) => (
                    <li key={sub.id}>
                      <a
                        href={`/services?category=${encodeURIComponent(cat.slug)}&subcategory=${encodeURIComponent(sub.slug)}`}
                        className="hover:text-surface transition-colors"
                      >
                        {sub.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-sidebar-border flex flex-col sm:flex-row items-center justify-between gap-4 font-caption text-caption text-sidebar-muted">
          <p>{sectionText(globalPage, "copyrightText", `© ${new Date().getFullYear()} ${branding.config.companyName}. All rights reserved.`)}</p>
          <div className="flex flex-wrap items-center gap-4">
            {legalLinks.map((link) => (
              <a key={`${link.href}-${link.label}`} href={link.href} className="hover:text-surface transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
