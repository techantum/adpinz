"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { toInternalAdminPath } from "@/lib/portal-href";

const PAGE_SCRIPTS: Record<string, { src: string; readyId: string }> = {
  "/admin/cms": { src: "/stitch-scripts/admin-cms.js", readyId: "cms-page-list" },
  "/admin/roles": { src: "/stitch-scripts/admin-roles.js", readyId: "roles-list" },
  "/admin/catalog/genres": { src: "/stitch-scripts/admin-catalog.js", readyId: "genres-tbody" },
};

export function StitchPageScripts() {
  const pathname = toInternalAdminPath(usePathname());

  useEffect(() => {
    const page = PAGE_SCRIPTS[pathname];
    if (!page) return;

    if (pathname.startsWith("/admin") || document.querySelector("[data-adpinz-live]")) return;

    const marker = document.getElementById(page.readyId);
    if (!marker || marker.dataset.stitchReady === "1") return;

    let cancelled = false;
    fetch(page.src)
      .then((response) => {
        if (!response.ok) throw new Error(`Failed to load ${page.src}`);
        return response.text();
      })
      .then((code) => {
        if (cancelled || marker.dataset.stitchReady === "1") return;
        marker.dataset.stitchReady = "1";
        new Function(code)();
      })
      .catch((error) => {
        console.error(error);
      });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
