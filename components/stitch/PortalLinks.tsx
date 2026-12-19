"use client";

import { useEffect } from "react";
import { toPublicHref } from "@/lib/portal-href";

function rewriteAnchors() {
  document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("#") || href.startsWith("tel:")) return;
    const next = toPublicHref(href);
    if (next !== href) link.setAttribute("href", next);
  });
}

export function PortalLinks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("#") || href.startsWith("tel:")) return;
      const next = toPublicHref(href);
      if (next === href) return;
      event.preventDefault();
      window.location.href = next;
    };

    const start = () => {
      rewriteAnchors();
      const observer = new MutationObserver(() => rewriteAnchors());
      observer.observe(document.body, { childList: true, subtree: true });
      return observer;
    };

    let observer: MutationObserver | null = null;
    const timer = window.setTimeout(() => {
      observer = start();
    }, 250);
    document.addEventListener("click", onClick, true);
    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}
