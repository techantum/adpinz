"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { markAdpinzHydrated } from "@/components/stitch/hydration";
import { adminPublicPath } from "@/lib/portal";
import { toInternalAdminPath } from "@/lib/portal-href";

export const ADMIN_NAV = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "home" },
  { href: "/admin/providers", label: "Partners", icon: "handshake" },
  { href: "/admin/catalog", label: "Categories", icon: "layers" },
  { href: "/admin/inventory", label: "Listings", icon: "grid_view" },
  { href: "/admin/orders", label: "Orders", icon: "shopping_cart" },
  { href: "/admin/invoices", label: "Invoices", icon: "description" },
  { href: "/admin/payments", label: "Payments", icon: "account_balance_wallet" },
  { href: "/admin/commission", label: "Commission", icon: "percent" },
  { href: "/admin/bookings", label: "Reports & Analytics", icon: "bar_chart" },
  { href: "/admin/roles", label: "Users & Access", icon: "group" },
  { href: "/admin/agents", label: "Agents", icon: "groups" },
  { href: "/admin/catalog/genres", label: "Master Data", icon: "database", expand: true },
  { href: "/admin/cms", label: "Website CMS", icon: "web" },
  { href: "/admin/settings", label: "Settings", icon: "settings" },
];

export function isAdminNavActive(pathname: string, href: string) {
  if (href === "/admin/providers") {
    return pathname === "/admin/providers" || /^\/admin\/providers\/(?!commission$|orders$|invoices$|payments$)[^/]+/.test(pathname) || pathname === "/admin/providers/new";
  }
  if (href === "/admin/catalog") {
    return pathname === "/admin/catalog" || (pathname.startsWith("/admin/catalog/") && !pathname.startsWith("/admin/catalog/genres"));
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

const QUICK = [
  { href: "/provider/dashboard", label: "Provider Portal", icon: "storefront" },
  { href: "/", label: "Public Marketplace", icon: "public" },
  { href: "/select-role", label: "Switch Role", icon: "swap_horiz" },
];

export function AdminChrome({
  title,
  action,
  secondaryNav,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  secondaryNav?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = toInternalAdminPath(usePathname());
  const [name, setName] = useState("Super Admin");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    markAdpinzHydrated();
    void fetch("/api/admin/portal")
      .then((response) => response.json())
      .then((payload) => {
        if (payload?.user?.name) setName(payload.user.name);
      })
      .catch(() => undefined);
  }, []);

  return (
    <div className="bg-canvas-bg text-on-surface font-body antialiased">
      <div className="min-h-screen flex relative">
        {open ? <button type="button" className="fixed inset-0 bg-sidebar-bg/50 z-30 lg:hidden" aria-label="Close navigation" onClick={() => setOpen(false)} /> : null}
        <aside
          id="app-sidebar"
          className={`fixed lg:sticky inset-y-0 left-0 z-40 w-[248px] shrink-0 bg-sidebar-bg text-sidebar-text h-screen flex flex-col border-r border-sidebar-border transition-transform duration-surface-enter lg:translate-x-0 lg:top-0 max-h-screen overflow-hidden ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
          aria-label="Super Admin Sidebar"
        >
          <div className="px-5 pt-5 pb-4 border-b border-sidebar-border">
            <Link href={adminPublicPath("/admin/dashboard")} className="inline-flex items-center gap-1">
              <span className="font-headline text-headline-lg text-adpinz-yellow tracking-tight">adpinz</span>
              <span className="font-label text-caption text-adpinz-yellow">®</span>
            </Link>
            <p className="font-label text-label-sm text-sidebar-muted mt-1">Super Admin</p>
          </div>
          <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-1.5" aria-label="Super Admin Navigation">
            {ADMIN_NAV.map((item) => {
              const active = isAdminNavActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={adminPublicPath(item.href)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ${
                    active ? "bg-adpinz-yellow text-on-adpinz-yellow" : "text-sidebar-text hover:bg-sidebar-surface"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  <span className="flex items-center gap-2.5">
                    <span className={`material-symbols-outlined text-[20px] ${active ? "" : "text-sidebar-muted"}`}>{item.icon}</span>
                    <span>{item.label}</span>
                  </span>
                  {item.expand ? (
                    <span className={`material-symbols-outlined text-[18px] ${active ? "" : "text-sidebar-muted"}`}>expand_more</span>
                  ) : null}
                </Link>
              );
            })}
            <div className="pt-4 mt-4 border-t border-sidebar-border space-y-1.5">
              <div className="px-3 pb-1">
                <span className="font-label text-label-sm text-sidebar-muted">Quick Portals</span>
              </div>
              {QUICK.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2.5 px-3 py-2 rounded text-sidebar-text hover:bg-sidebar-surface font-label text-label-lg transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[20px] text-sidebar-muted">{item.icon}</span>
                  <span>{item.label}</span>
                </a>
              ))}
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
              <h1 className="font-headline text-headline-lg text-on-surface truncate">{title}</h1>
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
              <a href="/select-role" className="flex items-center gap-3 py-1 px-1.5 rounded hover:bg-surface-subtle">
                <span className="w-9 h-9 rounded-full bg-sidebar-bg text-adpinz-yellow inline-flex items-center justify-center font-label text-label-sm shrink-0">
                  {name.slice(0, 2).toUpperCase()}
                </span>
                <span className="hidden md:flex flex-col">
                  <span className="font-title text-title-md text-on-surface leading-tight">{name}</span>
                  <span className="font-body text-body-sm text-on-surface-muted leading-tight">Super Admin</span>
                </span>
                <span className="material-symbols-outlined text-[18px] text-on-surface-muted hidden md:inline-block">keyboard_arrow_down</span>
              </a>
            </div>
          </header>
          <main className="flex-1 p-page-margin min-w-0">
            {secondaryNav ? (
              <div className="flex flex-col lg:flex-row gap-6 items-start">
                {secondaryNav}
                <div className="flex-1 min-w-0 space-y-6 w-full">{children}</div>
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

export function statusChip(status: string) {
  const value = status.trim();
  const ok = ["ACTIVE", "APPROVED", "Active", "Verified", "Enabled", "Paid", "PAID", "Live", "COMPLETED", "Completed", "PUBLISHED", "Published"].includes(value);
  const bad = ["SUSPENDED", "REJECTED", "REMOVED", "Suspended", "Disabled", "Inactive", "INACTIVE", "Flagged", "CANCELLED", "Cancelled", "FAILED", "Failed"].includes(value);
  if (ok) return "inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm";
  if (bad) return "inline-flex items-center px-2.5 py-0.5 rounded-full bg-danger-bg text-on-danger-bg font-label text-label-sm";
  return "inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm";
}
