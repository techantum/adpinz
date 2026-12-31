"use client";

import { useState } from "react";
import { PartnerOnboardingShell } from "@/components/onboarding/PartnerOnboardingShell";
import { btnPrimary, cardClass } from "@/components/portal/buttons";

export function PartnerApprovalSuccess({ companyName, slug }: { companyName: string; slug: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function continueToDashboard() {
    setBusy(true);
    setError("");
    const response = await fetch("/api/onboarding/partner/welcome", { method: "POST" });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to open the Partner dashboard.");
      return;
    }
    window.location.href = payload.href || `/${slug}/dashboard`;
  }

  return (
    <PartnerOnboardingShell title="Partner approved">
      <section className={`${cardClass} mx-auto max-w-[720px] space-y-5 p-6`}>
        <p className="font-label text-label-sm text-on-surface-muted">Authorization complete</p>
        <h1 className="font-headline text-headline-lg">Welcome, {companyName}</h1>
        <p className="font-body text-body-md text-on-surface-muted">
          Adpinz has verified your business and approved your Partner account. You can now manage listings, availability, bookings, Agents, and your public Partner landing page.
        </p>
        {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}
        <button type="button" disabled={busy} onClick={() => void continueToDashboard()} className={btnPrimary}>
          {busy ? "Opening dashboard…" : "Go to Partner Dashboard"}
        </button>
      </section>
    </PartnerOnboardingShell>
  );
}
