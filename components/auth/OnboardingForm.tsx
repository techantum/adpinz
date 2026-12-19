"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/auth/AuthShell";

type CategoryOption = { value: string; group: string };
type CategoryInput = string | CategoryOption | { value?: string; name?: string; label?: string; group?: string };

function readCategoryOptions(options: CategoryInput[] | undefined): CategoryOption[] {
  if (!Array.isArray(options)) return [];
  const seen = new Set<string>();
  const normalized: CategoryOption[] = [];
  for (const option of options) {
    const value = typeof option === "string"
      ? option.trim()
      : String(option?.value || option?.name || option?.label || "").trim();
    if (!value || seen.has(value)) continue;
    seen.add(value);
    const group = typeof option === "string" ? "" : String(option?.group || "").trim();
    normalized.push({ value, group });
  }
  return normalized;
}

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
    if (String(payload.href || "").startsWith("http")) {
      window.location.href = payload.href;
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
          <input name="name" required className="h-11 w-full rounded-lg border border-border bg-surface px-3 font-body text-body-md text-on-surface" />
        </label>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">Company Name (optional)</span>
          <input name="companyName" className="h-11 w-full rounded-lg border border-border bg-surface px-3 font-body text-body-md text-on-surface" />
        </label>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">Email</span>
          <input value={email} readOnly className="h-11 w-full rounded-lg border border-border bg-surface-subtle px-3 font-body text-body-md text-on-surface-muted" />
        </label>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">City</span>
          <input name="city" required className="h-11 w-full rounded-lg border border-border bg-surface px-3 font-body text-body-md text-on-surface" />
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

function CategoryMultiSelect({ options }: { options: CategoryInput[] }) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const categories = readCategoryOptions(options);
  const groups = [...new Set(categories.map((option) => option.group).filter(Boolean))];
  const summary = selected.length ? selected.join(", ") : "Select categories";

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function toggle(value: string) {
    if (!value) return;
    setSelected((current) => (current.includes(value) ? current.filter((item) => item !== value) : [...current, value]));
  }

  function renderOption(option: CategoryOption) {
    const checked = selected.includes(option.value);
    return (
      <button
        key={option.value}
        type="button"
        role="option"
        aria-selected={checked}
        className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-left font-body text-body-sm hover:bg-surface-subtle"
        style={{ color: "#171717" }}
        onClick={() => toggle(option.value)}
      >
        <span
          aria-hidden="true"
          className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${checked ? "border-adpinz-yellow bg-adpinz-yellow" : "border-border bg-surface"}`}
        >
          {checked ? <span className="text-[11px] leading-none text-on-adpinz-yellow">✓</span> : null}
        </span>
        <span>{option.value}</span>
      </button>
    );
  }

  return (
    <div ref={rootRef} className="relative">
      {selected.map((value) => (
        <input key={value} type="hidden" name="primaryCategory" value={value} />
      ))}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        className="flex h-11 w-full items-center justify-between gap-2 rounded-lg border border-border bg-surface px-3 text-left font-body text-body-md text-on-surface"
        onClick={() => setOpen((current) => !current)}
      >
        <span className={`min-w-0 truncate ${selected.length ? "text-on-surface" : "text-on-surface-muted"}`}>{summary}</span>
        <span className="material-symbols-outlined shrink-0 text-[20px] text-on-surface-muted" aria-hidden="true">
          expand_more
        </span>
      </button>
      {open ? (
        <div
          id={listId}
          role="listbox"
          aria-multiselectable="true"
          aria-label="Primary Advertising Category"
          className="absolute z-30 mt-1 max-h-64 w-full overflow-auto rounded-lg border border-border bg-surface py-1 shadow-lg"
        >
          {groups.length
            ? groups.map((group) => (
                <div key={group}>
                  <p className="bg-surface-subtle px-3 py-1.5 font-label text-label-sm text-on-surface-muted">{group}</p>
                  {categories.filter((option) => option.group === group).map(renderOption)}
                </div>
              ))
            : categories.map(renderOption)}
        </div>
      ) : null}
    </div>
  );
}

export function ProviderOnboardingForm({ email, categories }: { email: string; categories: CategoryInput[] }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const primaryCategory = form.getAll("primaryCategory").map(String).filter(Boolean);
    if (!primaryCategory.length) {
      setError("Select at least one advertising category.");
      return;
    }
    setBusy(true);
    const response = await fetch("/api/onboarding/provider", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contactName: form.get("contactName"),
        companyName: form.get("companyName"),
        primaryCategory,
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
    if (String(payload.href || "").startsWith("http")) {
      window.location.href = payload.href;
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
          <input name="contactName" required className="h-11 w-full rounded-lg border border-border bg-surface px-3 font-body text-body-md text-on-surface" />
        </label>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">Company / Business Name</span>
          <input name="companyName" required className="h-11 w-full rounded-lg border border-border bg-surface px-3 font-body text-body-md text-on-surface" />
        </label>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">Email</span>
          <input value={email} readOnly className="h-11 w-full rounded-lg border border-border bg-surface-subtle px-3 font-body text-body-md text-on-surface-muted" />
        </label>
        <div className="block space-y-1.5">
          <span className="font-label text-label-md">Primary Advertising Category</span>
          <CategoryMultiSelect options={categories} />
        </div>
        <label className="block space-y-1.5">
          <span className="font-label text-label-md">City / Operating Location</span>
          <input name="city" required className="h-11 w-full rounded-lg border border-border bg-surface px-3 font-body text-body-md text-on-surface" />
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
