"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function PartnerOnboardingShell({
  children,
  title,
}: {
  children: React.ReactNode;
  title?: string;
}) {
  const [logo, setLogo] = useState("");
  const [wordmark, setWordmark] = useState("adpinz");

  useEffect(() => {
    void fetch("/api/public/cms?slugs=global")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        const branding = data.branding || {};
        setWordmark(branding.config?.wordmark || "adpinz");
        setLogo(branding.logoLightPath || branding.logoDarkPath || "");
      })
      .catch(() => null);
  }, []);

  async function logout() {
    await fetch("/api/session/logout", { method: "POST" });
    window.location.href = "/login";
  }

  return (
    <div className="min-h-screen bg-canvas-bg font-body text-on-surface">
      <header className="sticky top-0 z-20 border-b border-border bg-surface">
        <div className="mx-auto flex min-h-[84px] max-w-[1280px] items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            {logo ? (
              <img src={logo} alt={wordmark} className="min-h-[60px] h-[60px] max-h-[68px] w-auto object-contain" />
            ) : (
              <span className="font-display text-headline-md">{wordmark}</span>
            )}
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/contact" className="inline-flex h-10 items-center rounded border border-border bg-surface px-4 font-button text-button-md text-on-surface hover:bg-surface-subtle">
              Help / Support
            </Link>
            <button type="button" onClick={() => void logout()} className="inline-flex h-10 items-center rounded border border-border bg-surface px-4 font-button text-button-md text-on-surface hover:bg-surface-subtle">
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6">
        {title ? <h1 className="sr-only">{title}</h1> : null}
        {children}
      </main>
    </div>
  );
}
