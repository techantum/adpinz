"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { AdminChrome, statusChip } from "@/components/portal/AdminChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { CategoryBanner } from "@/components/admin/category/CategoryBanner";
import { btnIcon, btnPrimary, btnSecondary, btnTableDanger, cardClass, fieldClass, tableHeadClass } from "@/components/portal/buttons";
import { StatusToggle } from "@/components/admin/category/CategoryBanner";

type SubRow = { id: string; serial: number; name: string; slug: string; code: string; status: string; listingCount: number };
type CatRow = {
  id: string;
  serial: number;
  name: string;
  slug: string;
  code: string;
  icon: string;
  status: string;
  listingCount: number;
  subcategoryCount: number;
  subcategories: SubRow[];
};

export function CategoriesList() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [rows, setRows] = useState<CatRow[]>([]);
  const [allCategories, setAllCategories] = useState<{ id: string; name: string }[]>([]);
  const [stats, setStats] = useState({ totalCategories: 0, totalSubcategories: 0, totalListings: 0, activeCategories: 0, inactiveCategories: 0 });
  const [total, setTotal] = useState(0);
  const [openIds, setOpenIds] = useState<string[]>([]);
  const [statusOptions, setStatusOptions] = useState<{ id: string; label: string; value: string }[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void fetch("/api/public/master-data?groups=catalog_status")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.byGroup?.catalog_status) setStatusOptions(data.byGroup.catalog_status);
      })
      .catch(() => null);
  }, []);

  const pages = Math.max(1, Math.ceil(total / pageSize));
  const pageNumbers = useMemo(() => Array.from({ length: pages }, (_, index) => index + 1), [pages]);

  async function load(nextPage = page) {
    setLoading(true);
    const params = new URLSearchParams({ q, status, categoryId, page: String(nextPage), pageSize: String(pageSize) });
    const response = await fetch(`/api/admin/categories?${params}`);
    const payload = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(payload.error || "Unable to load categories.");
      return;
    }
    setError("");
    setRows(payload.categories || []);
    setAllCategories(payload.allCategories || []);
    setStats(payload.stats || stats);
    setTotal(payload.total || 0);
    setPage(payload.page || nextPage);
  }

  useEffect(() => {
    void load(1);
  }, [pageSize]);

  async function setCategoryStatus(id: string, next: string) {
    await fetch(`/api/admin/categories/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    await load(page);
  }

  async function setSubStatus(id: string, next: string) {
    await fetch(`/api/admin/subcategories/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    await load(page);
  }

  async function removeCategory(id: string) {
    if (!window.confirm("Delete this category? Categories with subcategories, listings, or bookings will be archived.")) return;
    await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    await load(page);
  }

  async function removeSub(id: string) {
    if (!window.confirm("Delete this subcategory? Subcategories with listings or bookings will be archived.")) return;
    await fetch(`/api/admin/subcategories/${id}`, { method: "DELETE" });
    await load(page);
  }

  const cards = [
    { label: "Total Categories", value: stats.totalCategories, icon: "layers" },
    { label: "Total Subcategories", value: stats.totalSubcategories, icon: "account_tree" },
    { label: "Total Listings", value: stats.totalListings.toLocaleString("en-IN"), icon: "view_list" },
    { label: "Active Categories", value: stats.activeCategories, icon: "toggle_on" },
    { label: "Inactive Categories", value: stats.inactiveCategories, icon: "block" },
  ];

  return (
    <ScreenPage>
      <AdminChrome
        title="Categories"
        action={
          <a href="/admin/catalog/new" className={btnPrimary}>
            <span className="material-symbols-outlined text-[18px]">add</span>
            Add Category
          </a>
        }
      >
        <CategoryBanner title="Categories" subtitle="Manage advertising categories, subcategories and their listings count." />

        <section className="grid grid-cols-2 xl:grid-cols-5 gap-4">
          {cards.map((card) => (
            <div key={card.label} className={`${cardClass} p-4 flex items-center gap-3`}>
              <span className="w-10 h-10 rounded-full bg-[#fff8dc] text-[#c9a227] inline-flex items-center justify-center material-symbols-outlined">{card.icon}</span>
              <div>
                <p className="font-label text-label-sm text-on-surface-muted">{card.label}</p>
                <p className="font-headline text-headline-md text-on-surface">{card.value}</p>
              </div>
            </div>
          ))}
        </section>

        <section className={`${cardClass} p-4 flex flex-wrap gap-3 items-end`}>
          <label className="space-y-1 min-w-[220px] flex-1">
            <span className="font-label text-label-sm text-on-surface-muted">Search category...</span>
            <input value={q} onChange={(event) => setQ(event.target.value)} placeholder="Search by category name or code" className={fieldClass} />
          </label>
          <label className="space-y-1 min-w-[140px]">
            <span className="font-label text-label-sm text-on-surface-muted">Status</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className={fieldClass}>
              <option value="">All Status</option>
              {statusOptions.map((opt) => (
                <option key={opt.id} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </label>
          <label className="space-y-1 min-w-[160px]">
            <span className="font-label text-label-sm text-on-surface-muted">Category</span>
            <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)} className={fieldClass}>
              <option value="">All Categories</option>
              {allCategories.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </label>
          <button type="button" className={btnPrimary} onClick={() => void load(1)}>Search</button>
          <button type="button" className={btnSecondary} onClick={() => { setQ(""); setStatus(""); setCategoryId(""); void load(1); }}>Reset</button>
          <a href="/admin/master-data?tab=genres" className={btnSecondary}>Master Data & Genres</a>
        </section>

        {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}

        <section className={`${cardClass} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface-subtle">
                <tr>
                  {["S.No.", "", "Category", "No. of Subcategories", "No. of Listings", "Status", "Actions"].map((head) => (
                    <th key={head} className={tableHeadClass}>{head}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td className="py-6 px-4 font-body text-body-sm text-on-surface-muted" colSpan={7}>Loading categories...</td></tr>
                ) : rows.length === 0 ? (
                  <tr><td className="py-6 px-4 font-body text-body-sm text-on-surface-muted" colSpan={7}>No categories match these filters.</td></tr>
                ) : rows.map((row) => {
                  const open = openIds.includes(row.id);
                  return (
                    <Fragment key={row.id}>
                      <tr className="border-t border-border">
                        <td className="py-3 px-4 font-body text-body-sm">{row.serial}</td>
                        <td className="py-3 px-2">
                          <button type="button" className={btnIcon} aria-label={open ? "Collapse subcategories" : "Expand subcategories"} onClick={() => setOpenIds((current) => open ? current.filter((id) => id !== row.id) : [...current, row.id])}>
                            <span className="material-symbols-outlined text-[18px]">{open ? "expand_more" : "chevron_right"}</span>
                          </button>
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center gap-2 font-label text-label-md">
                            <span className="w-8 h-8 rounded bg-[#fff8dc] text-[#c9a227] inline-flex items-center justify-center material-symbols-outlined text-[18px]">{row.icon || "category"}</span>
                            {row.name}
                          </span>
                        </td>
                        <td className="py-3 px-4"><span className="inline-flex px-2.5 py-0.5 rounded-full bg-[#fff8dc] text-on-surface font-label text-label-sm">{row.subcategoryCount} Subcategories</span></td>
                        <td className="py-3 px-4 font-body text-body-sm">{row.listingCount.toLocaleString("en-IN")}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <StatusToggle checked={row.status === "ACTIVE"} onChange={(checked) => void setCategoryStatus(row.id, checked ? "ACTIVE" : "INACTIVE")} label={`${row.name} status`} />
                            <span className={statusChip(row.status)}>{row.status}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1">
                            <a href={`/admin/catalog/${row.id}`} className={btnIcon} aria-label="View category"><span className="material-symbols-outlined text-[18px]">visibility</span></a>
                            <a href={`/admin/catalog/${row.id}/edit`} className={btnIcon} aria-label="Edit category"><span className="material-symbols-outlined text-[18px]">edit</span></a>
                            <button type="button" className={btnIcon} aria-label="Delete category" onClick={() => void removeCategory(row.id)}><span className="material-symbols-outlined text-[18px]">delete</span></button>
                          </div>
                        </td>
                      </tr>
                      {open ? (
                        <tr className="bg-[#fffdf4]">
                          <td colSpan={7} className="p-4">
                            <div className="flex items-center justify-between mb-3">
                              <p className="font-label text-label-md">{row.name} – Subcategories ({row.subcategories.length})</p>
                              <a href={`/admin/catalog/subcategories/new?categoryId=${row.id}`} className={btnPrimary}>
                                <span className="material-symbols-outlined text-[18px]">add</span>
                                Add Subcategory
                              </a>
                            </div>
                            <table className="w-full text-left">
                              <thead>
                                <tr>
                                  {["S.No.", "Subcategory", "No. of Listings", "Status", "Actions"].map((head) => (
                                    <th key={head} className={tableHeadClass}>{head}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {row.subcategories.map((sub) => (
                                  <tr key={sub.id} className="border-t border-border">
                                    <td className="py-2 px-4 font-body text-body-sm">{sub.serial}</td>
                                    <td className="py-2 px-4 font-label text-label-md">{sub.name}</td>
                                    <td className="py-2 px-4 font-body text-body-sm">{sub.listingCount}</td>
                                    <td className="py-2 px-4">
                                      <div className="flex items-center gap-2">
                                        <StatusToggle checked={sub.status === "ACTIVE"} onChange={(checked) => void setSubStatus(sub.id, checked ? "ACTIVE" : "INACTIVE")} />
                                        <span className={statusChip(sub.status)}>{sub.status}</span>
                                      </div>
                                    </td>
                                    <td className="py-2 px-4">
                                      <div className="flex items-center gap-1">
                                        <a href={`/admin/catalog/subcategories/${sub.id}`} className={btnIcon} aria-label="View subcategory"><span className="material-symbols-outlined text-[18px]">visibility</span></a>
                                        <a href={`/admin/catalog/subcategories/${sub.id}/edit`} className={btnIcon} aria-label="Edit subcategory"><span className="material-symbols-outlined text-[18px]">edit</span></a>
                                        <button type="button" className={btnTableDanger} onClick={() => void removeSub(sub.id)}>Archive</button>
                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </td>
                        </tr>
                      ) : null}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-border">
            <p className="font-body text-body-sm text-on-surface-muted">Showing {rows.length ? (page - 1) * pageSize + 1 : 0} – {Math.min(page * pageSize, total)} of {total} Categories</p>
            <div className="flex items-center gap-2">
              <select value={pageSize} onChange={(event) => setPageSize(Number(event.target.value))} className={fieldClass + " w-32"}>
                {[10, 20, 50].map((size) => <option key={size} value={size}>{size} per page</option>)}
              </select>
              <button type="button" className={btnSecondary} disabled={page <= 1} onClick={() => void load(page - 1)}>Previous</button>
              {pageNumbers.map((number) => (
                <button key={number} type="button" className={number === page ? btnPrimary : btnSecondary} onClick={() => void load(number)}>{number}</button>
              ))}
              <button type="button" className={btnSecondary} disabled={page >= pages} onClick={() => void load(page + 1)}>Next</button>
            </div>
          </div>
        </section>
      </AdminChrome>
    </ScreenPage>
  );
}
