"use client";

import { useEffect } from "react";
import { markAdpinzHydrated } from "@/components/stitch/hydration";
import { ADMIN_NAV, isAdminNavActive, useAdminSidebar } from "@/components/portal/AdminWorkspaceShell";

export { ADMIN_NAV, isAdminNavActive };

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase() || "SA";
}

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
  const { toggle, userName } = useAdminSidebar();

  useEffect(() => {
    markAdpinzHydrated();
  }, []);

  return (
    <>
      <header className="min-h-[72px] bg-surface border-b border-border px-page-margin flex items-center justify-between gap-4 sticky top-0 z-20">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={toggle}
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
          <a href="/admin/profile" className="flex items-center gap-3 py-1 px-1.5 rounded hover:bg-surface-subtle">
            <span className="w-9 h-9 rounded-full bg-sidebar-bg text-adpinz-yellow inline-flex items-center justify-center font-label text-label-sm shrink-0">
              {initialsOf(userName)}
            </span>
            <span className="hidden md:flex flex-col">
              <span className="font-title text-title-md text-on-surface leading-tight">{userName}</span>
              <span className="font-body text-body-sm text-on-surface-muted leading-tight">Super Admin</span>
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
    </>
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
