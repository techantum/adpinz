"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { markAdpinzHydrated } from "@/components/stitch/hydration";
import { providerInternalPath } from "@/lib/portal";
import { serviceInventoryHref } from "@/lib/service-catalog";

type CatalogGroup = {
  id: string;
  slug: string;
  name: string;
  icon: string;
  subcategories: { id: string; slug: string; name: string; icon: string }[];
};

function partnerNavPath(pathname: string) {
  if (pathname === "/provider" || pathname.startsWith("/provider/")) return pathname;
  return providerInternalPath(pathname.replace(/^\/+/, "") || "dashboard");
}

const OPS = [
  { href: "/provider/hoardings", label: "My Inventory", icon: "layers" },
  { href: "/provider/calendar", label: "Availability Calendar", icon: "date_range" },
  { href: "/provider/bookings", label: "Bookings", icon: "event_available" },
  { href: "/provider/partners", label: "Partners & Access", icon: "handshake", badge: "partners" as const },
  { href: "/provider/agents", label: "Agents", icon: "groups", badge: "agents" as const },
  { href: "/provider/enquiries-quotations", label: "Enquiries", icon: "mail", badge: "enquiries" as const },
  { href: "/provider/enquiries-quotations", label: "Quotations", icon: "description" },
  { href: "/provider/customers", label: "Customers", icon: "groups" },
  { href: "/provider/campaigns", label: "Campaigns & Proof", icon: "campaign" },
  { href: "/provider/payments", label: "Payments & Invoices", icon: "receipt_long" },
  { href: "/provider/reports", label: "Reports & Analytics", icon: "bar_chart" },
  { href: "/provider/integrations", label: "Integrations", icon: "sync" },
  { href: "/provider/business-profile", label: "Business Profile", icon: "business" },
  { href: "/provider/master-data", label: "Master Data", icon: "tune", badge: "masters" as const },
  { href: "/provider/settings", label: "Settings", icon: "settings" },
  { href: "/provider/profile", label: "My Profile", icon: "person" },
];

export function PartnerChrome({
  title,
  subtitle,
  action,
  secondaryNav,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  secondaryNav?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = partnerNavPath(usePathname());
  const [service, setService] = useState("");
  const [company, setCompany] = useState("Partner");
  const [brandLogo, setBrandLogo] = useState("");
  const [wordmark, setWordmark] = useState("adpinz");
  const [open, setOpen] = useState(false);
  const [badges, setBadges] = useState({ partners: "00", agents: "00", enquiries: "00", masters: "00" });
  const [catalogGroups, setCatalogGroups] = useState<CatalogGroup[]>([]);

  useEffect(() => {
    setService(new URLSearchParams(window.location.search).get("service") || "");
  }, [pathname]);

  useEffect(() => {
    markAdpinzHydrated();
    void fetch("/api/public/cms?slugs=global")
      .then((res) => (res.ok ? res.json() : null))
      .then((cms) => {
        const b = cms?.branding;
        if (!b) return;
        const raw = b.logoDarkPath || b.logoLightPath || "";
        if (raw && !raw.startsWith("/images/welcome_skyline")) setBrandLogo(raw);
        if (b.config?.wordmark) setWordmark(b.config.wordmark);
      })
      .catch(() => undefined);
    void fetch("/api/provider/portal")
      .then((response) => response.json())
      .then((payload) => {
        if (payload?.provider?.companyName) setCompany(payload.provider.companyName);
        if (payload?.catalog?.categories) setCatalogGroups(payload.catalog.categories);
        setBadges({
          partners: String(payload?.stats?.partners ?? 0).padStart(2, "0"),
          agents: String(payload?.stats?.agents ?? 0).padStart(2, "0"),
          enquiries: String(payload?.stats?.enquiries ?? 0).padStart(2, "0"),
          masters: String(payload?.masters?.length ?? 0).padStart(2, "0"),
        });
      })
      .catch(() => undefined);
  }, []);

  const onInventory = pathname === "/provider/hoardings" || pathname.startsWith("/provider/hoardings/");

  function navClass(active: boolean, withBadge = false) {
    return `flex items-center ${withBadge ? "justify-between" : "gap-2.5"} px-3 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ${
      active ? "bg-adpinz-yellow text-on-adpinz-yellow" : "text-sidebar-text hover:bg-sidebar-surface"
    }`;
  }

  return (
    <div className="bg-canvas-bg text-on-surface font-body antialiased">
      <div className="min-h-screen flex relative">
        {open ? <button type="button" className="fixed inset-0 bg-sidebar-bg/50 z-30 lg:hidden" aria-label="Close navigation" onClick={() => setOpen(false)} /> : null}
        <aside
          id="app-sidebar"
          className={`fixed lg:sticky inset-y-0 left-0 z-40 w-[248px] shrink-0 bg-sidebar-bg text-sidebar-text h-screen flex flex-col border-r border-sidebar-border transition-transform duration-surface-enter lg:translate-x-0 lg:top-0 max-h-screen overflow-hidden ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
          aria-label="Partner Sidebar"
        >
          <div className="px-5 pt-4 pb-4 border-b border-sidebar-border">
            <a href="/provider/dashboard" className="inline-flex items-center gap-1 max-w-full">
              {brandLogo ? (
                <img
                  src={brandLogo}
                  alt={wordmark}
                  className="min-h-[60px] h-[60px] max-h-[68px] max-w-full w-auto object-contain"
                />
              ) : (
                <>
                  <span className="font-headline text-headline-lg text-adpinz-yellow tracking-tight">{wordmark}</span>
                  <span className="font-label text-caption text-adpinz-yellow">®</span>
                </>
              )}
            </a>
            <p className="font-label text-label-sm text-sidebar-muted mt-1.5">Partner Dashboard</p>
          </div>
          <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-2" aria-label="Partner Navigation">
            <a href="/provider/dashboard" className={navClass(pathname === "/provider/dashboard" || pathname === "/provider")}>
              <span className={`material-symbols-outlined text-[20px] ${pathname === "/provider/dashboard" || pathname === "/provider" ? "" : "text-sidebar-muted"}`}>home</span>
              <span>Dashboard</span>
            </a>
            <div className="pt-3 pb-1 px-3">
              <span className="font-label text-label-sm text-sidebar-muted">Advertising Services</span>
            </div>
            {catalogGroups.map((group) => (
              <div key={group.id} className="space-y-1">
                <div className="w-full flex items-center justify-between px-3 py-2 rounded text-sidebar-text">
                  <span className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[20px] text-adpinz-yellow">{group.icon || "category"}</span>
                    <span className="font-label text-label-lg">{group.name}</span>
                  </span>
                  <span className="material-symbols-outlined text-[18px] text-sidebar-muted">expand_more</span>
                </div>
                <ul className="pl-8 pr-2 space-y-1">
                  {group.subcategories.map((item) => {
                    const active = onInventory && service === item.name;
                    return (
                      <li key={item.id}>
                        <a
                          href={serviceInventoryHref(item.name)}
                          className={`flex items-center gap-2 py-1.5 px-2 rounded font-body text-body-sm transition-colors duration-state-change ${
                            active ? "bg-adpinz-yellow text-on-adpinz-yellow" : "text-sidebar-muted hover:text-sidebar-text hover:bg-sidebar-surface"
                          }`}
                        >
                          <span className={`w-1 h-1 rounded-full shrink-0 ${active ? "bg-on-adpinz-yellow" : "bg-sidebar-muted"}`} />
                          <span>{item.name}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            <div className="pt-3 mt-3 border-t border-sidebar-border space-y-1.5">
              <div className="px-3 pb-1">
                <span className="font-label text-label-sm text-sidebar-muted">Operations & Channels</span>
              </div>
              {OPS.map((item) => {
                const active =
                  item.label === "My Inventory"
                    ? onInventory && !service
                    : item.label === "Quotations"
                      ? false
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                const badge = item.badge ? badges[item.badge] : null;
                return (
                  <a key={item.label} href={item.href} className={navClass(active, Boolean(badge))} aria-current={active ? "page" : undefined}>
                    <span className="flex items-center gap-2.5">
                      <span className={`material-symbols-outlined text-[20px] ${active ? "" : "text-sidebar-muted"}`}>{item.icon}</span>
                      <span>{item.label}</span>
                    </span>
                    {badge ? (
                      <span className={`px-2 py-0.5 rounded-full font-label text-label-sm tabular-nums ${active ? "bg-on-adpinz-yellow/10 text-on-adpinz-yellow" : item.badge === "enquiries" ? "bg-adpinz-yellow text-on-adpinz-yellow" : "bg-sidebar-surface text-adpinz-yellow"}`}>
                        {badge}
                      </span>
                    ) : null}
                  </a>
                );
              })}
            </div>
          </nav>
        </aside>
        <div className="flex-1 flex flex-col min-w-0">
          <header className="min-h-[72px] bg-surface border-b border-border px-page-margin flex items-center justify-between gap-4 sticky top-0 z-20">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                aria-label="Toggle navigation"
                onClick={() => setOpen((value) => !value)}
                className="inline-flex items-center justify-center w-10 h-10 rounded hover:bg-surface-subtle text-on-surface"
              >
                <span className="material-symbols-outlined text-[22px]">menu</span>
              </button>
              <div className="min-w-0">
                <h1 className="font-headline text-headline-lg text-on-surface truncate">{title}</h1>
                {subtitle ? <p className="font-body text-body-sm text-on-surface-muted truncate">{subtitle}</p> : null}
              </div>
            </div>
            <div className="flex items-center gap-4">
              {action}
              <button
                type="button"
                aria-label="Notifications"
                className="relative inline-flex items-center justify-center w-10 h-10 rounded bg-surface hover:bg-surface-subtle text-on-surface border border-border shrink-0"
              >
                <span className="material-symbols-outlined text-[20px]">notifications</span>
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-danger ring-2 ring-surface" />
              </button>
              <div className="hidden sm:block h-7 w-px bg-border" />
              <a href="/provider/profile" className="flex items-center gap-3 py-1 px-1.5 rounded hover:bg-surface-subtle">
                <span className="w-9 h-9 rounded-full bg-sidebar-bg text-adpinz-yellow inline-flex items-center justify-center font-label text-label-sm shrink-0">
                  {company.slice(0, 2).toUpperCase()}
                </span>
                <span className="hidden md:flex flex-col">
                  <span className="font-title text-title-md text-on-surface leading-tight">{company}</span>
                  <span className="font-body text-body-sm text-on-surface-muted leading-tight">Partner</span>
                </span>
                <span className="material-symbols-outlined text-[18px] text-on-surface-muted hidden md:inline-block">keyboard_arrow_down</span>
              </a>
            </div>
          </header>
          <main className="flex-1 p-page-margin min-w-0">
            {secondaryNav ? (
              <div className="space-y-5">
                {secondaryNav}
                <div className="min-w-0 space-y-6 w-full">{children}</div>
              </div>
            ) : (
              <div className="space-y-6">{children}</div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
