"use client";

import { useEffect, useState } from "react";

export function CategoryBanner({ title, subtitle, icon = "layers" }: { title: string; subtitle: string; icon?: string }) {
  const [bannerImg, setBannerImg] = useState("");
  const [wordmark, setWordmark] = useState("adpinz");

  useEffect(() => {
    void fetch("/api/public/cms?slugs=global")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.branding?.config?.defaultListingImage) setBannerImg(data.branding.config.defaultListingImage);
        if (data?.branding?.config?.wordmark) setWordmark(data.branding.config.wordmark);
      })
      .catch(() => null);
  }, []);

  return (
    <section className="relative overflow-hidden rounded-xl border border-[#f3e3a1] bg-[#fff8dc] px-6 py-5 flex items-center justify-between gap-6">
      <div className="flex items-start gap-3 min-w-0">
        <span className="material-symbols-outlined text-[34px] text-[#c9a227] mt-0.5">{icon}</span>
        <div>
          <h2 className="font-headline text-headline-lg text-on-surface">{title}</h2>
          <p className="font-body text-body-sm text-on-surface-muted mt-1">{subtitle}</p>
        </div>
      </div>
      {bannerImg ? (
        <div className="hidden md:block relative h-[88px] w-[280px] shrink-0 overflow-hidden rounded-lg">
          <img src={bannerImg} alt="" className="h-full w-full object-cover" />
          <span className="absolute right-3 top-3 rounded bg-adpinz-yellow px-2 py-0.5 font-label text-label-sm text-on-adpinz-yellow">{wordmark}</span>
        </div>
      ) : null}
    </section>
  );
}

export function StatusToggle({ checked, onChange, label }: { checked: boolean; onChange: (value: boolean) => void; label?: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label || "Toggle status"}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${checked ? "bg-success" : "bg-border"}`}
    >
      <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform ${checked ? "translate-x-5" : "translate-x-1"}`} />
    </button>
  );
}
