"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AdminChrome, statusChip } from "@/components/portal/AdminChrome";
import { SecondaryNav } from "@/components/portal/SecondaryNav";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { btnPrimary, btnSecondary, btnTable, btnTableDanger, cardClass, fieldClass, tableHeadClass } from "@/components/portal/buttons";
import { adminPublicPath } from "@/lib/portal";
import { inr } from "@/lib/format";

type ApprovalStatus = "PENDING" | "APPROVED" | "REJECTED";
type StatusTab = "ALL" | ApprovalStatus;

type ListingRow = {
  id: string;
  slug: string;
  title: string;
  city: string;
  area: string;
  address: string;
  dimensions: string;
  illumination: string;
  price: number;
  approvalStatus: ApprovalStatus;
  status: string;
  providerId: string;
  provider: string;
  providerCode: string;
  providerCity: string;
  categoryId: string;
  category: string;
  subcategory: string;
  genre: string;
  image: string;
  images: string[];
  attributes: Record<string, unknown>;
  createdAt: string;
};

type CategoryOption = {
  id: string;
  name: string;
};

type ProviderOption = {
  id: string;
  companyName: string;
  partnerCode: string;
};

function approvalLabel(status: ApprovalStatus) {
  if (status === "APPROVED") return "Approved";
  if (status === "REJECTED") return "Rejected";
  return "Pending Review";
}

function approvalBadgeClass(status: ApprovalStatus) {
  if (status === "APPROVED") return "inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm";
  if (status === "REJECTED") return "inline-flex items-center px-2.5 py-0.5 rounded-full bg-danger-bg text-danger font-label text-label-sm";
  return "inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-sm";
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  } catch {
    return "";
  }
}

export function ListingsModeration() {
  const [listings, setListings] = useState<ListingRow[]>([]);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [providers, setProviders] = useState<ProviderOption[]>([]);
  const [loading, setLoading] = useState(true);

  const [statusFilter, setStatusFilter] = useState<StatusTab>("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [providerFilter, setProviderFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const [busyId, setBusyId] = useState("");
  const [reviewing, setReviewing] = useState<ListingRow | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/portal");
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error || "Unable to load listings.");
        setLoading(false);
        return;
      }
      setListings(payload.listings || []);
      setCategories((payload.categories || []).map((c: CategoryOption) => ({ id: c.id, name: c.name })));
      setProviders(
        (payload.providers || []).map((p: ProviderOption) => ({
          id: p.id,
          companyName: p.companyName,
          partnerCode: p.partnerCode || "",
        }))
      );
    } catch {
      setError("Unable to load listings.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  const counts = useMemo(() => {
    const pending = listings.filter((item) => item.approvalStatus === "PENDING").length;
    const approved = listings.filter((item) => item.approvalStatus === "APPROVED").length;
    const rejected = listings.filter((item) => item.approvalStatus === "REJECTED").length;
    return { all: listings.length, pending, approved, rejected };
  }, [listings]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return listings.filter((item) => {
      if (statusFilter !== "ALL" && item.approvalStatus !== statusFilter) return false;
      if (categoryFilter !== "ALL" && item.categoryId !== categoryFilter && item.category !== categoryFilter) return false;
      if (providerFilter !== "ALL" && item.providerId !== providerFilter) return false;
      if (q) {
        const hay = `${item.title} ${item.city} ${item.area} ${item.address} ${item.provider} ${item.providerCode} ${item.category} ${item.subcategory} ${item.genre}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [listings, statusFilter, categoryFilter, providerFilter, search]);

  const hasActiveFilters = statusFilter !== "ALL" || categoryFilter !== "ALL" || providerFilter !== "ALL" || Boolean(search.trim());

  async function moderateListing(listing: ListingRow, nextStatus: ApprovalStatus) {
    setBusyId(listing.id);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "inventory", id: listing.id, status: nextStatus }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error || "Unable to update listing status.");
        return;
      }
      setListings((prev) =>
        prev.map((row) => (row.id === listing.id ? { ...row, approvalStatus: nextStatus } : row))
      );
      if (reviewing?.id === listing.id) {
        setReviewing({ ...listing, approvalStatus: nextStatus });
      }
      setNotice(
        nextStatus === "APPROVED"
          ? `"${listing.title}" approved and published to marketplace.`
          : nextStatus === "REJECTED"
            ? `"${listing.title}" has been rejected.`
            : `"${listing.title}" moved back to Pending Review.`
      );
    } catch {
      setError("Network error while updating listing status.");
    } finally {
      setBusyId("");
    }
  }

  function resetFilters() {
    setStatusFilter("ALL");
    setCategoryFilter("ALL");
    setProviderFilter("ALL");
    setSearch("");
  }

  const attributeEntries = useMemo(() => {
    if (!reviewing?.attributes || typeof reviewing.attributes !== "object") return [];
    return Object.entries(reviewing.attributes).filter(([, val]) => val !== null && val !== undefined && String(val).trim() !== "");
  }, [reviewing]);

  return (
    <ScreenPage>
      <AdminChrome
        title="Listings"
        secondaryNav={
          <SecondaryNav
            title="Listing Status Views"
            active={statusFilter}
            onChange={(id) => setStatusFilter(id as StatusTab)}
            items={[
              { id: "ALL", label: `All Listings (${counts.all})`, icon: "grid_view" },
              { id: "PENDING", label: `Pending Review (${counts.pending})`, icon: "hourglass_top" },
              { id: "APPROVED", label: `Approved (${counts.approved})`, icon: "check_circle" },
              { id: "REJECTED", label: `Rejected (${counts.rejected})`, icon: "cancel" },
            ]}
          />
        }
      >
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => setStatusFilter("ALL")}
            className={`${cardClass} p-5 text-left transition-colors ${statusFilter === "ALL" ? "border-adpinz-yellow" : "hover:bg-surface-subtle/40"}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface-muted">Total Listings</span>
              <span className="w-9 h-9 rounded bg-adpinz-yellow-soft text-on-warning-bg inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">layers</span>
              </span>
            </div>
            <p className="font-display text-display-md text-on-surface tabular-nums mt-2">{counts.all}</p>
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter("PENDING")}
            className={`${cardClass} p-5 text-left transition-colors ${statusFilter === "PENDING" ? "border-adpinz-yellow" : "hover:bg-surface-subtle/40"}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface-muted">Pending Review</span>
              <span className="w-9 h-9 rounded bg-warning-bg text-on-warning-bg inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">fact_check</span>
              </span>
            </div>
            <p className="font-display text-display-md text-on-surface tabular-nums mt-2">{counts.pending}</p>
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter("APPROVED")}
            className={`${cardClass} p-5 text-left transition-colors ${statusFilter === "APPROVED" ? "border-adpinz-yellow" : "hover:bg-surface-subtle/40"}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface-muted">Approved</span>
              <span className="w-9 h-9 rounded bg-success-bg text-on-success-bg inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
              </span>
            </div>
            <p className="font-display text-display-md text-on-surface tabular-nums mt-2">{counts.approved}</p>
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter("REJECTED")}
            className={`${cardClass} p-5 text-left transition-colors ${statusFilter === "REJECTED" ? "border-adpinz-yellow" : "hover:bg-surface-subtle/40"}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface-muted">Rejected</span>
              <span className="w-9 h-9 rounded bg-danger-bg text-danger inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">cancel</span>
              </span>
            </div>
            <p className="font-display text-display-md text-on-surface tabular-nums mt-2">{counts.rejected}</p>
          </button>
        </section>

        {error ? <div className="rounded border border-danger/40 bg-danger-bg px-4 py-3 font-body text-body-sm text-danger">{error}</div> : null}
        {notice ? <div className="rounded border border-success/40 bg-success-bg px-4 py-3 font-body text-body-sm text-on-success-bg">{notice}</div> : null}

        <section className={`${cardClass} overflow-hidden`}>
          <div className="p-4 border-b border-border flex flex-wrap items-end gap-3">
            <label className="space-y-1 flex-1 min-w-[220px]">
              <span className="block font-label text-label-sm text-on-surface-muted">Search</span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by listing title, city, area, or provider..."
                className={fieldClass}
              />
            </label>

            <label className="space-y-1 w-full sm:w-44">
              <span className="block font-label text-label-sm text-on-surface-muted">Status</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as StatusTab)}
                className={fieldClass}
              >
                <option value="ALL">All Statuses</option>
                <option value="PENDING">Pending Review</option>
                <option value="APPROVED">Approved</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </label>

            <label className="space-y-1 w-full sm:w-48">
              <span className="block font-label text-label-sm text-on-surface-muted">Category</span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className={fieldClass}
              >
                <option value="ALL">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 w-full sm:w-56">
              <span className="block font-label text-label-sm text-on-surface-muted">Provider / Partner</span>
              <select
                value={providerFilter}
                onChange={(e) => setProviderFilter(e.target.value)}
                className={fieldClass}
              >
                <option value="ALL">All Providers</option>
                {providers.map((provider) => (
                  <option key={provider.id} value={provider.id}>
                    {provider.companyName}{provider.partnerCode ? ` (${provider.partnerCode})` : ""}
                  </option>
                ))}
              </select>
            </label>

            {hasActiveFilters ? (
              <button type="button" onClick={resetFilters} className={btnSecondary}>
                Clear Filters
              </button>
            ) : null}
          </div>

          <div className="px-4 py-2.5 bg-surface-subtle/50 border-b border-border flex items-center justify-between gap-3">
            <span className="font-body text-body-sm text-on-surface-muted">
              Showing <strong className="text-on-surface tabular-nums">{filtered.length}</strong> of{" "}
              <strong className="text-on-surface tabular-nums">{listings.length}</strong> partner listings
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-subtle border-b border-border">
                  <th className={tableHeadClass}>Listing</th>
                  <th className={tableHeadClass}>Category</th>
                  <th className={tableHeadClass}>Service Provider</th>
                  <th className={tableHeadClass}>Rate / Mo</th>
                  <th className={tableHeadClass}>Review Status</th>
                  <th className={`${tableHeadClass} text-right`}>Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center font-body text-body-sm text-on-surface-muted">
                      Loading partner listings…
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center font-body text-body-sm text-on-surface-muted">
                      No listings match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filtered.map((listing) => {
                    const isBusy = busyId === listing.id;
                    return (
                      <tr key={listing.id} className="hover:bg-surface-subtle/30 transition-colors">
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3 min-w-[240px]">
                            <button
                              type="button"
                              onClick={() => setReviewing(listing)}
                              className="w-16 h-12 rounded overflow-hidden border border-border bg-surface-subtle shrink-0 focus:outline-none focus:ring-2 focus:ring-adpinz-yellow"
                            >
                              {listing.image ? (
                                <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
                              ) : (
                                <span className="w-full h-full flex items-center justify-center material-symbols-outlined text-[20px] text-on-surface-muted">
                                  image
                                </span>
                              )}
                            </button>
                            <div className="min-w-0">
                              <button
                                type="button"
                                onClick={() => setReviewing(listing)}
                                className="font-label text-label-md text-on-surface hover:underline text-left line-clamp-1"
                              >
                                {listing.title}
                              </button>
                              <p className="font-body text-body-sm text-on-surface-muted line-clamp-1">
                                {[listing.city, listing.area, listing.dimensions, listing.illumination].filter(Boolean).join(" · ")}
                              </p>
                              <p className="font-caption text-caption text-on-surface-muted mt-0.5">
                                Added {formatDate(listing.createdAt)}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-3.5">
                          <div className="space-y-1">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-bg text-on-purple-bg font-label text-label-sm whitespace-nowrap">
                              {listing.category}
                            </span>
                            <p className="font-caption text-caption text-on-surface-muted whitespace-nowrap">
                              {listing.subcategory || listing.genre}
                            </p>
                          </div>
                        </td>

                        <td className="px-4 py-3.5">
                          <Link
                            href={adminPublicPath(`/admin/providers/${listing.providerId}`)}
                            className="font-label text-label-md text-on-surface hover:underline block"
                          >
                            {listing.provider}
                          </Link>
                          <p className="font-caption text-caption text-on-surface-muted">
                            {[listing.providerCode, listing.providerCity].filter(Boolean).join(" · ") || "Partner"}
                          </p>
                        </td>

                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <span className="font-label text-label-md text-on-surface tabular-nums">
                            {inr(listing.price)}
                          </span>
                          <span className="font-caption text-caption text-on-surface-muted"> / mo</span>
                        </td>

                        <td className="px-4 py-3.5">
                          <div className="flex flex-col items-start gap-1">
                            <span className={approvalBadgeClass(listing.approvalStatus)}>
                              {approvalLabel(listing.approvalStatus)}
                            </span>
                            {listing.status !== "ACTIVE" ? (
                              <span className={statusChip(listing.status)}>{listing.status}</span>
                            ) : null}
                          </div>
                        </td>

                        <td className="px-4 py-3.5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setReviewing(listing)}
                              className={btnTable}
                            >
                              Review
                            </button>
                            {listing.approvalStatus !== "APPROVED" ? (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void moderateListing(listing, "APPROVED")}
                                className="inline-flex items-center justify-center h-8 px-3 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover text-on-adpinz-yellow font-label text-label-sm disabled:opacity-50"
                              >
                                {isBusy ? "Saving…" : "Approve"}
                              </button>
                            ) : null}
                            {listing.approvalStatus !== "REJECTED" ? (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void moderateListing(listing, "REJECTED")}
                                className={btnTableDanger}
                              >
                                {isBusy ? "Saving…" : "Reject"}
                              </button>
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {reviewing ? (
          <div
            className="fixed inset-0 z-50 bg-sidebar-bg/60 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Review Listing"
          >
            <div className="bg-surface border border-border rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
              <div className="px-6 py-4 border-b border-border flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="font-headline text-headline-md text-on-surface truncate">{reviewing.title}</h2>
                    <span className={approvalBadgeClass(reviewing.approvalStatus)}>
                      {approvalLabel(reviewing.approvalStatus)}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-muted mt-0.5">
                    Submitted by {reviewing.provider}{reviewing.providerCode ? ` (${reviewing.providerCode})` : ""} · {formatDate(reviewing.createdAt)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setReviewing(null)}
                  className="w-9 h-9 rounded hover:bg-surface-subtle inline-flex items-center justify-center text-on-surface shrink-0"
                  aria-label="Close review modal"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-5">
                {reviewing.image || reviewing.images.length ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(reviewing.images.length ? reviewing.images : [reviewing.image]).filter(Boolean).slice(0, 4).map((src, idx) => (
                      <img
                        key={`${src}-${idx}`}
                        src={src}
                        alt={`${reviewing.title} photo ${idx + 1}`}
                        className="w-full h-44 object-cover rounded-lg border border-border"
                      />
                    ))}
                  </div>
                ) : null}

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 rounded-lg bg-surface-subtle/60 border border-border p-4">
                  <div>
                    <p className="font-caption text-caption text-on-surface-muted">Category</p>
                    <p className="font-label text-label-md text-on-surface mt-0.5">{reviewing.category}</p>
                  </div>
                  <div>
                    <p className="font-caption text-caption text-on-surface-muted">Subcategory / Genre</p>
                    <p className="font-label text-label-md text-on-surface mt-0.5">{reviewing.subcategory || reviewing.genre}</p>
                  </div>
                  <div>
                    <p className="font-caption text-caption text-on-surface-muted">Monthly Rate</p>
                    <p className="font-label text-label-md text-on-surface tabular-nums mt-0.5">{inr(reviewing.price)} / mo</p>
                  </div>
                  <div>
                    <p className="font-caption text-caption text-on-surface-muted">City & Area</p>
                    <p className="font-label text-label-md text-on-surface mt-0.5">{[reviewing.city, reviewing.area].filter(Boolean).join(", ") || "—"}</p>
                  </div>
                  <div>
                    <p className="font-caption text-caption text-on-surface-muted">Dimensions</p>
                    <p className="font-label text-label-md text-on-surface mt-0.5">{reviewing.dimensions || "—"}</p>
                  </div>
                  <div>
                    <p className="font-caption text-caption text-on-surface-muted">Illumination</p>
                    <p className="font-label text-label-md text-on-surface mt-0.5">{reviewing.illumination || "—"}</p>
                  </div>
                </div>

                {reviewing.address ? (
                  <div>
                    <p className="font-label text-label-sm text-on-surface-muted">Site Address</p>
                    <p className="font-body text-body-sm text-on-surface mt-1">{reviewing.address}</p>
                  </div>
                ) : null}

                {attributeEntries.length ? (
                  <div className="space-y-2">
                    <p className="font-label text-label-sm text-on-surface-muted">Listing Specifications</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {attributeEntries.map(([key, val]) => (
                        <div key={key} className="rounded border border-border px-3 py-2 bg-surface">
                          <span className="font-caption text-caption text-on-surface-muted block capitalize">
                            {key.replace(/[_-]+/g, " ")}
                          </span>
                          <span className="font-body text-body-sm text-on-surface">
                            {Array.isArray(val) ? val.join(", ") : typeof val === "object" ? JSON.stringify(val) : String(val)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="px-6 py-4 border-t border-border bg-surface-subtle/40 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={adminPublicPath(`/admin/providers/${reviewing.providerId}`)}
                  className={btnSecondary}
                >
                  View Provider Profile
                </Link>
                <div className="flex items-center gap-2">
                  {reviewing.approvalStatus !== "REJECTED" ? (
                    <button
                      type="button"
                      disabled={busyId === reviewing.id}
                      onClick={() => void moderateListing(reviewing, "REJECTED")}
                      className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded border border-danger/40 bg-danger-bg text-danger hover:bg-danger/10 font-button text-button-md disabled:opacity-50"
                    >
                      <span className="material-symbols-outlined text-[18px]">close</span>
                      {busyId === reviewing.id ? "Updating…" : "Reject Listing"}
                    </button>
                  ) : null}
                  {reviewing.approvalStatus !== "APPROVED" ? (
                    <button
                      type="button"
                      disabled={busyId === reviewing.id}
                      onClick={() => void moderateListing(reviewing, "APPROVED")}
                      className={btnPrimary}
                    >
                      <span className="material-symbols-outlined text-[18px]">check</span>
                      {busyId === reviewing.id ? "Updating…" : "Approve Listing"}
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </AdminChrome>
    </ScreenPage>
  );
}
