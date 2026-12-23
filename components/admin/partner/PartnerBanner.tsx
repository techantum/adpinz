"use client";

import { SecondaryNav } from "@/components/portal/SecondaryNav";

export function PartnerBanner({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="relative overflow-hidden rounded-xl border border-[#f3e3a1] bg-[#fff8dc] px-6 py-5 flex items-center justify-between gap-6">
      <div className="flex items-start gap-3 min-w-0">
        <span className="material-symbols-outlined text-[34px] text-[#c9a227] mt-0.5">handshake</span>
        <div>
          <h2 className="font-headline text-headline-lg text-on-surface">{title}</h2>
          <p className="font-body text-body-sm text-on-surface-muted mt-1">{subtitle}</p>
        </div>
      </div>
      <div className="hidden md:block relative h-[88px] w-[280px] shrink-0 overflow-hidden rounded-lg">
        <img src="/images/welcome_skyline_billboard.jpg" alt="" className="h-full w-full object-cover" />
        <span className="absolute right-3 top-3 rounded bg-adpinz-yellow px-2 py-0.5 font-label text-label-sm text-on-adpinz-yellow">adpinz</span>
      </div>
    </section>
  );
}

export function PartnerListTabs({ active }: { active: string }) {
  const tabs = [
    { id: "Partners", label: "Partners", icon: "handshake", href: "/admin/providers" },
    { id: "Commission", label: "Commission", icon: "percent", href: "/admin/providers/commission" },
    { id: "Orders", label: "Orders", icon: "shopping_cart", href: "/admin/providers/orders" },
    { id: "Invoices", label: "Invoices", icon: "description", href: "/admin/providers/invoices" },
    { id: "Payments", label: "Payments", icon: "account_balance_wallet", href: "/admin/providers/payments" },
  ];
  return <SecondaryNav title="Partners" items={tabs} active={active} />;
}

export function PartnerTabs({ partnerId, active }: { partnerId: string; active: string }) {
  const base = `/admin/providers/${partnerId}`;
  const tabs = [
    { id: "Partner Details", label: "Partner Details", icon: "person", href: base },
    { id: "Commission", label: "Commission", icon: "percent", href: `${base}?tab=Commission` },
    { id: "Orders", label: "Orders", icon: "shopping_cart", href: `${base}?tab=Orders` },
    { id: "Invoices", label: "Invoices", icon: "description", href: `${base}?tab=Invoices` },
    { id: "Payments", label: "Payments", icon: "account_balance_wallet", href: `${base}?tab=Payments` },
  ];
  return <SecondaryNav title="Partner" items={tabs} active={active} />;
}
