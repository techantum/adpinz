"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminChrome } from "@/components/portal/AdminChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { PartnerBanner } from "@/components/admin/partner/PartnerBanner";
import { StatusToggle } from "@/components/admin/category/CategoryBanner";
import { btnIcon, btnPrimary, btnSecondary, cardClass, fieldClass, tableHeadClass } from "@/components/portal/buttons";
import { SecondaryNav } from "@/components/portal/SecondaryNav";

type PartnerRow = {
  id: string;
  serial: number;
  partnerCode: string;
  companyName: string;
  partnerType: string;
  contactName: string;
  city: string;
  state: string;
  services: string[];
  phone: string;
  email: string;
  enabled: boolean;
  isDraft: boolean;
  onboardingStatus?: string;
  onboardingStatusLabel?: string;
  accountStatus?: string;
  applicationId?: string;
};

function partnerTypeClass(type: string) {
  if (type === "Media Owner") return "bg-[#dbeafe] text-[#1d4ed8]";
  if (type === "Agency") return "bg-[#ede9fe] text-[#6d28d9]";
  if (type === "Fleet Operator" || type === "Reseller") return "bg-[#dcfce7] text-[#15803d]";
  if (type === "Vendor" || type === "Aggregator") return "bg-[#ffedd5] text-[#c2410c]";
  return "bg-surface-subtle text-on-surface";
}

function formatPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  return phone || "—";
}

function pageItems(page: number, pages: number) {
  if (pages <= 7) return Array.from({ length: pages }, (_, index) => index + 1);
  const items: Array<number | "…"> = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(pages - 1, page + 1);
  if (start > 2) items.push("…");
  for (let value = start; value <= end; value += 1) items.push(value);
  if (end < pages - 1) items.push("…");
  items.push(pages);
  return items;
}

export function PartnersList() {
  const [q, setQ] = useState("");
  const [partnerType, setPartnerType] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [rows, setRows] = useState<PartnerRow[]>([]);
  const [total, setTotal] = useState(0);
  const [locations, setLocations] = useState<string[]>([]);
  const [partnerTypes, setPartnerTypes] = useState<string[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const pages = Math.max(1, Math.ceil(total / pageSize));
  const numbers = useMemo(() => pageItems(page, pages), [page, pages]);

  async function load(nextPage = page, filters = { q, partnerType, location, status, category, pageSize }) {
    setLoading(true);
    const params = new URLSearchParams({
      q: filters.q,
      partnerType: filters.partnerType,
      location: filters.location,
      status: filters.status,
      category: filters.category,
      page: String(nextPage),
      pageSize: String(filters.pageSize),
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
    if (payload.filters?.cities) setLocations(payload.filters.cities);
    if (payload.filters?.partnerTypes) setPartnerTypes(payload.filters.partnerTypes);
    if (payload.filters?.services) setCategories(payload.filters.services);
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

  function reset() {
    setQ("");
    setPartnerType("");
    setLocation("");
    setStatus("");
    setCategory("");
    void load(1, { q: "", partnerType: "", location: "", status: "", category: "", pageSize });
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
      >
        <PartnerBanner title="Partner Management" subtitle="View, search, and manage all advertising partners." />

        <SecondaryNav
          title="Partner onboarding status"
          active={status || "All"}
          onChange={(id) => {
            const next = id === "All" ? "" : id;
            setStatus(next);
            void load(1, { q, partnerType, location, status: next, category, pageSize });
          }}
          items={[
            { id: "All", label: "All" },
            { id: "Incomplete", label: "Incomplete" },
            { id: "Under Review", label: "Under Review" },
            { id: "Changes Required", label: "Changes Required" },
            { id: "Resubmitted", label: "Resubmitted" },
            { id: "Approved", label: "Approved" },
            { id: "Rejected", label: "Rejected" },
            { id: "Suspended", label: "Suspended" },
          ]}
        />

        <section className={`${cardClass} p-4 flex flex-wrap xl:flex-nowrap gap-3 items-end`}>
          <label className="relative min-w-[220px] flex-1">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-muted">search</span>
            <input value={q} onChange={(event) => setQ(event.target.value)} placeholder="Search by partner name, code, or contact..." className={`${fieldClass} pl-10`} />
          </label>
          <label className="space-y-1 shrink-0">
            <span className="font-label text-label-sm text-on-surface-muted">Partner Type</span>
            <select value={partnerType} onChange={(event) => setPartnerType(event.target.value)} className={`${fieldClass} w-[140px]`}>
              <option value="">All Types</option>
              {partnerTypes.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="space-y-1 shrink-0">
            <span className="font-label text-label-sm text-on-surface-muted">Location</span>
            <select value={location} onChange={(event) => setLocation(event.target.value)} className={`${fieldClass} w-[140px]`}>
              <option value="">All Locations</option>
              {locations.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="space-y-1 shrink-0">
            <span className="font-label text-label-sm text-on-surface-muted">Status</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className={`${fieldClass} w-[130px]`}>
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Incomplete">Incomplete</option>
              <option value="Under Review">Under Review</option>
              <option value="Changes Required">Changes Required</option>
              <option value="Resubmitted">Resubmitted</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
              <option value="Suspended">Suspended</option>
            </select>
          </label>
          <label className="space-y-1 shrink-0">
            <span className="font-label text-label-sm text-on-surface-muted">Category</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)} className={`${fieldClass} w-[150px]`}>
              <option value="">All Categories</option>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <button type="button" onClick={() => load(1)} className={btnPrimary}>
            <span className="material-symbols-outlined text-[18px]">search</span>Search
          </button>
          <button type="button" onClick={reset} className={btnSecondary}>
            <span className="material-symbols-outlined text-[18px]">refresh</span>Reset
          </button>
        </section>

        {error ? <p className="text-danger">{error}</p> : null}

        <section className={`${cardClass} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[1080px]">
              <thead>
                <tr className="bg-surface-subtle">
                  {["S.No.", "Partner Code", "Partner Name", "Partner Type", "Location", "Contact Person", "Phone Number", "Email", "Status", "Actions"].map((heading) => (
                    <th key={heading} className={`${tableHeadClass} whitespace-nowrap`}>{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={10} className="px-4 py-8 text-on-surface-muted">Loading Partners…</td></tr>
                ) : rows.length === 0 ? (
                  <tr><td colSpan={10} className="px-4 py-8 text-on-surface-muted">No Partners match these filters.</td></tr>
                ) : rows.map((row) => {
                  const active = row.enabled && !row.isDraft;
                  return (
                    <tr key={row.id} className="border-t border-border">
                      <td className="px-3 py-3">{row.serial}</td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <span className="inline-flex px-2 py-0.5 rounded bg-adpinz-yellow-soft font-label text-label-sm">{row.partnerCode}</span>
                      </td>
                      <td className="px-3 py-3 font-label text-label-md whitespace-nowrap">{row.companyName}</td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <span className={`inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm ${partnerTypeClass(row.partnerType)}`}>{row.partnerType || "—"}</span>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">{row.city || "—"}</td>
                      <td className="px-3 py-3 whitespace-nowrap">{row.contactName || "—"}</td>
                      <td className="px-3 py-3 whitespace-nowrap">{formatPhone(row.phone)}</td>
                      <td className="px-3 py-3 whitespace-nowrap">{row.email}</td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <StatusToggle checked={active} onChange={(checked) => toggle(row.id, checked)} label={active ? "Disable Partner" : "Enable Partner"} />
                          <span className="font-label text-label-sm">{row.onboardingStatusLabel || (row.isDraft ? "Draft" : active ? "Active" : "Inactive")}</span>
                        </div>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <a href={`/admin/providers/${row.id}`} className={btnIcon} aria-label="View Partner"><span className="material-symbols-outlined text-[18px]">visibility</span></a>
                          <a href={`/admin/providers/${row.id}/review`} className={btnIcon} aria-label="Review Application"><span className="material-symbols-outlined text-[18px]">fact_check</span></a>
                          <a href={`/admin/providers/${row.id}/edit`} className={btnIcon} aria-label="Edit Partner"><span className="material-symbols-outlined text-[18px]">edit</span></a>
                          <button type="button" onClick={() => remove(row.id)} className={btnIcon} aria-label="Delete Partner"><span className="material-symbols-outlined text-[18px]">delete</span></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-border">
            <p className="font-body text-body-sm text-on-surface-muted">
              Showing {total === 0 ? 0 : (page - 1) * pageSize + 1} – {Math.min(page * pageSize, total)} of {total} partners
            </p>
            <div className="flex items-center gap-2">
              <span className="font-body text-body-sm text-on-surface-muted">Rows per page</span>
              <select value={pageSize} onChange={(event) => setPageSize(Number(event.target.value))} className="h-9 rounded border border-border px-2">
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
              <button type="button" disabled={page <= 1} onClick={() => load(page - 1)} className="w-8 h-8 rounded border border-border bg-surface hover:bg-surface-subtle">‹</button>
              {numbers.map((item, index) => (
                item === "…" ? (
                  <span key={`ellipsis-${index}`} className="px-1 text-on-surface-muted">…</span>
                ) : (
                  <button key={item} type="button" onClick={() => load(item)} className={`w-8 h-8 rounded font-label text-label-sm ${item === page ? "bg-adpinz-yellow text-on-adpinz-yellow" : "border border-border bg-surface hover:bg-surface-subtle"}`}>{item}</button>
                )
              ))}
              <button type="button" disabled={page >= pages} onClick={() => load(page + 1)} className="w-8 h-8 rounded border border-border bg-surface hover:bg-surface-subtle">›</button>
            </div>
          </div>
        </section>
      </AdminChrome>
    </ScreenPage>
  );
}
