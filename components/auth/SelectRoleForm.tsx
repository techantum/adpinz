"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/auth/AuthShell";

const cards = [
  {
    slug: "advertiser" as const,
    title: "Advertiser / Customer",
    copy: "I want to discover and book advertising opportunities.",
    icon: "storefront",
  },
  {
    slug: "provider" as const,
    title: "Service Provider / Partner",
    copy: "I provide advertising inventory or advertising services and need business verification.",
    icon: "add_business",
  },
];

export function SelectRoleForm() {
  const router = useRouter();
  const [role, setRole] = useState<(typeof cards)[number]["slug"]>("advertiser");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function continueOnboarding() {
    setBusy(true);
    setError("");
    const response = await fetch("/api/onboarding/role", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role }),
    });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to save your selection.");
      return;
    }
    router.push(payload.href);
    router.refresh();
  }

  return (
    <AuthShell>
      <div className="grid w-full max-w-[880px] overflow-hidden rounded-xl border border-surface/50 bg-surface/95 shadow-2xl backdrop-blur-md md:grid-cols-12">
        <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden p-8 text-surface md:col-span-5">
          <img src="/images/service_unipole_highway.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-sidebar-bg/90 via-sidebar-bg/80 to-sidebar-bg/60" />
          <div className="relative z-10 space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1 font-label text-caption text-on-surface">
              <span className="h-2 w-2 rounded-full bg-success" />
              Email Verified
            </span>
            <h1 className="font-display text-display-md text-balance text-surface">Welcome to Adpinz</h1>
            <p className="font-body text-body-sm text-balance text-sidebar-text">Tell us how you would like to use Adpinz.</p>
          </div>
        </div>
        <div className="space-y-5 bg-surface p-7 sm:p-8 md:col-span-7">
          <div className="space-y-2.5" role="radiogroup" aria-label="Select how you use Adpinz">
            {cards.map((card) => {
              const active = role === card.slug;
              return (
                <button
                  key={card.slug}
                  type="button"
                  onClick={() => setRole(card.slug)}
                  className={`flex w-full items-center gap-3.5 rounded-xl p-3.5 text-left transition-colors ${
                    active ? "border-2 border-adpinz-yellow bg-adpinz-yellow-soft/60" : "border border-border bg-surface hover:bg-surface-subtle"
                  }`}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-adpinz-yellow-soft text-on-adpinz-yellow">
                    <span className="material-symbols-outlined text-[20px]">{card.icon}</span>
                  </span>
                  <div className="flex-1">
                    <p className="font-title text-title-md text-on-surface">{card.title}</p>
                    <p className="mt-0.5 font-body text-caption text-on-surface-muted">{card.copy}</p>
                  </div>
                  <span className={`material-symbols-outlined text-[20px] ${active ? "text-on-adpinz-yellow" : "text-on-surface-muted"}`}>
                    {active ? "check_circle" : "radio_button_unchecked"}
                  </span>
                </button>
              );
            })}
          </div>
          {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}
          <button
            type="button"
            disabled={busy}
            onClick={continueOnboarding}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-adpinz-yellow font-button text-button-md text-on-adpinz-yellow"
          >
            Continue
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </AuthShell>
  );
}
