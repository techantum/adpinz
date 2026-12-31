import Link from "next/link";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { Icon } from "@/components/ui/Icon";
import { getPublicCms, sectionText } from "@/lib/cms";
import { ServiceCategoryNav } from "@/components/public/ServiceCategoryNav";
import { HeaderProfileMenu } from "@/components/public/HeaderProfileMenu";

export async function PublicHeader({ showCategoryBar = true }: { showCategoryBar?: boolean }) {
  const [session, cms] = await Promise.all([auth(), getPublicCms(["global"])]);
  const isLoggedIn = Boolean(session?.user?.id);
  const cartCount = isLoggedIn
    ? await db.cartItem.count({ where: { userId: session!.user!.id } })
    : 0;

  const roleSlug = session?.user?.roleSlug || "";
  const isSuperAdmin = roleSlug === "superadmin";
  const isProviderOrAgent = roleSlug === "provider" || roleSlug === "agent";

  const dashboardHref = isSuperAdmin
    ? "/admin/dashboard"
    : isProviderOrAgent
      ? "/provider/dashboard"
      : "/campaigns";

  const profileHref = isSuperAdmin
    ? "/admin/profile"
    : isProviderOrAgent
      ? "/provider/profile"
      : "/campaigns?tab=profile";

  const roleLabel = isSuperAdmin
    ? "Super Admin"
    : roleSlug === "provider"
      ? "Channel Partner"
      : roleSlug === "agent"
        ? "Agent"
        : roleSlug === "agency"
          ? "Agency"
          : "Advertiser";

  const globalPage = cms.pages.global;
  const branding = cms.branding;
  const wordmark = branding.config.wordmark || "adpinz";
  const brandIcon = branding.config.brandIcon || "campaign";
  const rawLogo = branding.logoLightPath || branding.logoDarkPath || "";
  const headerLogo = rawLogo && !rawLogo.startsWith("/images/welcome_skyline") ? rawLogo : "";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface">
      <div className="site-width px-4 sm:px-6 min-h-[84px] py-2 flex items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          {headerLogo ? (
            <img src={headerLogo} alt={wordmark} className="min-h-[60px] h-[60px] max-h-[68px] w-auto object-contain" />
          ) : (
            <>
              <span className="flex h-8 w-8 items-center justify-center rounded bg-adpinz-yellow text-on-adpinz-yellow">
                <Icon name={brandIcon} />
              </span>
              <span className="font-display text-headline-md tracking-tight text-on-surface">
                {wordmark}
                <sup className="ml-0.5 text-caption font-bold text-on-surface-muted">®</sup>
              </span>
            </>
          )}
        </Link>

        <form action="/services" className="relative hidden max-w-[460px] flex-1 md:flex">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-muted">
            {sectionText(globalPage, "searchIcon", "search")}
          </span>
          <input
            id="cms-hdr-search"
            name="q"
            placeholder={sectionText(globalPage, "searchPlaceholder", "Search advertising media, locations or categories")}
            className="h-10 w-full rounded-full border border-border bg-surface-subtle pl-10 pr-4 font-body text-body-sm text-on-surface placeholder:text-on-surface-muted focus:bg-surface focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"
          />
        </form>

        <div className="flex shrink-0 items-center gap-3">
          {isLoggedIn ? (
            <>
              <Link
                href="/campaigns"
                className="hidden h-10 items-center gap-1.5 rounded border border-border bg-surface px-3 font-label text-label-md text-on-surface transition-colors duration-state-change hover:bg-surface-subtle whitespace-nowrap md:inline-flex"
              >
                <Icon name={sectionText(globalPage, "myCampaignsIcon", sectionText(globalPage, "campaignsIcon", "campaign"))} className="text-[18px] text-on-surface-muted" />
                <span id="cms-hdr-campaigns">{sectionText(globalPage, "myCampaignsLabel", sectionText(globalPage, "campaignsLabel", "My Campaigns"))}</span>
              </Link>
              <Link
                href="/cart"
                className="relative inline-flex h-10 items-center gap-1.5 rounded border border-border bg-surface px-3.5 font-label text-label-md text-on-surface transition-colors duration-state-change hover:bg-surface-subtle whitespace-nowrap"
              >
                <Icon name={sectionText(globalPage, "bagIcon", "shopping_bag")} className="text-[19px]" />
                <span id="cms-hdr-bag" className="hidden sm:inline">{sectionText(globalPage, "bagLabel", "Your Bag")}</span>
                <span id="header-bag-count" className="rounded-full bg-adpinz-yellow px-1.5 py-0.5 font-label text-caption tabular-nums text-on-adpinz-yellow">
                  {cartCount}
                </span>
              </Link>
              <HeaderProfileMenu
                userName={session?.user?.name || session?.user?.email || "User"}
                userEmail={session?.user?.email || ""}
                roleLabel={roleLabel}
                dashboardHref={dashboardHref}
                profileHref={profileHref}
              />
            </>
          ) : (
            <>
              <Link
                href="/become-a-partner"
                className="hidden h-10 items-center rounded border border-border bg-surface px-3.5 font-label text-label-md text-on-surface transition-colors duration-state-change hover:bg-surface-subtle whitespace-nowrap md:inline-flex"
              >
                Become a Partner
              </Link>
              <Link
                href="/login"
                className="inline-flex h-10 items-center gap-1.5 rounded bg-adpinz-yellow px-4 sm:px-5 font-button text-button-md text-on-adpinz-yellow transition-colors duration-state-change hover:bg-adpinz-yellow-hover whitespace-nowrap"
              >
                <Icon name={sectionText(globalPage, "loginIcon", "login")} className="text-[18px]" />
                <span id="cms-hdr-login">{sectionText(globalPage, "loginLabel", "Login")}</span>
              </Link>
            </>
          )}
        </div>
      </div>
      {showCategoryBar ? <ServiceCategoryNav /> : null}
    </header>
  );
}
