"use client";

import { FormEvent, useState } from "react";
import { AuthShell } from "@/components/auth/AuthShell";

export default function AgentOnboardingPage() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    const response = await fetch("/api/onboarding/agent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        phone: form.get("phone"),
        company: form.get("company"),
        city: form.get("city"),
        address: form.get("address"),
      }),
    });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to save Agent profile.");
      return;
    }
    window.location.href = payload.href || "/invite";
  }

  return (
    <AuthShell>
      <form onSubmit={onSubmit} className="w-full max-w-[460px] space-y-4 rounded-xl border border-surface/50 bg-surface/85 p-6 shadow-xl">
        <h1 className="font-display text-headline-lg">Complete Agent profile</h1>
        <input name="name" required placeholder="Full name" className="h-11 w-full rounded border border-border px-3" />
        <input name="phone" placeholder="Mobile" className="h-11 w-full rounded border border-border px-3" />
        <input name="company" placeholder="Company" className="h-11 w-full rounded border border-border px-3" />
        <input name="city" placeholder="City" className="h-11 w-full rounded border border-border px-3" />
        <input name="address" placeholder="Address" className="h-11 w-full rounded border border-border px-3" />
        {error ? <p className="text-danger">{error}</p> : null}
        <button disabled={busy} className="h-11 w-full rounded bg-adpinz-yellow font-button text-on-adpinz-yellow">
          {busy ? "Saving..." : "Continue"}
        </button>
      </form>
    </AuthShell>
  );
}
