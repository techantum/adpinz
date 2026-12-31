"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export function HeaderProfileMenu({
  userName,
  userEmail,
  roleLabel,
  dashboardHref,
  profileHref,
}: {
  userName: string;
  userEmail: string;
  roleLabel: string;
  dashboardHref: string;
  profileHref: string;
}) {
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDocClick(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      const response = await fetch("/api/session/logout", { method: "POST" });
      const payload = (await response.json().catch(() => ({}))) as { href?: string };
      window.location.href = payload.href || "/login";
    } catch {
      window.location.href = "/login";
    }
  }

  const firstName = userName.trim().split(/\s+/)[0] || "Profile";

  return (
    <div ref={containerRef} className="relative" data-react-profile-menu="1">
      <button
        type="button"
        data-react-profile-menu="1"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-10 items-center gap-1.5 rounded bg-adpinz-yellow px-3.5 sm:px-4 font-button text-button-md text-on-adpinz-yellow transition-colors duration-state-change hover:bg-adpinz-yellow-hover whitespace-nowrap"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          person
        </span>
        <span id="cms-hdr-login">{firstName}</span>
        <span
          className={`material-symbols-outlined text-[18px] transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        >
          keyboard_arrow_down
        </span>
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-56 rounded-lg border border-border bg-surface py-1.5 shadow-md"
        >
          <div className="px-3.5 py-2 border-b border-border-subtle">
            <p className="font-label text-label-md text-on-surface truncate">{userName}</p>
            <p className="font-body text-caption text-on-surface-muted truncate">{userEmail}</p>
            <p className="font-label text-caption text-on-surface-muted mt-0.5">{roleLabel}</p>
          </div>

          <div className="py-1">
            <Link
              href={dashboardHref}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-3.5 py-2 font-label text-label-md text-on-surface hover:bg-surface-subtle transition-colors"
            >
              <span className="material-symbols-outlined text-[18px] text-on-surface-muted" aria-hidden="true">
                dashboard
              </span>
              <span>My Dashboard</span>
            </Link>
            <Link
              href={profileHref}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-3.5 py-2 font-label text-label-md text-on-surface hover:bg-surface-subtle transition-colors"
            >
              <span className="material-symbols-outlined text-[18px] text-on-surface-muted" aria-hidden="true">
                person
              </span>
              <span>My Profile</span>
            </Link>
          </div>

          <div className="border-t border-border-subtle pt-1">
            <button
              type="button"
              role="menuitem"
              disabled={loggingOut}
              onClick={() => void handleLogout()}
              className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left font-label text-label-md text-danger hover:bg-surface-subtle transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                logout
              </span>
              <span>{loggingOut ? "Signing out…" : "Logout"}</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
