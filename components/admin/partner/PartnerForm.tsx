"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { PartnerBanner } from "@/components/admin/partner/PartnerBanner";
import { AdminChrome } from "@/components/portal/AdminChrome";
import { btnPrimary, btnSecondary, cardClass, fieldClass } from "@/components/portal/buttons";
import { partnerPortalUrls } from "@/lib/partner-urls";

type PartnerFormState = {
  partnerCode: string;
  companyName: string;
  partnerType: string;
  contactName: string;
  phone: string;
  email: string;
  gstNumber: string;
  panNumber: string;
  address: string;
  state: string;
  city: string;
  pinCode: string;
  services: string[];
  loginEnabled: boolean;
  manageOrdersViewOnly: boolean;
  sendLoginDetails: boolean;
};

const EMPTY: PartnerFormState = {
  partnerCode: "",
  companyName: "",
  partnerType: "Agency",
  contactName: "",
  phone: "",
  email: "",
  gstNumber: "",
  panNumber: "",
  address: "",
  state: "",
  city: "",
  pinCode: "",
  services: [],
  loginEnabled: true,
  manageOrdersViewOnly: false,
  sendLoginDetails: true,
};

export function PartnerForm({ partnerId }: { partnerId?: string }) {
  const [form, setForm] = useState<PartnerFormState>(EMPTY);
  const [id, setId] = useState(partnerId || "");
  const [slug, setSlug] = useState("");
  const [host, setHost] = useState("localhost:3001");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [states, setStates] = useState<string[]>([]);
  const [citiesByState, setCitiesByState] = useState<Record<string, string[]>>({});
  const [partnerTypes, setPartnerTypes] = useState<string[]>([]);
  const [partnerServices, setPartnerServices] = useState<string[]>([]);

  const urls = useMemo(() => partnerPortalUrls(slug || "partner", host), [slug, host]);
  const cities = citiesByState[form.state] || [];
  const editing = Boolean(partnerId || id);

  function patch<K extends keyof PartnerFormState>(key: K, value: PartnerFormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function loadDetail(partnerKey: string) {
    const response = await fetch(`/api/admin/partners/${partnerKey}`);
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to load Partner.");
      return;
    }
    setSlug(payload.partner.slug);
    setForm({
      partnerCode: payload.partner.partnerCode,
      companyName: payload.partner.companyName,
      partnerType: payload.partner.partnerType || "Agency",
      contactName: payload.partner.contactName,
      phone: payload.partner.phone,
      email: payload.partner.email,
      gstNumber: payload.partner.gstNumber,
      panNumber: payload.partner.panNumber || "",
      address: payload.partner.address,
      state: payload.partner.state,
      city: payload.partner.city,
      pinCode: payload.partner.pinCode || "",
      services: payload.partner.services || [],
      loginEnabled: payload.partner.loginEnabled,
      manageOrdersViewOnly: payload.partner.manageOrdersViewOnly,
      sendLoginDetails: true,
    });
  }

  useEffect(() => {
    setHost(window.location.host);
    void fetch("/api/admin/partners?pageSize=1")
      .then((response) => response.json())
      .then((payload) => {
        if (!partnerId && payload.nextPartnerCode) patch("partnerCode", payload.nextPartnerCode);
        if (payload.filters?.states) setStates(payload.filters.states);
        if (payload.filters?.citiesByState) setCitiesByState(payload.filters.citiesByState);
        if (payload.filters?.partnerTypes) {
          setPartnerTypes(payload.filters.partnerTypes);
          if (!partnerId && payload.filters.partnerTypes.length) {
            setForm((cur) => (cur.partnerType ? cur : { ...cur, partnerType: payload.filters.partnerTypes[0] }));
          }
        }
        if (payload.filters?.services) setPartnerServices(payload.filters.services);
      })
      .catch(() => undefined);
    if (partnerId) {
      void loadDetail(partnerId);
    }
  }, [partnerId]);

  async function save(draft: boolean) {
    setBusy(true);
    setError("");
    const body = { ...form, draft, host, slug };
    const response = await fetch(id ? `/api/admin/partners/${id}` : "/api/admin/partners", {
      method: id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to save this Partner.");
      return null;
    }
    const nextId = payload.partner?.id || payload.id || id;
    setId(nextId);
    if (payload.partner?.slug) setSlug(payload.partner.slug);
    return nextId;
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const nextId = await save(false);
    if (nextId) window.location.href = `/admin/providers/${nextId}`;
  }

  return (
    <ScreenPage>
      <AdminChrome title={editing ? "Edit Partner" : "Add New Partner"}>
        <p className="font-body text-body-sm text-on-surface-muted">
          <a href="/admin/providers" className="text-info">Partners</a> › {editing ? "Edit Partner" : "Add New Partner"}
        </p>
        <PartnerBanner
          title={editing ? "Edit Partner" : "Add New Partner"}
          subtitle={editing ? "Update partner details, login access and account settings." : "Create a partner and set up login access."}
        />

        <form onSubmit={onSubmit} className="grid xl:grid-cols-[minmax(0,1fr)_320px] gap-4">
          <div className="space-y-4">
            <section className={`${cardClass} p-5 space-y-4`}>
              <h3 className="font-label text-label-lg inline-flex items-center gap-2"><span className="material-symbols-outlined text-adpinz-yellow">person</span>Partner Information</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <label className="space-y-1"><span className="font-label text-label-sm">Partner Code *</span><input value={form.partnerCode} onChange={(event) => patch("partnerCode", event.target.value.toUpperCase())} className={fieldClass} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Partner Name *</span><input required value={form.companyName} onChange={(event) => patch("companyName", event.target.value)} className={fieldClass} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Partner Type *</span>
                  <select value={form.partnerType} onChange={(event) => patch("partnerType", event.target.value)} className={fieldClass}>
                    {partnerTypes.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label className="space-y-1"><span className="font-label text-label-sm">Contact Person *</span><input required value={form.contactName} onChange={(event) => patch("contactName", event.target.value)} className={fieldClass} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Mobile Number *</span><input required value={form.phone} onChange={(event) => patch("phone", event.target.value)} className={fieldClass} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Email Address *</span><input required type="email" value={form.email} onChange={(event) => patch("email", event.target.value)} className={fieldClass} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">Company Name</span><input value={form.companyName} onChange={(event) => patch("companyName", event.target.value)} className={fieldClass} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">GSTIN</span><input value={form.gstNumber} onChange={(event) => patch("gstNumber", event.target.value)} className={fieldClass} /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">PAN</span><input value={form.panNumber} onChange={(event) => patch("panNumber", event.target.value)} className={fieldClass} /></label>
              </div>
            </section>

            <section className={`${cardClass} p-5 space-y-4`}>
              <h3 className="font-label text-label-lg inline-flex items-center gap-2"><span className="material-symbols-outlined text-adpinz-yellow">location_on</span>Address & Location</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <label className="md:col-span-1 space-y-1"><span className="font-label text-label-sm">Address *</span><textarea required value={form.address} onChange={(event) => patch("address", event.target.value)} className="min-h-[88px] w-full rounded border border-border bg-surface px-3 py-2 font-body text-body-sm" /></label>
                <label className="space-y-1"><span className="font-label text-label-sm">State *</span>
                  <select required value={form.state} onChange={(event) => { patch("state", event.target.value); patch("city", ""); }} className={fieldClass}>
                    <option value="">Select State</option>
                    {states.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label className="space-y-1"><span className="font-label text-label-sm">City *</span>
                  <select required value={form.city} onChange={(event) => patch("city", event.target.value)} className={fieldClass}>
                    <option value="">Select City</option>
                    {cities.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label className="space-y-1"><span className="font-label text-label-sm">PIN Code *</span><input required value={form.pinCode} onChange={(event) => patch("pinCode", event.target.value)} className={fieldClass} /></label>
              </div>
            </section>

            <section className={`${cardClass} p-5 space-y-4`}>
              <h3 className="font-label text-label-lg inline-flex items-center gap-2"><span className="material-symbols-outlined text-adpinz-yellow">layers</span>Services & Categories</h3>
              <p className="font-label text-label-sm">Services Offered *</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {partnerServices.map((item) => (
                  <label key={item} className="inline-flex items-center gap-2 font-body text-body-sm">
                    <input
                      type="checkbox"
                      checked={form.services.includes(item)}
                      onChange={(event) => patch("services", event.target.checked ? [...form.services, item] : form.services.filter((value) => value !== item))}
                    />
                    {item}
                  </label>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-4">
            <section className={`${cardClass} p-5 space-y-3`}>
              <div className="flex items-center justify-between">
                <h3 className="font-label text-label-lg">Partner Login Access</h3>
                <label className="inline-flex items-center gap-2 font-label text-label-sm">
                  <input type="checkbox" checked={form.loginEnabled} onChange={(event) => patch("loginEnabled", event.target.checked)} />
                  Create Login Access
                </label>
              </div>
              <p className="font-body text-body-sm text-on-surface-muted">Partners sign in with Email OTP. A separate Partner password is not created.</p>
              <label className="space-y-1 block"><span className="font-label text-label-sm">Login Email *</span><input value={form.email} readOnly className={`${fieldClass} bg-surface-subtle`} /></label>
              <label className="inline-flex items-center gap-2 font-body text-body-sm">
                <input type="checkbox" checked={form.sendLoginDetails} onChange={(event) => patch("sendLoginDetails", event.target.checked)} />
                Send login details to partner via email
              </label>
            </section>
            <section className={`${cardClass} p-5 space-y-3`}>
              <h3 className="font-label text-label-lg">Partner Portal Link</h3>
              <p className="font-label text-label-sm">Partner Landing Page</p>
              <div className="flex gap-2">
                <input readOnly value={urls.publicPortal} className={`${fieldClass} flex-1 bg-surface-subtle`} />
                <button type="button" onClick={() => navigator.clipboard.writeText(urls.publicPortal)} className={btnSecondary}>Copy</button>
              </div>
              <p className="font-label text-label-sm">Partner Login URL</p>
              <div className="flex gap-2">
                <input readOnly value={urls.publicLogin} className={`${fieldClass} flex-1 bg-surface-subtle`} />
                <button type="button" onClick={() => navigator.clipboard.writeText(urls.publicLogin)} className={btnSecondary}>Copy</button>
              </div>
              <p className="font-label text-label-sm">Partner Dashboard</p>
              <div className="flex gap-2">
                <input readOnly value={urls.publicDashboard} className={`${fieldClass} flex-1 bg-surface-subtle`} />
                <button type="button" onClick={() => navigator.clipboard.writeText(urls.publicDashboard)} className={btnSecondary}>Copy</button>
              </div>
              <p className="font-body text-body-sm text-on-surface-muted">Share this link with your partner for portal access. Local: {urls.login}</p>
            </section>
            <section className={`${cardClass} p-5 space-y-3`}>
              <h3 className="font-label text-label-lg">Additional Settings</h3>
              <label className="flex items-center gap-2"><input type="checkbox" checked={form.loginEnabled} onChange={(event) => patch("loginEnabled", event.target.checked)} /> Enable Partner Account</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={form.manageOrdersViewOnly} onChange={(event) => patch("manageOrdersViewOnly", event.target.checked)} /> Allow Partner to Manage Orders (View Only)</label>
            </section>
          </aside>

          {error ? <p className="xl:col-span-2 text-danger">{error}</p> : null}
          <div className={`xl:col-span-2 ${cardClass} px-5 py-4 flex justify-end gap-3`}>
            <a href={editing && id ? `/admin/providers/${id}` : "/admin/providers"} className={btnSecondary}>Cancel</a>
            <button type="button" disabled={busy} onClick={() => save(true)} className={btnSecondary}>Save as Draft</button>
            <button disabled={busy} className={btnPrimary}>{busy ? "Saving…" : editing ? "Save Partner" : "Create Partner"}</button>
          </div>
        </form>
      </AdminChrome>
    </ScreenPage>
  );
}
