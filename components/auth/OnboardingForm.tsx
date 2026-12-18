"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/auth/AuthShell";

export function CustomerOnboardingForm({ email }: { email: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    const response = await fetch("/api/onboarding/customer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        companyName: form.get("companyName"),
        city: form.get("city"),
        terms: form.get("terms") === "on",
      }),
    });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to complete your profile.");
      return;
    }
    router.push(payload.href);
    router.refresh();
  }

  return (
    <AuthShell>
      <form onSubmit={onSubmit} className="w-full max-w-[520px] space-y-4 rounded-xl border border-surface/50 bg-surface/90 p-6 shadow-xl sm:p-8">
        <h1 className="font-display text-headline-lg">Start advertising on Adpinz</h1>
        <p className="font-body text-body-sm text-on-surface-muted">We only need a few details to open your customer workspace.</p>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">Full Name</span>
          <input name="name" required className="h-11 w-full rounded-lg border border-border px-3" />
        </label>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">Company Name (optional)</span>
          <input name="companyName" className="h-11 w-full rounded-lg border border-border px-3" />
        </label>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">Email</span>
          <input value={email} readOnly className="h-11 w-full rounded-lg border border-border bg-surface-subtle px-3" />
        </label>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">City</span>
          <input name="city" required className="h-11 w-full rounded-lg border border-border px-3" />
        </label>
        <label className="flex items-start gap-2 font-body text-body-sm">
          <input name="terms" type="checkbox" required className="mt-1" />
          I accept the Terms & Privacy Policy
        </label>
        {error ? <p className="text-danger">{error}</p> : null}
        <button disabled={busy} className="h-11 w-full rounded-lg bg-adpinz-yellow font-button text-on-adpinz-yellow">
          Continue to Adpinz
        </button>
      </form>
    </AuthShell>
  );
}

export function ProviderOnboardingForm({ email, categories }: { email: string; categories: string[] }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    const response = await fetch("/api/onboarding/provider", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contactName: form.get("contactName"),
        companyName: form.get("companyName"),
        primaryCategory: form.get("primaryCategory"),
        city: form.get("city"),
        terms: form.get("terms") === "on",
      }),
    });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to create the provider workspace.");
      return;
    }
    router.push(payload.href);
    router.refresh();
  }

  return (
    <AuthShell>
      <form onSubmit={onSubmit} className="w-full max-w-[520px] space-y-4 rounded-xl border border-surface/50 bg-surface/90 p-6 shadow-xl sm:p-8">
        <h1 className="font-display text-headline-lg">Set up your provider workspace</h1>
        <p className="font-body text-body-sm text-on-surface-muted">You can complete the rest of your business profile from the dashboard.</p>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">Contact Person Name</span>
          <input name="contactName" required className="h-11 w-full rounded-lg border border-border px-3" />
        </label>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">Company / Business Name</span>
          <input name="companyName" required className="h-11 w-full rounded-lg border border-border px-3" />
        </label>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">Email</span>
          <input value={email} readOnly className="h-11 w-full rounded-lg border border-border bg-surface-subtle px-3" />
        </label>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">Primary Advertising Category</span>
          <select name="primaryCategory" required className="h-11 w-full rounded-lg border border-border px-3">
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">City / Operating Location</span>
          <input name="city" required className="h-11 w-full rounded-lg border border-border px-3" />
        </label>
        <label className="flex items-start gap-2 font-body text-body-sm">
          <input name="terms" type="checkbox" required className="mt-1" />
          I accept the Terms & Privacy Policy
        </label>
        {error ? <p className="text-danger">{error}</p> : null}
        <button disabled={busy} className="h-11 w-full rounded-lg bg-adpinz-yellow font-button text-on-adpinz-yellow">
          Enter Provider Dashboard
        </button>
      </form>
    </AuthShell>
  );
}
