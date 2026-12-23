"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminChrome, statusChip } from "@/components/portal/AdminChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { PartnerBanner, PartnerListTabs } from "@/components/admin/partner/PartnerBanner";
import { btnPrimary, btnSecondary, btnTable, btnTableDanger, cardClass, fieldClass, tableHeadClass } from "@/components/portal/buttons";
import { INDIAN_STATES, PARTNER_SERVICES, STATE_CITIES } from "@/lib/partner-catalog";

type PartnerRow = {
  id: string;
  serial: number;
  partnerCode: string;
  companyName: string;
  city: string;
  state: string;
  services: string[];
  phone: string;
  email: string;
  enabled: boolean;
  isDraft: boolean;
};

export function PartnersList() {
  const [q, setQ] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [service, setService] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [rows, setRows] = useState<PartnerRow[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const cities = useMemo(() => (state ? STATE_CITIES[state] || [] : Array.from(new Set(Object.values(STATE_CITIES).flat()))), [state]);
  const pages = Math.max(1, Math.ceil(total / pageSize));

  async function load(nextPage = page) {
    setLoading(true);
    const params = new URLSearchParams({
      q,
      state,
      city,
      service,
      status,
      page: String(nextPage),
      pageSize: String(pageSize),
    });
    const response = await fetch(`/api/admin/partners?${params}`);
    const payload = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(payload.error || "Unable to load Partners.");
      return;
    }
    setError("");
    setRows(payload.partners || []);
    setTotal(payload.total || 0);
    setPage(payload.page || nextPage);
  }

  useEffect(() => {
    void load(1);
  }, [pageSize]);

  async function toggle(id: string, enabled: boolean) {
    await fetch(`/api/admin/partners/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled }),
    });
    await load(page);
  }

  async function remove(id: string) {
    if (!window.confirm("Disable or remove this Partner? Partners with listings, bookings, or Agents are archived.")) return;
    await fetch(`/api/admin/partners/${id}`, { method: "DELETE" });
    await load(page);
  }

  return (
    <ScreenPage>
      <AdminChrome
        title="Partners"
        action={
          <a href="/admin/providers/new" className={btnPrimary}>
            <span className="material-symbols-outlined text-[18px]">add</span>
            Add Partner
          </a>
        }
        secondaryNav={<PartnerListTabs active="Partners" />}
      >
        <PartnerBanner title="Partners" subtitle="Manage your advertising partners, view their details, status and access." />

        <section className={`${cardClass} p-4 flex flex-wrap gap-3 items-end`}>
          <label className="space-y-1 min-w-[240px] flex-1">
            <span className="font-label text-label-sm text-on-surface-muted">Search Partner</span>
            <input value={q} onChange={(event) => setQ(event.target.value)} placeholder="Search by name, code, email or mobile..." className={fieldClass} />
          </label>
          <label className="space-y-1 min-w-[140px]">
            <span className="font-label text-label-sm text-on-surface-muted">State</span>
            <select value={state} onChange={(event) => { setState(event.target.value); setCity(""); }} className={fieldClass}>
              <option value="">All States</option>
              {INDIAN_STATES.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="space-y-1 min-w-[140px]">
            <span className="font-label text-label-sm text-on-surface-muted">City</span>
            <select value={city} onChange={(event) => setCity(event.target.value)} className={fieldClass}>
              <option value="">All Cities</option>
              {cities.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="space-y-1 min-w-[150px]">
            <span className="font-label text-label-sm text-on-surface-muted">Service Type</span>
            <select value={service} onChange={(event) => setService(event.target.value)} className={fieldClass}>
              <option value="">All Services</option>
              {PARTNER_SERVICES.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="space-y-1 min-w-[130px]">
            <span className="font-label text-label-sm text-on-surface-muted">Status</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className={fieldClass}>
              <option value="">All Status</option>
              <option>Enabled</option>
              <option>Disabled</option>
              <option>Draft</option>
            </select>
          </label>
          <div className="flex gap-2">
            <button type="button" onClick={() => load(1)} className={btnPrimary}>
              <span className="material-symbols-outlined text-[18px]">search</span>Search
            </button>
            <button type="button" onClick={() => { setQ(""); setState(""); setCity(""); setService(""); setStatus(""); void fetch("/api/admin/partners?page=1&pageSize=" + pageSize).then((response) => response.json()).then((payload) => { setRows(payload.partners || []); setTotal(payload.total || 0); setPage(1); }); }} className={btnSecondary}>
              <span className="material-symbols-outlined text-[18px]">refresh</span>Reset
            </button>
          </div>
        </section>

        {error ? <p className="text-danger">{error}</p> : null}

        <section className={`${cardClass} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-subtle">
                  {["S.No.", "Partner Code", "Partner Name", "Location", "Services", "Contact Details", "Status", "Actions"].map((heading) => (
                    <th key={heading} className={tableHeadClass}>{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={8} className="px-4 py-8 text-on-surface-muted">Loading Partners…</td></tr>
                ) : rows.length === 0 ? (
                  <tr><td colSpan={8} className="px-4 py-8 text-on-surface-muted">No Partners match these filters.</td></tr>
                ) : rows.map((row) => (
                  <tr key={row.id} className="border-t border-border">
                    <td className="px-4 py-3">{row.serial}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="inline-flex px-2 py-0.5 rounded bg-adpinz-yellow-soft font-label text-label-sm">{row.partnerCode}</span>
                    </td>
                    <td className="px-4 py-3 font-label text-label-md">{row.companyName}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px] text-on-surface-muted">location_on</span>
                        <span>{row.city}{row.state ? `, ${row.state}` : ""}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {row.services.slice(0, 3).map((item) => (
                          <span key={item} className="px-2 py-0.5 rounded-full bg-surface-subtle border border-border font-label text-label-sm">{item}</span>
                        ))}
                        {row.services.length > 3 ? <span className="px-2 py-0.5 rounded-full bg-surface-subtle border border-border font-label text-label-sm">+{row.services.length - 3}</span> : null}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="inline-flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">call</span>{row.phone || "—"}</p>
                      <p className="inline-flex items-center gap-1 text-on-surface-muted"><span className="material-symbols-outlined text-[16px]">mail</span>{row.email}</p>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <span className={statusChip(row.isDraft ? "Draft" : row.enabled ? "Enabled" : "Disabled")}>
                          {row.isDraft ? "Draft" : row.enabled ? "Enabled" : "Disabled"}
                        </span>
                        <button type="button" onClick={() => toggle(row.id, !row.enabled)} className="inline-flex items-center" aria-label={row.enabled ? "Disable Partner" : "Enable Partner"}>
                          <span className={`w-10 h-6 rounded-full relative ${row.enabled ? "bg-success" : "bg-border"}`}>
                            <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white ${row.enabled ? "right-0.5" : "left-0.5"}`} />
                          </span>
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <a href={`/admin/providers/${row.id}`} className={btnTable}>View</a>
                        <a href={`/admin/providers/${row.id}/edit`} className={btnTable}>Edit</a>
                        <button type="button" onClick={() => remove(row.id)} className={btnTableDanger}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-border">
            <p className="font-body text-body-sm text-on-surface-muted">
              Showing {total === 0 ? 0 : (page - 1) * pageSize + 1} – {Math.min(page * pageSize, total)} of {total} Partners
            </p>
            <div className="flex items-center gap-2">
              <select value={pageSize} onChange={(event) => setPageSize(Number(event.target.value))} className="h-9 rounded border border-border px-2">
                <option value={10}>10 per page</option>
                <option value={20}>20 per page</option>
              </select>
              <button type="button" disabled={page <= 1} onClick={() => load(page - 1)} className="w-8 h-8 rounded border border-border bg-surface hover:bg-surface-subtle">‹</button>
              {Array.from({ length: pages }, (_, index) => index + 1).slice(0, 5).map((item) => (
                <button key={item} type="button" onClick={() => load(item)} className={`w-8 h-8 rounded font-label text-label-sm ${item === page ? "bg-adpinz-yellow text-on-adpinz-yellow" : "border border-border bg-surface hover:bg-surface-subtle"}`}>{item}</button>
              ))}
              <button type="button" disabled={page >= pages} onClick={() => load(page + 1)} className="w-8 h-8 rounded border border-border bg-surface hover:bg-surface-subtle">›</button>
            </div>
          </div>
        </section>
      </AdminChrome>
    </ScreenPage>
  );
}
