"use client";

import { useEffect, useState } from "react";
import { SecondaryNav } from "@/components/portal/SecondaryNav";

export function PartnerBanner({ title, subtitle }: { title: string; subtitle: string }) {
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
        <span className="material-symbols-outlined text-[34px] text-[#c9a227] mt-0.5">handshake</span>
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

export function PartnerTabs({ partnerId, active }: { partnerId: string; active: string }) {
  const base = `/admin/providers/${partnerId}`;
  const tabs = [
    { id: "Partner Details", label: "Partner Details", icon: "person", href: base },
    { id: "Review", label: "Review", icon: "fact_check", href: `${base}/review` },
    { id: "Commission", label: "Commission", icon: "percent", href: `${base}?tab=Commission` },
    { id: "Orders", label: "Orders", icon: "shopping_cart", href: `${base}?tab=Orders` },
    { id: "Invoices", label: "Invoices", icon: "description", href: `${base}?tab=Invoices` },
    { id: "Payments", label: "Payments", icon: "account_balance_wallet", href: `${base}?tab=Payments` },
  ];
  return <SecondaryNav title="Partner" items={tabs} active={active} />;
}
