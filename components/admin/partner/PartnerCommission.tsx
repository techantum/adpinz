"use client";

import { FormEvent, useEffect, useState } from "react";
import { AdminChrome } from "@/components/portal/AdminChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { PartnerBanner } from "@/components/admin/partner/PartnerBanner";
import { statusChip } from "@/components/portal/AdminChrome";
import { btnPrimary, btnSecondary, btnTable, btnTableDanger, cardClass, fieldClass, tableHeadClass } from "@/components/portal/buttons";

type Rule = {
  id: string;
  serial: number;
  location: string;
  locationScope: string;
  state: string;
  city: string;
  mediumType: string;
  mediaType: string;
  commissionRate: number;
  applicablePartners: string;
  partnerScope: string;
  partnerIds: string[];
  isActive: boolean;
  commissionType: string;
  validFrom: string;
  validTo: string;
};

const EMPTY_FORM = {
  id: "",
  locationScope: "SPECIFIC",
  state: "Telangana",
  city: "Hyderabad",
  mediumType: "Outdoor",
  mediaType: "Hoarding",
  commissionType: "PERCENTAGE",
  commissionRate: "10.00",
  partnerScope: "ALL",
  partnerIds: [] as string[],
  validFrom: "",
  validTo: "",
  isActive: true,
};

export function PartnerCommissionPanel({ partnerId, partnerName }: { partnerId?: string; partnerName?: string }) {
  const [location, setLocation] = useState("All Locations");
  const [mediumType, setMediumType] = useState("All Medium Types");
  const [mediaType, setMediaType] = useState("All Media Types");
  const [partnerFilter, setPartnerFilter] = useState(partnerId || "All Partners");
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<Rule[]>([]);
  const [total, setTotal] = useState(0);
  const [partners, setPartners] = useState<{ id: string; companyName: string }[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [allCities, setAllCities] = useState<string[]>([]);
  const [citiesByState, setCitiesByState] = useState<Record<string, string[]>>({});
  const [mediumTypes, setMediumTypes] = useState<string[]>([]);
  const [mediaTypes, setMediaTypes] = useState<string[]>([]);
  const [mediaTypesByMedium, setMediaTypesByMedium] = useState<Record<string, string[]>>({});
  const [commissionTypes, setCommissionTypes] = useState<{ label: string; value: string }[]>([{ label: "Percentage (%)", value: "PERCENTAGE" }]);
  const [form, setForm] = useState({ ...EMPTY_FORM, partnerScope: partnerId ? "SELECTED" : "ALL", partnerIds: partnerId ? [partnerId] : [] });
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  async function load(nextPage = page) {
    const params = new URLSearchParams({
      location,
      mediumType,
      mediaType,
      partnerId: partnerId || partnerFilter,
      page: String(nextPage),
      pageSize: "10",
    });
    if (partnerId) params.set("assigned", "1");
    const response = await fetch(`/api/admin/commissions?${params}`);
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to load commission rules.");
      return;
    }
    setError("");
    setRows(payload.commissions || []);
    setTotal(payload.total || 0);
    setPartners(payload.partners || []);
    if (payload.options) {
      const toNames = (list: unknown): string[] =>
        Array.from(
          new Set(
            (Array.isArray(list) ? list : [])
              .map((entry) => (typeof entry === "string" ? entry : (entry as { name?: string; label?: string; value?: string })?.name || (entry as { value?: string })?.value || ""))
              .filter(Boolean)
          )
        );
      setStates(toNames(payload.options.states));
      setAllCities(toNames(payload.options.cities));
      setCitiesByState(payload.options.citiesByState || {});
      setMediumTypes(toNames(payload.options.mediumTypes));
      setMediaTypes(toNames(payload.options.mediaTypes));
      setMediaTypesByMedium(payload.options.mediaTypesByMedium || {});
      if (payload.options.commissionTypes?.length) setCommissionTypes(payload.options.commissionTypes);
    }
    setPage(payload.page || nextPage);
  }

  useEffect(() => {
    void load(1);
  }, [partnerId]);

  function edit(rule: Rule) {
    setForm({
      id: rule.id,
      locationScope: rule.locationScope,
      state: rule.state,
      city: rule.city,
      mediumType: rule.mediumType,
      mediaType: rule.mediaType,
      commissionType: rule.commissionType,
      commissionRate: rule.commissionRate.toFixed(2),
      partnerScope: rule.partnerScope,
      partnerIds: rule.partnerIds,
      validFrom: rule.validFrom ? rule.validFrom.slice(0, 10) : "",
      validTo: rule.validTo ? rule.validTo.slice(0, 10) : "",
      isActive: rule.isActive,
    });
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    const body = {
      ...form,
      commissionRate: Number(form.commissionRate),
      partnerScope: partnerId ? "SELECTED" : form.partnerScope,
      partnerIds: partnerId ? [partnerId] : form.partnerIds,
    };
    const response = await fetch(form.id ? `/api/admin/commissions/${form.id}` : "/api/admin/commissions", {
      method: form.id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to save commission.");
      return;
    }
    setForm({ ...EMPTY_FORM, partnerScope: partnerId ? "SELECTED" : "ALL", partnerIds: partnerId ? [partnerId] : [] });
    await load(page);
  }

  async function toggle(rule: Rule) {
    await fetch(`/api/admin/commissions/${rule.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !rule.isActive }),
    });
    await load(page);
  }

  async function remove(id: string) {
    await fetch(`/api/admin/commissions/${id}`, { method: "DELETE" });
    await load(page);
  }

  async function removeSelected() {
    await Promise.all(selected.map((id) => fetch(`/api/admin/commissions/${id}`, { method: "DELETE" })));
    setSelected([]);
    await load(page);
  }

  const pages = Math.max(1, Math.ceil(total / 10));
  const cities = citiesByState[form.state] || allCities;
  const formMediaTypes = (mediaTypesByMedium[form.mediumType]?.length ? mediaTypesByMedium[form.mediumType] : mediaTypes);

  return (
    <div className="grid xl:grid-cols-[minmax(0,1fr)_340px] gap-4">
      <section className={`${cardClass} p-4 space-y-4`}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-label text-label-lg">Commission Settings</h3>
            <p className="font-body text-body-sm text-on-surface-muted">{partnerId ? `Commission rules assigned to ${partnerName || "this Partner"}.` : "Define commission rates for partners based on location, medium type and media type."}</p>
          </div>
          <button type="button" onClick={() => setForm({ ...EMPTY_FORM, partnerScope: partnerId ? "SELECTED" : "ALL", partnerIds: partnerId ? [partnerId] : [] })} className={btnPrimary}>+ Add Commission</button>
        </div>
        <div className="grid md:grid-cols-5 gap-2">
          <select value={location} onChange={(event) => setLocation(event.target.value)} className={fieldClass}>
            <option>All Locations</option>
            {allCities.map((item) => <option key={item}>{item}</option>)}
          </select>
          <select value={mediumType} onChange={(event) => setMediumType(event.target.value)} className={fieldClass}>
            <option>All Medium Types</option>
            {mediumTypes.map((item) => <option key={item}>{item}</option>)}
          </select>
          <select value={mediaType} onChange={(event) => setMediaType(event.target.value)} className={fieldClass}>
            <option>All Media Types</option>
            {mediaTypes.map((item) => <option key={item}>{item}</option>)}
          </select>
          {partnerId ? null : (
            <select value={partnerFilter} onChange={(event) => setPartnerFilter(event.target.value)} className={fieldClass}>
              <option value="All Partners">All Partners</option>
              {partners.map((item) => <option key={item.id} value={item.id}>{item.companyName}</option>)}
            </select>
          )}
          <div className="flex gap-2">
            <button type="button" onClick={() => load(1)} className={btnPrimary}>Search</button>
            <button type="button" onClick={() => { setLocation("All Locations"); setMediumType("All Medium Types"); setMediaType("All Media Types"); setPartnerFilter(partnerId || "All Partners"); }} className={btnSecondary}>Reset</button>
          </div>
        </div>
        {error ? <p className="text-danger">{error}</p> : null}
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[760px]">
            <thead>
              <tr className="bg-surface-subtle">
                <th className="py-3 px-3"><input type="checkbox" checked={selected.length === rows.length && rows.length > 0} onChange={(event) => setSelected(event.target.checked ? rows.map((row) => row.id) : [])} /></th>
                {["S.No.", "Location", "Medium Type", "Media Type", "Commission", "Applicable Partners", "Status", "Actions"].map((heading) => (
                  <th key={heading} className={tableHeadClass}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {!rows.length ? (
                <tr><td colSpan={9} className="px-4 py-8 text-on-surface-muted">{partnerId ? `No commission rules yet for ${partnerName || "this Partner"}.` : "No commission rules found."}</td></tr>
              ) : null}
              {rows.map((row) => (
                <tr key={row.id} className="border-t border-border">
                  <td className="px-3 py-3"><input type="checkbox" checked={selected.includes(row.id)} onChange={(event) => setSelected(event.target.checked ? [...selected, row.id] : selected.filter((id) => id !== row.id))} /></td>
                  <td className="px-3 py-3">{row.serial}</td>
                  <td className="px-3 py-3">{row.location}</td>
                  <td className="px-3 py-3">{row.mediumType}</td>
                  <td className="px-3 py-3">{row.mediaType}</td>
                  <td className="px-3 py-3">{row.commissionRate.toFixed(2)} %</td>
                  <td className="px-3 py-3">{partnerId ? partnerName || "This Partner" : row.applicablePartners}</td>
                  <td className="px-3 py-3">
                    <button type="button" onClick={() => toggle(row)} className="inline-flex items-center gap-2">
                      <span className={statusChip(row.isActive ? "Active" : "Inactive")}>{row.isActive ? "Active" : "Inactive"}</span>
                      <span className={`w-10 h-6 rounded-full relative ${row.isActive ? "bg-success" : "bg-border"}`}>
                        <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white ${row.isActive ? "right-0.5" : "left-0.5"}`} />
                      </span>
                    </button>
                  </td>
                  <td className="px-3 py-3">
                    <div className="inline-flex items-center gap-2">
                      <button type="button" onClick={() => edit(row)} className={btnTable}>Edit</button>
                      <button type="button" onClick={() => remove(row.id)} className={btnTableDanger}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <label className="inline-flex items-center gap-2"><input type="checkbox" checked={selected.length === rows.length && rows.length > 0} onChange={(event) => setSelected(event.target.checked ? rows.map((row) => row.id) : [])} /> Select All</label>
            <button type="button" onClick={removeSelected} className={btnTable}>Delete Selected</button>
          </div>
          <p className="font-body text-body-sm text-on-surface-muted">Showing {total === 0 ? 0 : (page - 1) * 10 + 1} – {Math.min(page * 10, total)} of {total}</p>
          <div className="flex gap-1">
            {Array.from({ length: pages }, (_, index) => index + 1).map((item) => (
              <button key={item} type="button" onClick={() => load(item)} className={`w-8 h-8 rounded ${item === page ? "bg-adpinz-yellow" : "border border-border"}`}>{item}</button>
            ))}
          </div>
        </div>
      </section>

      <form onSubmit={save} className={`${cardClass} p-4 space-y-3 h-fit`}>
        <h3 className="font-label text-label-lg">Add / Edit Commission</h3>
        <div>
          <p className="font-label text-label-sm mb-2">Location *</p>
          <label className="mr-4"><input type="radio" checked={form.locationScope === "ALL"} onChange={() => setForm({ ...form, locationScope: "ALL" })} /> All Locations</label>
          <label><input type="radio" checked={form.locationScope === "SPECIFIC"} onChange={() => setForm({ ...form, locationScope: "SPECIFIC" })} /> Specific Location</label>
        </div>
        {form.locationScope === "SPECIFIC" ? (
          <div className="grid grid-cols-2 gap-2">
            <select value={form.state} onChange={(event) => setForm({ ...form, state: event.target.value, city: "" })} className={fieldClass}>
              {states.map((item) => <option key={item}>{item}</option>)}
            </select>
            <select value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} className={fieldClass}>
              <option value="">City</option>
              {cities.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
        ) : null}
        <label className="block space-y-1"><span className="font-label text-label-sm">Medium Type *</span>
          <select value={form.mediumType} onChange={(event) => {
            const nextMedium = event.target.value;
            const matching = mediaTypesByMedium[nextMedium];
            setForm({ ...form, mediumType: nextMedium, mediaType: matching?.length && !matching.includes(form.mediaType) ? matching[0] : form.mediaType });
          }} className={fieldClass}>
            {mediumTypes.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className="block space-y-1"><span className="font-label text-label-sm">Media Type *</span>
          <select value={form.mediaType} onChange={(event) => setForm({ ...form, mediaType: event.target.value })} className={fieldClass}>
            {formMediaTypes.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="space-y-1"><span className="font-label text-label-sm">Commission Type *</span>
            <select value={form.commissionType} onChange={(event) => setForm({ ...form, commissionType: event.target.value })} className={fieldClass}>
              {commissionTypes.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
          </label>
          <label className="space-y-1"><span className="font-label text-label-sm">Commission Rate *</span>
            <input value={form.commissionRate} onChange={(event) => setForm({ ...form, commissionRate: event.target.value })} className={fieldClass} />
          </label>
        </div>
        {partnerId ? (
          <p className="font-body text-body-sm text-on-surface-muted">This rule applies to the current Partner.</p>
        ) : (
          <>
            <div>
              <p className="font-label text-label-sm mb-2">Applicable Partners *</p>
              <label className="mr-4"><input type="radio" checked={form.partnerScope === "ALL"} onChange={() => setForm({ ...form, partnerScope: "ALL", partnerIds: [] })} /> All Partners</label>
              <label><input type="radio" checked={form.partnerScope === "SELECTED"} onChange={() => setForm({ ...form, partnerScope: "SELECTED" })} /> Select Partners</label>
            </div>
            {form.partnerScope === "SELECTED" ? (
              <select multiple value={form.partnerIds} onChange={(event) => setForm({ ...form, partnerIds: Array.from(event.target.selectedOptions).map((option) => option.value) })} className="min-h-[88px] w-full rounded border border-border px-2">
                {partners.map((item) => <option key={item.id} value={item.id}>{item.companyName}</option>)}
              </select>
            ) : null}
          </>
        )}
        <div className="grid grid-cols-2 gap-2">
          <label className="space-y-1"><span className="font-label text-label-sm">From Date</span><input type="date" value={form.validFrom} onChange={(event) => setForm({ ...form, validFrom: event.target.value })} className={fieldClass} /></label>
          <label className="space-y-1"><span className="font-label text-label-sm">To Date</span><input type="date" value={form.validTo} onChange={(event) => setForm({ ...form, validTo: event.target.value })} className={fieldClass} /></label>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={() => setForm({ ...EMPTY_FORM, partnerScope: partnerId ? "SELECTED" : "ALL", partnerIds: partnerId ? [partnerId] : [] })} className={btnSecondary}>Cancel</button>
          <button className={btnPrimary}>Save Commission</button>
        </div>
      </form>
    </div>
  );
}

export function PartnerCommissionPage() {
  return (
    <ScreenPage>
      <AdminChrome title="Commission">
        <PartnerBanner title="Commission" subtitle="Manage commission rules across all Partners." />
        <PartnerCommissionPanel />
      </AdminChrome>
    </ScreenPage>
  );
}
