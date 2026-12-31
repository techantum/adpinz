"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminPublicPath } from "@/lib/portal";
import { toInternalAdminPath } from "@/lib/portal-href";

export const ADMIN_NAV: Array<{ href: string; label: string; icon: string; expand?: boolean }> = [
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
  { href: "/admin/master-data", label: "Master Data", icon: "database" },
  { href: "/admin/cms", label: "Website CMS", icon: "web" },
  { href: "/admin/settings", label: "Settings", icon: "settings" },
  { href: "/admin/profile", label: "My Profile", icon: "person" },
];

export function isAdminNavActive(pathname: string, href: string) {
  if (href === "/admin/providers") {
    return (
      pathname === "/admin/providers" ||
      /^\/admin\/providers\/(?!commission$|orders$|invoices$|payments$)[^/]+/.test(pathname) ||
      pathname === "/admin/providers/new"
    );
  }
  if (href === "/admin/catalog") {
    return pathname === "/admin/catalog" || (pathname.startsWith("/admin/catalog/") && !pathname.startsWith("/admin/catalog/genres"));
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

type AdminSidebarContextValue = {
  open: boolean;
  collapsed: boolean;
  userName: string;
  toggle: () => void;
  close: () => void;
};

const AdminSidebarContext = createContext<AdminSidebarContextValue>({
  open: false,
  collapsed: false,
  userName: "Super Admin",
  toggle: () => undefined,
  close: () => undefined,
});

export function useAdminSidebar() {
  return useContext(AdminSidebarContext);
}

export function AdminWorkspaceShell({
  userName,
  initialLogo = "",
  initialWordmark = "adpinz",
  children,
}: {
  userName: string;
  initialLogo?: string;
  initialWordmark?: string;
  children: React.ReactNode;
}) {
  const pathname = toInternalAdminPath(usePathname());
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [brandLogo, setBrandLogo] = useState(initialLogo);
  const [wordmark, setWordmark] = useState(initialWordmark);

  useEffect(() => {
    setBrandLogo(initialLogo);
    setWordmark(initialWordmark);
  }, [initialLogo, initialWordmark]);

  useEffect(() => {
    const onBrandUpdated = (event: Event) => {
      const detail = (event as CustomEvent)?.detail;
      if (!detail) return;
      const raw = detail.logoDarkPath || detail.logoLightPath || "";
      setBrandLogo(raw && !raw.startsWith("/images/welcome_skyline") ? raw : "");
      if (detail.config?.wordmark) setWordmark(detail.config.wordmark);
    };
    window.addEventListener("adpinz:branding-updated", onBrandUpdated);
    return () => window.removeEventListener("adpinz:branding-updated", onBrandUpdated);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("#sidebar-toggle")) {
        if (window.innerWidth < 1024) {
          setOpen((value) => !value);
        } else {
          setCollapsed((value) => !value);
        }
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const toggle = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setOpen((value) => !value);
    } else {
      setCollapsed((value) => !value);
    }
  };

  return (
    <AdminSidebarContext.Provider value={{ open, collapsed, userName, toggle, close: () => setOpen(false) }}>
      <div className="bg-canvas-bg text-on-surface font-body antialiased">
        <div className="min-h-screen flex relative">
          <div
            id="sidebar-backdrop"
            onClick={() => setOpen(false)}
            className={`fixed inset-0 bg-sidebar-bg/50 z-30 lg:hidden ${open ? "" : "hidden"}`}
            aria-hidden="true"
          />
          <aside
            id="app-sidebar"
            data-managed="react"
            className={`fixed lg:sticky inset-y-0 left-0 z-40 w-[248px] shrink-0 bg-sidebar-bg text-sidebar-text h-screen flex flex-col border-r border-sidebar-border transition-transform duration-surface-enter lg:top-0 max-h-screen overflow-hidden ${
              open ? "translate-x-0" : "-translate-x-full"
            } ${collapsed ? "lg:hidden" : "lg:translate-x-0"}`}
            aria-label="Super Admin Sidebar"
          >
            <div className="px-5 pt-4 pb-4 border-b border-sidebar-border">
              <Link href={adminPublicPath("/admin/dashboard")} className="inline-flex items-center gap-1 max-w-full">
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
              </Link>
              <p className="font-label text-label-sm text-sidebar-muted mt-1.5">Super Admin</p>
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
            </nav>
          </aside>
          <div className="flex-1 flex flex-col min-w-0">{children}</div>
        </div>
      </div>
    </AdminSidebarContext.Provider>
  );
}
