"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";

type CatalogNavItem = { label: string; icon: string; href: string };

export function AuthShell({
  children,
  brand,
}: {
  children: React.ReactNode;
  brand?: { name: string; logo?: string };
}) {
  const [bgImage, setBgImage] = useState("");
  const [wordmark, setWordmark] = useState(brand?.name || "adpinz");
  const [logoDark, setLogoDark] = useState(brand?.logo || "");
  const [brandIcon, setBrandIcon] = useState("campaign");
  const [backLabel, setBackLabel] = useState("Back to Website");
  const [navItems, setNavItems] = useState<CatalogNavItem[]>([]);

  useEffect(() => {
    void fetch("/api/public/cms?slugs=auth,global")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        const authSections = data.pages?.auth?.sections || {};
        const branding = data.branding || {};
        setBgImage(authSections.backgroundImage || branding.config?.defaultListingImage || "");
        if (!brand?.name && branding.config?.wordmark) setWordmark(branding.config.wordmark);
        const resolvedLogo = branding.logoDarkPath || branding.logoLightPath || "";
        if (!brand?.logo && resolvedLogo && !resolvedLogo.startsWith("/images/welcome_skyline")) {
          setLogoDark(resolvedLogo);
        }
        if (branding.config?.brandIcon) setBrandIcon(branding.config.brandIcon);
        if (authSections.backToWebsiteLabel) setBackLabel(authSections.backToWebsiteLabel);
      })
      .catch(() => null);

    void fetch("/api/public/catalog")
      .then((r) => (r.ok ? r.json() : null))
      .then((catalog) => {
        if (!catalog) return;
        const items: CatalogNavItem[] = [
          ...(catalog.categories || []).map((cat: any) => ({
            label: cat.name,
            icon: cat.icon || "category",
            href: `/services?category=${encodeURIComponent(cat.slug)}`,
          })),
          ...(catalog.subcategories || []).slice(0, 6).map((sub: any) => ({
            label: sub.name,
            icon: sub.icon || "campaign",
            href: `/services?category=${encodeURIComponent(sub.categorySlug)}&subcategory=${encodeURIComponent(sub.slug)}`,
          })),
        ];
        setNavItems(items);
      })
      .catch(() => null);
  }, [brand?.logo, brand?.name]);

  return (
    <div className="relative flex min-h-screen flex-col bg-sidebar-bg font-body text-on-surface antialiased">
      <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {bgImage ? <img src={bgImage} alt="" className="h-full w-full scale-105 object-cover" /> : null}
        <div className="absolute inset-0 bg-sidebar-bg/65" />
      </div>

      <header className="border-b border-sidebar-border/50 bg-sidebar-bg/55 backdrop-blur-md">
        <div className="site-width flex min-h-[84px] py-2 items-center justify-between px-4 sm:px-6">
          <a href="/" className="flex shrink-0 items-center gap-2">
            {logoDark ? (
              <img src={logoDark} alt={wordmark} className="min-h-[60px] h-[60px] max-h-[68px] w-auto object-contain" />
            ) : (
              <>
                <span className="flex h-8 w-8 items-center justify-center rounded bg-adpinz-yellow text-on-adpinz-yellow">
                  <span className="material-symbols-outlined text-[20px]">{brandIcon}</span>
                </span>
                <span className="font-display text-headline-md tracking-tight text-surface">
                  {wordmark}
                  {brand ? null : <sup className="ml-0.5 text-caption font-bold text-adpinz-yellow">®</sup>}
                </span>
              </>
            )}
          </a>
          <a
            href="/"
            className="inline-flex h-9 items-center gap-1.5 rounded border border-sidebar-border bg-sidebar-surface/70 px-3.5 font-label text-label-md text-surface transition-colors hover:bg-sidebar-surface"
          >
            <span className="material-symbols-outlined text-[18px] text-adpinz-yellow">arrow_back</span>
            {backLabel}
          </a>
        </div>
        {navItems.length > 0 ? (
          <nav aria-label="Service categories" className="overflow-x-auto border-t border-adpinz-yellow-hover bg-adpinz-yellow text-on-adpinz-yellow">
            <div className="site-width mx-auto flex h-11 w-max items-center gap-6 px-4 sm:px-6 lg:justify-center">
              {navItems.map((item) => (
                <a
                  key={`${item.href}-${item.label}`}
                  href={item.href}
                  className="inline-flex h-full items-center gap-1.5 whitespace-nowrap font-label text-label-sm font-semibold hover:underline focus-visible:underline"
                >
                  <Icon name={item.icon} className="text-[16px]" />
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        ) : null}
      </header>

      <main className="site-width flex flex-1 items-center justify-center px-4 py-12">{children}</main>
    </div>
  );
}
