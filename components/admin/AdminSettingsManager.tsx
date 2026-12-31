"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AdminChrome } from "@/components/portal/AdminChrome";
import { SecondaryNav } from "@/components/portal/SecondaryNav";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { btnPrimary, btnSecondary, cardClass, fieldClass } from "@/components/portal/buttons";
import type { GovernanceConfig, InvoiceSetupConfig } from "@/lib/invoice-settings";

type TabId = "invoice" | "commissions" | "governance";

const EMPTY_INVOICE: InvoiceSetupConfig = {
  logoPath: "",
  companyName: "Adpinz Technologies Pvt. Ltd.",
  invoiceTitle: "TAX INVOICE",
  invoicePrefix: "INV",
  gstin: "",
  panNumber: "",
  address: "",
  email: "",
  phone: "",
  website: "",
  bankDetails: "",
  termsText: "",
  footerText: "",
  signatoryLabel: "Authorized Signatory",
};

const EMPTY_GOVERNANCE: GovernanceConfig = {
  mandatoryMobileCheckout: true,
  holdEscrowUntilProof: true,
  manualListingModeration: true,
  outdoorCommission: 12,
  indoorCommission: 10,
  digitalCommission: 14,
};

export function AdminSettingsManager() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as TabId) || "invoice";
  const [tab, setTab] = useState<TabId>(
    ["invoice", "commissions", "governance"].includes(initialTab) ? initialTab : "invoice"
  );

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [toast, setToast] = useState("");
  const [error, setError] = useState("");

  const [invoiceSetup, setInvoiceSetup] = useState<InvoiceSetupConfig>(EMPTY_INVOICE);
  const [gstRate, setGstRate] = useState(18);
  const [defaultCommission, setDefaultCommission] = useState(10);
  const [governance, setGovernance] = useState<GovernanceConfig>(EMPTY_GOVERNANCE);

  useEffect(() => {
    void fetch("/api/admin/settings")
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Unable to load settings.");
        setInvoiceSetup(data.invoiceSetup || EMPTY_INVOICE);
        setGstRate(Number(data.gstRate ?? 18));
        setDefaultCommission(Number(data.defaultCommission ?? 10));
        setGovernance(data.governance || EMPTY_GOVERNANCE);
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function flashToast(message: string) {
    setToast(message);
    setTimeout(() => setToast(""), 3500);
  }

  async function onUploadLogo(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/jpg"].includes(file.type)) {
      setError("Please upload a PNG or JPG logo image for PDF invoice embedding.");
      return;
    }
    setUploadingLogo(true);
    setError("");
    try {
      const form = new FormData();
      form.append("file", file);
      const response = await fetch("/api/upload", { method: "POST", body: form });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Unable to upload logo.");
      setInvoiceSetup((prev) => ({ ...prev, logoPath: payload.path }));
      flashToast("Logo uploaded. Save Invoice Setup to apply it to all PDFs.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Logo upload failed.");
    } finally {
      setUploadingLogo(false);
      event.target.value = "";
    }
  }

  async function saveInvoice(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: "invoice", invoiceSetup }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Unable to save invoice setup.");
      setInvoiceSetup(payload.invoiceSetup);
      flashToast("Invoice setup saved. All downloaded PDF invoices now use these details.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save invoice setup.");
    } finally {
      setSaving(false);
    }
  }

  async function saveCommissions(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: "commissions",
          gstRate,
          defaultCommission,
          outdoorCommission: governance.outdoorCommission,
          indoorCommission: governance.indoorCommission,
          digitalCommission: governance.digitalCommission,
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Unable to save commission rules.");
      setGstRate(payload.gstRate);
      setDefaultCommission(payload.defaultCommission);
      setGovernance(payload.governance);
      flashToast("Commission & tax rules saved.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save commission rules.");
    } finally {
      setSaving(false);
    }
  }

  async function saveGovernance(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: "governance",
          mandatoryMobileCheckout: governance.mandatoryMobileCheckout,
          holdEscrowUntilProof: governance.holdEscrowUntilProof,
          manualListingModeration: governance.manualListingModeration,
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Unable to update governance policy.");
      setGovernance(payload.governance);
      flashToast("Governance & escrow policy updated.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update governance policy.");
    } finally {
      setSaving(false);
    }
  }

  const navItems = [
    { id: "invoice", label: "Invoice Setup" },
    { id: "commissions", label: "Commission & Tax" },
    { id: "governance", label: "Governance & Escrow" },
  ];

  return (
    <ScreenPage>
      <AdminChrome
        title="Settings & Invoice Setup"
        secondaryNav={
          <SecondaryNav
            items={navItems}
            active={tab}
            onChange={(id) => setTab(id as TabId)}
            actions={
              tab === "invoice" ? (
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="/api/admin/settings/invoice-preview"
                    target="_blank"
                    rel="noreferrer"
                    className={btnSecondary}
                  >
                    Preview Sample PDF
                  </a>
                  <a
                    href="/api/admin/settings/invoice-preview?download=1"
                    className={btnPrimary}
                  >
                    Download Sample PDF
                  </a>
                </div>
              ) : undefined
            }
          />
        }
      >
        {error ? (
          <div className="rounded-lg border border-danger/40 bg-danger/5 px-4 py-3 text-danger font-body text-body-sm">
            {error}
          </div>
        ) : null}

        {toast ? (
          <div className="rounded-lg border border-adpinz-yellow bg-adpinz-yellow-soft px-4 py-3 text-on-surface font-label text-label-md">
            {toast}
          </div>
        ) : null}

        {loading ? (
          <div className={`${cardClass} p-8 text-on-surface-muted`}>Loading settings…</div>
        ) : null}

        {!loading && tab === "invoice" ? (
          <div className="grid xl:grid-cols-12 gap-6 items-start">
            <form onSubmit={saveInvoice} className="xl:col-span-7 space-y-5">
              <section className={`${cardClass} p-6 space-y-4`}>
                <div>
                  <h2 className="font-headline text-headline-md">Invoice Logo &amp; Company Identity</h2>
                  <p className="font-body text-body-sm text-on-surface-muted mt-0.5">
                    Configure the static branding, GST, address, contact, and footer printed on every PDF invoice. Only Client, Partner, and Order line items remain dynamic.
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-surface-subtle p-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-36 h-14 rounded-md bg-sidebar-bg border border-sidebar-border flex items-center justify-center overflow-hidden px-2 shrink-0">
                      {invoiceSetup.logoPath ? (
                        <img
                          src={invoiceSetup.logoPath}
                          alt="Invoice logo preview"
                          className="max-h-11 max-w-full object-contain"
                        />
                      ) : (
                        <span className="font-headline text-title-md text-adpinz-yellow truncate">
                          {invoiceSetup.companyName.slice(0, 14) || "adpinz"}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-label text-label-md">Invoice Header Logo (PNG or JPG)</p>
                      <p className="font-body text-caption text-on-surface-muted">
                        Embedded directly into the dark header of every generated PDF invoice.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className={`${btnPrimary} cursor-pointer`}>
                      {uploadingLogo ? "Uploading…" : "Upload Logo"}
                      <input
                        type="file"
                        accept="image/png,image/jpeg"
                        onChange={onUploadLogo}
                        disabled={uploadingLogo}
                        className="sr-only"
                      />
                    </label>
                    {invoiceSetup.logoPath ? (
                      <button
                        type="button"
                        onClick={() => setInvoiceSetup((prev) => ({ ...prev, logoPath: "" }))}
                        className={btnSecondary}
                      >
                        Remove
                      </button>
                    ) : null}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-label text-label-sm">Logo Path / URL (optional)</span>
                    <input
                      value={invoiceSetup.logoPath}
                      onChange={(e) => setInvoiceSetup((p) => ({ ...p, logoPath: e.target.value }))}
                      placeholder="/uploads/invoice-logo.png"
                      className={fieldClass}
                    />
                  </label>
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-label text-label-sm">Company / Legal Name *</span>
                    <input
                      required
                      value={invoiceSetup.companyName}
                      onChange={(e) => setInvoiceSetup((p) => ({ ...p, companyName: e.target.value }))}
                      placeholder="Adpinz Technologies Pvt. Ltd."
                      className={fieldClass}
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-label text-label-sm">Invoice Heading *</span>
                    <input
                      required
                      value={invoiceSetup.invoiceTitle}
                      onChange={(e) => setInvoiceSetup((p) => ({ ...p, invoiceTitle: e.target.value }))}
                      placeholder="TAX INVOICE"
                      className={fieldClass}
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-label text-label-sm">Invoice Number Prefix *</span>
                    <input
                      required
                      value={invoiceSetup.invoicePrefix}
                      onChange={(e) => setInvoiceSetup((p) => ({ ...p, invoicePrefix: e.target.value }))}
                      placeholder="INV"
                      className={fieldClass}
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-label text-label-sm">Company GSTIN</span>
                    <input
                      value={invoiceSetup.gstin}
                      onChange={(e) => setInvoiceSetup((p) => ({ ...p, gstin: e.target.value.toUpperCase() }))}
                      placeholder="36AABCA9042K1Z5"
                      className={fieldClass}
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-label text-label-sm">PAN / CIN (optional)</span>
                    <input
                      value={invoiceSetup.panNumber}
                      onChange={(e) => setInvoiceSetup((p) => ({ ...p, panNumber: e.target.value.toUpperCase() }))}
                      placeholder="AABCA9042K"
                      className={fieldClass}
                    />
                  </label>
                </div>
              </section>

              <section className={`${cardClass} p-6 space-y-4`}>
                <h2 className="font-headline text-headline-md">Address &amp; Contact Information</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-label text-label-sm">Registered Office Address</span>
                    <textarea
                      rows={2}
                      value={invoiceSetup.address}
                      onChange={(e) => setInvoiceSetup((p) => ({ ...p, address: e.target.value }))}
                      placeholder="Plot 42, Jubilee Hills, Hyderabad, Telangana 500033, India"
                      className="w-full rounded border border-border bg-surface px-3 py-2 font-body text-body-sm"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-label text-label-sm">Support / Billing Email</span>
                    <input
                      type="email"
                      value={invoiceSetup.email}
                      onChange={(e) => setInvoiceSetup((p) => ({ ...p, email: e.target.value }))}
                      placeholder="billing@adpinz.com"
                      className={fieldClass}
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-label text-label-sm">Contact Phone</span>
                    <input
                      value={invoiceSetup.phone}
                      onChange={(e) => setInvoiceSetup((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+91 40 2345 6789"
                      className={fieldClass}
                    />
                  </label>
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-label text-label-sm">Website URL</span>
                    <input
                      value={invoiceSetup.website}
                      onChange={(e) => setInvoiceSetup((p) => ({ ...p, website: e.target.value }))}
                      placeholder="https://adpinz.com"
                      className={fieldClass}
                    />
                  </label>
                </div>
              </section>

              <section className={`${cardClass} p-6 space-y-4`}>
                <h2 className="font-headline text-headline-md">Bank Details, Terms &amp; Footer</h2>
                <div className="space-y-4">
                  <label className="block space-y-1">
                    <span className="font-label text-label-sm">Bank / NEFT / UPI Payment Details (optional)</span>
                    <textarea
                      rows={3}
                      value={invoiceSetup.bankDetails}
                      onChange={(e) => setInvoiceSetup((p) => ({ ...p, bankDetails: e.target.value }))}
                      placeholder={"Account Name: Adpinz Technologies Pvt. Ltd.\nBank: HDFC Bank | A/C: 50200012345678\nIFSC: HDFC0000123 | UPI: billing@adpinz"}
                      className="w-full rounded border border-border bg-surface px-3 py-2 font-body text-body-sm"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-label text-label-sm">Terms &amp; Conditions</span>
                    <textarea
                      rows={3}
                      value={invoiceSetup.termsText}
                      onChange={(e) => setInvoiceSetup((p) => ({ ...p, termsText: e.target.value }))}
                      placeholder="Payment is due upon receipt unless otherwise agreed on PO/NEFT terms..."
                      className="w-full rounded border border-border bg-surface px-3 py-2 font-body text-body-sm"
                    />
                  </label>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <label className="space-y-1">
                      <span className="font-label text-label-sm">Signatory Label</span>
                      <input
                        value={invoiceSetup.signatoryLabel}
                        onChange={(e) => setInvoiceSetup((p) => ({ ...p, signatoryLabel: e.target.value }))}
                        placeholder="Authorized Signatory"
                        className={fieldClass}
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="font-label text-label-sm">Footer Disclaimer / Note</span>
                      <input
                        value={invoiceSetup.footerText}
                        onChange={(e) => setInvoiceSetup((p) => ({ ...p, footerText: e.target.value }))}
                        placeholder="Computer-generated GST tax invoice."
                        className={fieldClass}
                      />
                    </label>
                  </div>
                </div>

                <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-end gap-3">
                  <button type="submit" disabled={saving} className={btnPrimary}>
                    {saving ? "Saving…" : "Save Invoice Setup"}
                  </button>
                </div>
              </section>
            </form>

            {/* Live Visual Preview */}
            <aside className="xl:col-span-5 xl:sticky xl:top-24 space-y-3">
              <div className={`${cardClass} overflow-hidden`}>
                <div className="px-4 py-3 border-b border-border bg-surface-subtle flex items-center justify-between">
                  <span className="font-label text-label-md">Live Invoice Layout Preview</span>
                  <span className="font-body text-caption text-on-surface-muted">Static setup + dynamic order</span>
                </div>

                <div className="p-4 bg-canvas-bg">
                  <div className="rounded-lg overflow-hidden border border-border bg-surface shadow-sm text-xs">
                    {/* Header */}
                    <div className="bg-sidebar-bg text-white p-4 border-b-2 border-adpinz-yellow flex justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        {invoiceSetup.logoPath ? (
                          <img
                            src={invoiceSetup.logoPath}
                            alt="Logo"
                            className="h-7 max-w-[120px] object-contain"
                          />
                        ) : null}
                        <p className="font-headline text-sm text-adpinz-yellow truncate">
                          {invoiceSetup.companyName || "Company Name"}
                        </p>
                        <p className="text-[11px] text-white/75 whitespace-pre-line leading-snug">
                          {invoiceSetup.address || "Registered Office Address"}
                        </p>
                        {(invoiceSetup.gstin || invoiceSetup.panNumber) ? (
                          <p className="text-[11px] text-white font-semibold">
                            {[
                              invoiceSetup.gstin ? `GSTIN: ${invoiceSetup.gstin}` : "",
                              invoiceSetup.panNumber ? `PAN: ${invoiceSetup.panNumber}` : "",
                            ]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        ) : null}
                        <p className="text-[10px] text-white/70 truncate">
                          {[invoiceSetup.email, invoiceSetup.phone, invoiceSetup.website].filter(Boolean).join(" · ")}
                        </p>
                      </div>
                      <div className="text-right shrink-0 space-y-0.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-adpinz-yellow">
                          {invoiceSetup.invoiceTitle || "TAX INVOICE"}
                        </p>
                        <p className="font-bold text-sm">
                          {invoiceSetup.invoicePrefix || "INV"}-{new Date().getFullYear()}-1001
                        </p>
                        <p className="text-[10px] text-white/70">Order #DYNAMIC</p>
                      </div>
                    </div>

                    {/* Dynamic placeholder sections */}
                    <div className="p-4 space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded border border-dashed border-border bg-surface-subtle p-2.5">
                          <p className="text-[9px] uppercase font-bold text-on-surface-muted">Dynamic · Service Provider</p>
                          <p className="font-semibold text-[11px] mt-0.5">Partner Company Name</p>
                          <p className="text-[10px] text-on-surface-muted">Partner Code · Partner GSTIN</p>
                        </div>
                        <div className="rounded border border-dashed border-border bg-surface-subtle p-2.5">
                          <p className="text-[9px] uppercase font-bold text-on-surface-muted">Dynamic · Client / Advertiser</p>
                          <p className="font-semibold text-[11px] mt-0.5">Client &amp; Brand Name</p>
                          <p className="text-[10px] text-on-surface-muted">Email · Phone · Agent</p>
                        </div>
                      </div>

                      <div className="rounded border border-dashed border-border p-2.5">
                        <div className="flex justify-between text-[10px] font-bold text-on-surface-muted border-b border-border pb-1">
                          <span>Dynamic · Order / Media Listing</span>
                          <span>Subtotal</span>
                        </div>
                        <div className="flex justify-between text-[11px] pt-1.5">
                          <span>Campaign &amp; Listing · Dates · Specs</span>
                          <span className="font-semibold">INR 1,00,000</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 items-start">
                        <div className="rounded border border-border bg-surface-subtle p-2 min-h-[56px]">
                          <p className="text-[9px] uppercase font-bold text-on-surface-muted">Bank &amp; Payment Details</p>
                          <p className="text-[10px] text-on-surface-muted whitespace-pre-line mt-0.5">
                            {invoiceSetup.bankDetails || "Optional bank / NEFT / UPI instructions"}
                          </p>
                        </div>
                        <div className="rounded border border-border overflow-hidden text-[10px]">
                          <div className="flex justify-between px-2 py-1 border-b border-border">
                            <span>GST ({gstRate}%)</span>
                            <span>INR {Math.round(100000 * (gstRate / 100)).toLocaleString("en-IN")}</span>
                          </div>
                          <div className="flex justify-between px-2 py-1.5 bg-sidebar-bg text-white font-bold">
                            <span>Grand Total</span>
                            <span className="text-adpinz-yellow">
                              INR {Math.round(100000 * (1 + gstRate / 100)).toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>
                      </div>

                      {invoiceSetup.termsText ? (
                        <div className="pt-1">
                          <p className="text-[9px] uppercase font-bold text-on-surface-muted">Terms &amp; Conditions</p>
                          <p className="text-[10px] text-on-surface-muted line-clamp-3">{invoiceSetup.termsText}</p>
                        </div>
                      ) : null}

                      <div className="pt-2 border-t border-border flex items-end justify-between gap-2 text-[10px] text-on-surface-muted">
                        <span className="truncate">{invoiceSetup.footerText || "Footer text"}</span>
                        <span className="font-semibold text-on-surface shrink-0">
                          {invoiceSetup.signatoryLabel || "Authorized Signatory"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        ) : null}

        {!loading && tab === "commissions" ? (
          <form onSubmit={saveCommissions} className={`${cardClass} p-6 max-w-2xl space-y-5`}>
            <div>
              <h2 className="font-headline text-headline-md">Marketplace Commission &amp; Tax Rates</h2>
              <p className="font-body text-body-sm text-on-surface-muted mt-1">
                Default GST and platform commission rates applied across bookings, partner ledgers, and tax invoices.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="space-y-1">
                <span className="font-label text-label-sm">Default GST Rate (%)</span>
                <input
                  type="number"
                  min={0}
                  max={28}
                  step="0.5"
                  value={gstRate}
                  onChange={(e) => setGstRate(Number(e.target.value))}
                  className={fieldClass}
                />
              </label>
              <label className="space-y-1">
                <span className="font-label text-label-sm">Default Platform Commission (%)</span>
                <input
                  type="number"
                  min={0}
                  max={50}
                  step="0.5"
                  value={defaultCommission}
                  onChange={(e) => setDefaultCommission(Number(e.target.value))}
                  className={fieldClass}
                />
              </label>
              <label className="space-y-1">
                <span className="font-label text-label-sm">Outdoor Hoardings &amp; DOOH (%)</span>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={governance.outdoorCommission}
                  onChange={(e) => setGovernance((g) => ({ ...g, outdoorCommission: Number(e.target.value) }))}
                  className={fieldClass}
                />
              </label>
              <label className="space-y-1">
                <span className="font-label text-label-sm">Indoor (Malls, Airports, Cinema) (%)</span>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={governance.indoorCommission}
                  onChange={(e) => setGovernance((g) => ({ ...g, indoorCommission: Number(e.target.value) }))}
                  className={fieldClass}
                />
              </label>
              <label className="space-y-1">
                <span className="font-label text-label-sm">Digital, OTT &amp; Influencer (%)</span>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={governance.digitalCommission}
                  onChange={(e) => setGovernance((g) => ({ ...g, digitalCommission: Number(e.target.value) }))}
                  className={fieldClass}
                />
              </label>
            </div>
            <div className="pt-4 border-t border-border-subtle flex justify-end">
              <button type="submit" disabled={saving} className={btnPrimary}>
                {saving ? "Saving…" : "Save Commission & Tax Rules"}
              </button>
            </div>
          </form>
        ) : null}

        {!loading && tab === "governance" ? (
          <form onSubmit={saveGovernance} className={`${cardClass} p-6 max-w-2xl space-y-5`}>
            <div>
              <h2 className="font-headline text-headline-md">Governance &amp; Escrow Controls</h2>
              <p className="font-body text-body-sm text-on-surface-muted mt-1">
                Platform-wide safety, KYC, listing moderation, and checkout enforcement policies.
              </p>
            </div>
            <div className="divide-y divide-border-subtle">
              <label className="py-3.5 flex items-start justify-between gap-4 cursor-pointer">
                <div>
                  <p className="font-label text-label-md">Mandatory Mobile Verification at Checkout</p>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Require advertisers to verify mobile number before placing bookings.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={governance.mandatoryMobileCheckout}
                  onChange={(e) => setGovernance((g) => ({ ...g, mandatoryMobileCheckout: e.target.checked }))}
                  className="mt-1 w-4 h-4 rounded border-border"
                />
              </label>
              <label className="py-3.5 flex items-start justify-between gap-4 cursor-pointer">
                <div>
                  <p className="font-label text-label-md">Hold Escrow Until Geo-Tagged Proof Upload</p>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Prevent automatic provider payout until installation photo proof is verified.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={governance.holdEscrowUntilProof}
                  onChange={(e) => setGovernance((g) => ({ ...g, holdEscrowUntilProof: e.target.checked }))}
                  className="mt-1 w-4 h-4 rounded border-border"
                />
              </label>
              <label className="py-3.5 flex items-start justify-between gap-4 cursor-pointer">
                <div>
                  <p className="font-label text-label-md">Manual Moderation for New Media Listings</p>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Route all newly submitted channel partner listings through Super Admin review before publishing.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={governance.manualListingModeration}
                  onChange={(e) => setGovernance((g) => ({ ...g, manualListingModeration: e.target.checked }))}
                  className="mt-1 w-4 h-4 rounded border-border"
                />
              </label>
            </div>
            <div className="pt-4 border-t border-border-subtle flex justify-end">
              <button type="submit" disabled={saving} className={btnPrimary}>
                {saving ? "Saving…" : "Update Governance Policy"}
              </button>
            </div>
          </form>
        ) : null}
      </AdminChrome>
    </ScreenPage>
  );
}
