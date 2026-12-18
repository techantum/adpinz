"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function HydrationGate() {
  const pathname = usePathname();

  useEffect(() => {
    const done = () => document.documentElement.removeAttribute("data-adpinz-hydrating");
    window.addEventListener("adpinz:hydrated", done);
    const timer = window.setTimeout(done, 2500);
    return () => {
      window.removeEventListener("adpinz:hydrated", done);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
