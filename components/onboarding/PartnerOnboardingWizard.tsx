"use client";

import { useEffect, useMemo, useState } from "react";
import { PartnerOnboardingShell } from "@/components/onboarding/PartnerOnboardingShell";
import { btnPrimary, btnSecondary, cardClass, fieldClass } from "@/components/portal/buttons";

const STEPS = [
  { id: "contact", label: "Contact" },
  { id: "business", label: "Business" },
  { id: "address", label: "Address" },
  { id: "services", label: "Services" },
  { id: "documents", label: "Documents" },
  { id: "bank", label: "Bank" },
  { id: "review", label: "Review" },
] as const;

type StepId = (typeof STEPS)[number]["id"];

type Bundle = {
  provider: { applicationId: string | null; onboardingStatus: string; companyName: string };
  user: { email: string; emailVerified: boolean; phone: string | null; phoneVerified: boolean };
  data: FormState;
  evaluation: {
    percent: number;
    canSubmit: boolean;
    steps: Record<string, { status: string; missing: string[]; correctionReason?: string }>;
    checklist: { label: string; done: boolean; detail?: string }[];
    applicableRequirements: Array<{
      id: string;
      code: string;
      name: string;
      description: string;
      isMandatory: boolean;
      acceptedFormats: string[];
      maxFileSizeMb: number;
      expiryDateRequired: boolean;
      documentNumberRequired: boolean;
      acceptedAlternatives: string;
    }>;
    missingItems: { message: string }[];
  };
  documents: Array<{
    id: string;
    documentCode: string;
    fileName: string;
    status: string;
    documentNumber: string;
    expiryDate: string;
    correctionReason: string;
  }>;
  catalog: { categories: Array<{ id: string; name: string; subcategories: Array<{ id: string; name: string }> }> };
  masters: {
    states: string[];
    citiesByState: Record<string, string[]>;
    businessTypes: Array<{ label: string; value: string }>;
    gstStatuses: Array<{ label: string; value: string }>;
    bankAccountTypes: Array<{ label: string; value: string }>;
    businessNatures: Array<{ label: string; value: string }>;
    ownershipTypes: Array<{ label: string; value: string }>;
  };
  canEdit: boolean;
};

function statusLabel(status?: string) {
  if (status === "completed") return "Completed";
  if (status === "in_progress") return "In Progress";
  if (status === "requires_correction") return "Requires Correction";
  return "Pending";
}

type FormState = {
  currentStep?: string;
  contact?: { contactName?: string; designation?: string; alternatePhone?: string };
  business?: {
    registeredName?: string;
    brandName?: string;
    businessType?: string;
    description?: string;
    panNumber?: string;
    gstStatus?: string;
    gstNumber?: string;
    nonGstDeclaration?: boolean;
    registrationNumber?: string;
    website?: string;
    authorizedRepresentative?: string;
  };
  address?: {
    registeredAddress?: string;
    state?: string;
    city?: string;
    area?: string;
    pinCode?: string;
    operatingCities?: string[];
  };
  services?: {
    categoryIds?: string[];
    categoryNames?: string[];
    subcategoryIds?: string[];
    subcategoryNames?: string[];
    businessNature?: string;
    inventoryOwnership?: string;
  };
  bank?: {
    accountHolderName?: string;
    bankName?: string;
    accountNumber?: string;
    confirmAccountNumber?: string;
    ifscCode?: string;
    branchName?: string;
    accountType?: string;
  };
  agreements?: Record<string, boolean | string | undefined>;
};

export function PartnerOnboardingWizard() {
  const [bundle, setBundle] = useState<Bundle | null>(null);
  const [step, setStep] = useState<StepId>("contact");
  const [form, setForm] = useState<FormState>({});
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  async function load() {
    const response = await fetch("/api/onboarding/partner");
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || "Unable to load onboarding.");
    setBundle(payload);
    setForm(payload.data || {});
    setPhone(payload.user.phone || "");
    if (payload.data?.currentStep && STEPS.some((item) => item.id === payload.data.currentStep)) {
      setStep(payload.data.currentStep);
    }
  }

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/onboarding/partner")
      .then(async (response) => {
        const payload = await response.json();
        if (cancelled) return;
        if (!response.ok) throw new Error(payload.error || "Unable to load onboarding.");
        setBundle(payload);
        setForm(payload.data || {});
        setPhone(payload.user.phone || "");
        if (payload.data?.currentStep && STEPS.some((item) => item.id === payload.data.currentStep)) {
          setStep(payload.data.currentStep);
        }
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const cities = useMemo(() => {
    const state = form.address?.state || "";
    return bundle?.masters.citiesByState[state] || [];
  }, [bundle, form.address?.state]);

  function patch(section: keyof FormState, values: Record<string, unknown>) {
    setForm((current) => ({
      ...current,
      [section]: { ...((current[section] as Record<string, unknown> | undefined) || {}), ...values },
    }));
  }

  async function save(nextStep?: StepId) {
    setBusy(true);
    setError("");
    setNotice("");
    const response = await fetch("/api/onboarding/partner", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, currentStep: nextStep || step }),
    });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to save onboarding.");
      return false;
    }
    setBundle(payload);
    setForm(payload.data || {});
    setNotice("Progress saved.");
    if (nextStep) setStep(nextStep);
    return true;
  }

  async function sendOtp() {
    setError("");
    const response = await fetch("/api/mobile/otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, purpose: "MOBILE_VERIFY" }),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to send OTP.");
      return;
    }
    setOtpSent(true);
    setNotice(`OTP sent to ${payload.maskedPhone || "your mobile"}.`);
  }

  async function verifyOtp() {
    const response = await fetch("/api/mobile/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, otp, purpose: "MOBILE_VERIFY" }),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to verify OTP.");
      return;
    }
    setNotice("Mobile number verified.");
    await load();
  }

  async function uploadDocument(code: string, file: File, extras: { documentNumber?: string; expiryDate?: string }) {
    const body = new FormData();
    body.set("file", file);
    body.set("documentCode", code);
    if (extras.documentNumber) body.set("documentNumber", extras.documentNumber);
    if (extras.expiryDate) body.set("expiryDate", extras.expiryDate);
    const response = await fetch("/api/onboarding/partner/documents", { method: "POST", body });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to upload document.");
      return;
    }
    setNotice("Document uploaded. Verification happens during Adpinz review.");
    await load();
  }

  async function submit() {
    const saved = await save("review");
    if (!saved) return;
    setBusy(true);
    const response = await fetch("/api/onboarding/partner/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ agreements: form.agreements }),
    });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to submit application.");
      return;
    }
    window.location.href = "/onboarding/status";
  }

  const stepIndex = STEPS.findIndex((item) => item.id === step);

  return (
    <PartnerOnboardingShell title="Become an Authorized Adpinz Partner">
      <div className="mb-5 space-y-2">
        <p className="font-label text-label-sm text-on-surface-muted">Continue your Partner onboarding</p>
        <h1 className="font-headline text-headline-lg">Become an Authorized Adpinz Partner</h1>
        <p className="font-body text-body-sm text-on-surface-muted">
          Complete business verification before operational dashboard access is enabled. Email verification does not authorize Partner operations.
        </p>
      </div>

      {!bundle && !error ? <p className="font-body text-body-sm text-on-surface-muted">Loading onboarding…</p> : null}
      {error ? <p className="mb-4 font-body text-body-sm text-danger">{error}</p> : null}
      {notice ? <p className="mb-4 font-body text-body-sm text-success">{notice}</p> : null}

      {bundle ? (
        <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className={`${cardClass} h-fit space-y-4 p-4`}>
            <div>
              <p className="font-label text-label-sm text-on-surface-muted">Application</p>
              <p className="font-label text-label-md tabular-nums">{bundle.provider.applicationId || "Pending"}</p>
            </div>
            <div>
              <p className="font-label text-label-sm text-on-surface-muted">Completion</p>
              <p className="font-display text-headline-md tabular-nums">{bundle.evaluation.percent}%</p>
            </div>
            <nav className="space-y-1">
              {STEPS.map((item) => {
                const meta = bundle.evaluation.steps[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStep(item.id)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left ${
                      step === item.id ? "bg-adpinz-yellow text-on-adpinz-yellow" : "hover:bg-surface-subtle"
                    }`}
                  >
                    <span className="font-label text-label-md">{item.label}</span>
                    <span className="font-caption text-caption">{statusLabel(meta?.status)}</span>
                  </button>
                );
              })}
            </nav>
            <ul className="space-y-1">
              {bundle.evaluation.checklist.map((item) => (
                <li key={item.label} className="flex items-start gap-2 font-body text-body-sm">
                  <span className="material-symbols-outlined text-[16px]">{item.done ? "check_circle" : "radio_button_unchecked"}</span>
                  <span>
                    {item.label}
                    {item.detail ? <span className="block text-on-surface-muted tabular-nums">{item.detail}</span> : null}
                  </span>
                </li>
              ))}
            </ul>
          </aside>

          <section className={`${cardClass} space-y-5 p-5`}>
            {bundle.evaluation.steps[step]?.correctionReason ? (
              <p className="rounded-md bg-warning-bg px-3 py-2 font-body text-body-sm text-on-warning-bg">
                Correction required: {bundle.evaluation.steps[step]?.correctionReason}
              </p>
            ) : null}

            {step === "contact" ? (
              <div className="grid gap-4 md:grid-cols-2">
                <h2 className="md:col-span-2 font-title text-title-md">Contact and mobile verification</h2>
                <label className="space-y-1"><span className="font-label text-label-sm">Contact Person Name</span><input className={fieldClass} value={form.contact?.contactName || ""} onChange={(e) => patch("contact", { contactName: e.target.value })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Designation</span><input className={fieldClass} value={form.contact?.designation || ""} onChange={(e) => patch("contact", { designation: e.target.value })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Email</span><input className={`${fieldClass} bg-surface-subtle`} value={bundle.user.email} readOnly /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Alternate Contact</span><input className={fieldClass} value={form.contact?.alternatePhone || ""} onChange={(e) => patch("contact", { alternatePhone: e.target.value })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Mobile Number</span><input className={fieldClass} value={phone} onChange={(e) => setPhone(e.target.value)} disabled={bundle.user.phoneVerified} /></label>
                <div className="flex items-end gap-2">
                  {bundle.user.phoneVerified ? (
                    <p className="font-label text-label-md text-success">Mobile verified</p>
                  ) : (
                    <button type="button" className={btnSecondary} onClick={() => void sendOtp()}>Send OTP</button>
                  )}
                </div>
                {otpSent && !bundle.user.phoneVerified ? (
                  <>
                    <label className="space-y-1"><span className="font-label text-label-sm">OTP</span><input className={fieldClass} value={otp} onChange={(e) => setOtp(e.target.value)} /></label>
                    <div className="flex items-end"><button type="button" className={btnPrimary} onClick={() => void verifyOtp()}>Verify Mobile</button></div>
                  </>
                ) : null}
              </div>
            ) : null}

            {step === "business" ? (
              <div className="grid gap-4 md:grid-cols-2">
                <h2 className="md:col-span-2 font-title text-title-md">Business information</h2>
                <label className="space-y-1"><span className="font-label text-label-sm">Registered Business Name</span><input className={fieldClass} value={form.business?.registeredName || ""} onChange={(e) => patch("business", { registeredName: e.target.value })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Brand / Trading Name</span><input className={fieldClass} value={form.business?.brandName || ""} onChange={(e) => patch("business", { brandName: e.target.value })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Business Type</span>
                  <select className={fieldClass} value={form.business?.businessType || ""} onChange={(e) => patch("business", { businessType: e.target.value })}>
                    <option value="">Select</option>
                    {bundle.masters.businessTypes.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                  </select>
                </label>
                <label className="space-y-1"><span className="font-label text-label-sm">Authorized Representative</span><input className={fieldClass} value={form.business?.authorizedRepresentative || ""} onChange={(e) => patch("business", { authorizedRepresentative: e.target.value })} /></label>
                <label className="space-y-1 md:col-span-2"><span className="font-label text-label-sm">Business Description</span><textarea className={`${fieldClass} h-24 py-2`} value={form.business?.description || ""} onChange={(e) => patch("business", { description: e.target.value })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">PAN</span><input className={fieldClass} value={form.business?.panNumber || ""} onChange={(e) => patch("business", { panNumber: e.target.value.toUpperCase() })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">GST Status</span>
                  <select className={fieldClass} value={form.business?.gstStatus || ""} onChange={(e) => patch("business", { gstStatus: e.target.value })}>
                    <option value="">Select</option>
                    {bundle.masters.gstStatuses.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                  </select>
                </label>
                {form.business?.gstStatus === "REGISTERED" || form.business?.gstStatus === "COMPOSITION" ? (
                  <label className="space-y-1"><span className="font-label text-label-sm">GSTIN</span><input className={fieldClass} value={form.business?.gstNumber || ""} onChange={(e) => patch("business", { gstNumber: e.target.value.toUpperCase() })} /></label>
                ) : (
                  <label className="flex items-center gap-2 md:col-span-2 font-body text-body-sm"><input type="checkbox" checked={Boolean(form.business?.nonGstDeclaration)} onChange={(e) => patch("business", { nonGstDeclaration: e.target.checked })} /> I confirm this business is not required to register for GST.</label>
                )}
                <label className="space-y-1"><span className="font-label text-label-sm">Registration Number</span><input className={fieldClass} value={form.business?.registrationNumber || ""} onChange={(e) => patch("business", { registrationNumber: e.target.value })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Website</span><input className={fieldClass} value={form.business?.website || ""} onChange={(e) => patch("business", { website: e.target.value })} /></label>
              </div>
            ) : null}

            {step === "address" ? (
              <div className="grid gap-4 md:grid-cols-2">
                <h2 className="md:col-span-2 font-title text-title-md">Address and service locations</h2>
                <label className="space-y-1 md:col-span-2"><span className="font-label text-label-sm">Registered Address</span><input className={fieldClass} value={form.address?.registeredAddress || ""} onChange={(e) => patch("address", { registeredAddress: e.target.value })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">State</span>
                  <select className={fieldClass} value={form.address?.state || ""} onChange={(e) => patch("address", { state: e.target.value, city: "" })}>
                    <option value="">Select</option>
                    {bundle.masters.states.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label className="space-y-1"><span className="font-label text-label-sm">City</span>
                  <select className={fieldClass} value={form.address?.city || ""} onChange={(e) => patch("address", { city: e.target.value })}>
                    <option value="">Select</option>
                    {cities.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label className="space-y-1"><span className="font-label text-label-sm">Area / Locality</span><input className={fieldClass} value={form.address?.area || ""} onChange={(e) => patch("address", { area: e.target.value })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">PIN Code</span><input className={fieldClass} value={form.address?.pinCode || ""} onChange={(e) => patch("address", { pinCode: e.target.value })} /></label>
                <div className="md:col-span-2 space-y-2">
                  <p className="font-label text-label-sm">Operating Cities</p>
                  <div className="flex flex-wrap gap-2">
                    {(bundle.masters.citiesByState[form.address?.state || ""] || bundle.masters.states.flatMap((state) => bundle.masters.citiesByState[state] || [])).map((city) => {
                      const selected = (form.address?.operatingCities || []).includes(city);
                      return (
                        <button key={city} type="button" className={`rounded-full border px-3 py-1 font-label text-label-sm ${selected ? "border-adpinz-yellow bg-adpinz-yellow-soft" : "border-border"}`} onClick={() => {
                          const current = new Set(form.address?.operatingCities || []);
                          if (current.has(city)) current.delete(city); else current.add(city);
                          patch("address", { operatingCities: [...current] });
                        }}>{city}</button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : null}

            {step === "services" ? (
              <div className="space-y-4">
                <h2 className="font-title text-title-md">Advertising services</h2>
                {bundle.catalog.categories.map((category) => (
                  <div key={category.id} className="space-y-2">
                    <p className="font-label text-label-md">{category.name}</p>
                    <div className="flex flex-wrap gap-2">
                      {category.subcategories.map((sub) => {
                        const selected = (form.services?.subcategoryIds || []).includes(sub.id);
                        return (
                          <button key={sub.id} type="button" className={`rounded-full border px-3 py-1 font-label text-label-sm ${selected ? "border-adpinz-yellow bg-adpinz-yellow-soft" : "border-border"}`} onClick={() => {
                            const ids = new Set(form.services?.subcategoryIds || []);
                            const names = new Set(form.services?.subcategoryNames || []);
                            const catIds = new Set(form.services?.categoryIds || []);
                            const catNames = new Set(form.services?.categoryNames || []);
                            if (ids.has(sub.id)) { ids.delete(sub.id); names.delete(sub.name); }
                            else { ids.add(sub.id); names.add(sub.name); catIds.add(category.id); catNames.add(category.name); }
                            patch("services", { subcategoryIds: [...ids], subcategoryNames: [...names], categoryIds: [...catIds], categoryNames: [...catNames] });
                          }}>{sub.name}</button>
                        );
                      })}
                    </div>
                  </div>
                ))}
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="space-y-1"><span className="font-label text-label-sm">Nature of Advertising Business</span>
                    <select className={fieldClass} value={form.services?.businessNature || ""} onChange={(e) => patch("services", { businessNature: e.target.value })}>
                      <option value="">Select</option>
                      {bundle.masters.businessNatures.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                    </select>
                  </label>
                  <label className="space-y-1"><span className="font-label text-label-sm">Inventory Ownership</span>
                    <select className={fieldClass} value={form.services?.inventoryOwnership || ""} onChange={(e) => patch("services", { inventoryOwnership: e.target.value })}>
                      <option value="">Select</option>
                      {bundle.masters.ownershipTypes.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                    </select>
                  </label>
                </div>
              </div>
            ) : null}

            {step === "documents" ? (
              <div className="space-y-4">
                <h2 className="font-title text-title-md">Business documents</h2>
                <p className="font-body text-body-sm text-on-surface-muted">Uploading a document marks it as submitted. Adpinz verification happens during review.</p>
                {bundle.evaluation.applicableRequirements.map((req) => {
                  const doc = bundle.documents.find((item) => item.documentCode === req.code);
                  return (
                    <article key={req.code} className="rounded-md border border-border p-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-label text-label-md">{req.name}{req.isMandatory ? " *" : ""}</p>
                        <span className="font-label text-label-sm text-on-surface-muted">{doc?.status || "NOT_UPLOADED"}</span>
                      </div>
                      <p className="font-body text-body-sm text-on-surface-muted">{req.description}</p>
                      {req.acceptedAlternatives ? <p className="font-caption text-caption text-on-surface-muted">Accepted alternatives: {req.acceptedAlternatives}</p> : null}
                      {doc?.correctionReason ? <p className="font-body text-body-sm text-danger">{doc.correctionReason}</p> : null}
                      {doc ? <a className="font-label text-label-sm text-info" href={`/api/onboarding/partner/documents/${doc.id}`} target="_blank" rel="noreferrer">{doc.fileName}</a> : null}
                      <div className="grid gap-2 md:grid-cols-3">
                        {req.documentNumberRequired ? <input className={fieldClass} placeholder="Document number" defaultValue={doc?.documentNumber || ""} id={`num-${req.code}`} /> : null}
                        {req.expiryDateRequired ? <input className={fieldClass} type="date" defaultValue={doc?.expiryDate?.slice(0, 10) || ""} id={`exp-${req.code}`} /> : null}
                        <input className={fieldClass} type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const number = (document.getElementById(`num-${req.code}`) as HTMLInputElement | null)?.value;
                          const expiry = (document.getElementById(`exp-${req.code}`) as HTMLInputElement | null)?.value;
                          void uploadDocument(req.code, file, { documentNumber: number, expiryDate: expiry });
                        }} />
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : null}

            {step === "bank" ? (
              <div className="grid gap-4 md:grid-cols-2">
                <h2 className="md:col-span-2 font-title text-title-md">Bank and commercial information</h2>
                <label className="space-y-1"><span className="font-label text-label-sm">Account Holder Name</span><input className={fieldClass} value={form.bank?.accountHolderName || ""} onChange={(e) => patch("bank", { accountHolderName: e.target.value })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Bank Name</span><input className={fieldClass} value={form.bank?.bankName || ""} onChange={(e) => patch("bank", { bankName: e.target.value })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Account Number</span><input className={fieldClass} value={form.bank?.accountNumber || ""} onChange={(e) => patch("bank", { accountNumber: e.target.value })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Confirm Account Number</span><input className={fieldClass} value={form.bank?.confirmAccountNumber || ""} onChange={(e) => patch("bank", { confirmAccountNumber: e.target.value })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">IFSC</span><input className={fieldClass} value={form.bank?.ifscCode || ""} onChange={(e) => patch("bank", { ifscCode: e.target.value.toUpperCase() })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Branch Name</span><input className={fieldClass} value={form.bank?.branchName || ""} onChange={(e) => patch("bank", { branchName: e.target.value })} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Account Type</span>
                  <select className={fieldClass} value={form.bank?.accountType || ""} onChange={(e) => patch("bank", { accountType: e.target.value })}>
                    <option value="">Select</option>
                    {bundle.masters.bankAccountTypes.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                  </select>
                </label>
              </div>
            ) : null}

            {step === "review" ? (
              <div className="space-y-4">
                <h2 className="font-title text-title-md">Review and submit</h2>
                <p className="font-body text-body-sm text-on-surface-muted">Submit for review only after every mandatory checklist item is complete.</p>
                {[
                  ["accurateInfo", "I confirm the submitted business information is accurate."],
                  ["validDocuments", "I confirm the uploaded documents are genuine and valid."],
                  ["advertisingRights", "I confirm we have the rights to offer the selected advertising services."],
                  ["partnerTerms", "I accept the Adpinz Partner Terms and Conditions."],
                  ["privacyPolicy", "I accept the Adpinz Privacy Policy."],
                  ["commercialTerms", "I accept the applicable commercial terms."],
                ].map(([key, label]) => (
                  <label key={key} className="flex items-start gap-2 font-body text-body-sm">
                    <input type="checkbox" checked={Boolean(form.agreements?.[key])} onChange={(e) => patch("agreements", { [key]: e.target.checked })} />
                    {label}
                  </label>
                ))}
                {!bundle.evaluation.canSubmit ? (
                  <ul className="list-disc space-y-1 pl-5 font-body text-body-sm text-danger">
                    {bundle.evaluation.missingItems.slice(0, 8).map((item) => <li key={item.message}>{item.message}</li>)}
                  </ul>
                ) : null}
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
              <button type="button" className={btnSecondary} disabled={stepIndex === 0 || busy} onClick={() => setStep(STEPS[stepIndex - 1].id)}>Back</button>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={btnSecondary} disabled={busy || !bundle.canEdit} onClick={() => void save()}>Save as Draft</button>
                {step !== "review" ? (
                  <button type="button" className={btnPrimary} disabled={busy || !bundle.canEdit} onClick={() => void save(STEPS[stepIndex + 1].id)}>Save and Continue</button>
                ) : (
                  <button type="button" className={btnPrimary} disabled={busy || !bundle.canEdit || !bundle.evaluation.canSubmit} onClick={() => void submit()}>Submit for Review</button>
                )}
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </PartnerOnboardingShell>
  );
}
