"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AdminChrome, statusChip } from "@/components/portal/AdminChrome";
import { SecondaryNav } from "@/components/portal/SecondaryNav";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { PartnerBanner } from "@/components/admin/partner/PartnerBanner";
import { btnPrimary, btnSecondary, btnTable, btnTablePrimary, cardClass, fieldClass, tableHeadClass } from "@/components/portal/buttons";
import { inr } from "@/lib/format";
import { channelLabel, sourceLabel } from "@/lib/codes";

export type LedgerKind = "orders" | "invoices" | "payments";

type LedgerPaymentItem = {
  id: string;
  transactionId: string;
  method: string;
  amount: number;
  status: string;
  paidAt: string | null;
  createdAt: string;
  notes: string;
};

type LedgerRow = {
  id: string;
  bookingId: string;
  invoiceId: string;
  paymentId: string;
  partnerId: string;
  partner: string;
  partnerCode: string;
  partnerCity: string;
  partnerGst: string;
  partnerAddress: string;
  booking: string;
  brandName: string;
  listingId: string;
  listing: string;
  listingSlug: string;
  listingCity: string;
  listingArea: string;
  listingCategory: string;
  listingDimensions: string;
  listingIllumination: string;
  listingImage: string;
  advertiser: string;
  advertiserEmail: string;
  advertiserPhone: string;
  startDate: string;
  endDate: string;
  createdAt: string;
  subtotal: number;
  gstAmount: number;
  totalAmount: number;
  commissionRate: number;
  commissionAmount: number;
  netPartnerPayout: number;
  invoiceNumber: string;
  invoiceIssuedAt: string | null;
  amount: number;
  method: string;
  transactionId: string;
  paidAt: string | null;
  orderStatus: string;
  paymentStatus: string;
  status: string;
  channel: string;
  source: string;
  agent: string;
  agentCode: string;
  proofCount: number;
  payments: LedgerPaymentItem[];
};

type ProviderOption = {
  id: string;
  companyName: string;
  partnerCode: string;
  city: string;
};

const COPY: Record<LedgerKind, { title: string; singular: string; tab: string; subtitle: string; defaultStatuses: string[] }> = {
  orders: {
    title: "Orders",
    singular: "Order",
    tab: "Orders",
    subtitle: "Review Partner orders, filter by status or service provider, inspect full details, and download tax invoices.",
    defaultStatuses: ["PENDING", "CONFIRMED", "IN_EXECUTION", "COMPLETED", "CANCELLED"],
  },
  invoices: {
    title: "Invoices",
    singular: "Invoice",
    tab: "Invoices",
    subtitle: "Review GST tax invoices across all service providers, inspect order breakdowns, and download or print invoices.",
    defaultStatuses: ["PAID", "PENDING", "FAILED", "REFUNDED"],
  },
  payments: {
    title: "Payments",
    singular: "Payment",
    tab: "Payments",
    subtitle: "Track payment transactions across service providers, inspect order breakdowns, and download linked tax invoices.",
    defaultStatuses: ["PAID", "PENDING", "FAILED", "REFUNDED"],
  },
};

function fmtDate(iso?: string | null) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function statusLabel(value: string) {
  return value
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function PartnerLedgerPanel({
  kind,
  fixedPartnerId,
  partnerName,
  statusFilterExternal,
  onStatusChange,
  onStatusCounts,
}: {
  kind: LedgerKind;
  fixedPartnerId?: string;
  partnerName?: string;
  statusFilterExternal?: string;
  onStatusChange?: (status: string) => void;
  onStatusCounts?: (counts: Record<string, number>, total: number, statuses: string[]) => void;
}) {
  const copy = COPY[kind];
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [providerFilter, setProviderFilter] = useState(fixedPartnerId || "");
  const [rows, setRows] = useState<LedgerRow[]>([]);
  const [providers, setProviders] = useState<ProviderOption[]>([]);
  const [statuses, setStatuses] = useState<string[]>(copy.defaultStatuses);
  const [totalCount, setTotalCount] = useState(0);
  const [selected, setSelected] = useState<LedgerRow | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const effectiveStatus = statusFilterExternal ?? statusFilter;
  const effectivePartnerId = fixedPartnerId ?? providerFilter;

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ kind });
    if (q.trim()) params.set("q", q.trim());
    if (effectivePartnerId) params.set("partnerId", effectivePartnerId);
    if (effectiveStatus && effectiveStatus !== "ALL") params.set("status", effectiveStatus);

    try {
      const response = await fetch(`/api/admin/partners/ledger?${params.toString()}`);
      const payload = await response.json();
      setLoading(false);
      if (!response.ok) {
        setError(payload.error || `Unable to load ${copy.title.toLowerCase()}.`);
        return;
      }
      setError("");
      setRows(payload.rows || []);
      setProviders(payload.providers || []);
      setTotalCount(payload.totalCount ?? (payload.rows?.length || 0));
      const mergedStatuses = Array.from(new Set([...copy.defaultStatuses, ...(payload.statuses || [])]));
      setStatuses(mergedStatuses);
      onStatusCounts?.(payload.statusCounts || {}, payload.totalCount ?? 0, mergedStatuses);
    } catch {
      setLoading(false);
      setError(`Unable to load ${copy.title.toLowerCase()}.`);
    }
  }, [kind, q, effectivePartnerId, effectiveStatus, copy.title, copy.defaultStatuses, onStatusCounts]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void load();
    }, 150);
    return () => clearTimeout(timer);
  }, [load]);

  useEffect(() => {
    if (!selected) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const summary = useMemo(() => {
    const totalAmount = rows.reduce((sum, r) => sum + (r.amount || 0), 0);
    const settled = rows.filter((r) => ["PAID", "CONFIRMED", "COMPLETED"].includes(r.status)).length;
    const pending = rows.filter((r) => ["PENDING", "IN_EXECUTION"].includes(r.status)).length;
    return { totalAmount, settled, pending };
  }, [rows]);

  const hasFilters = Boolean(q.trim() || (!fixedPartnerId && providerFilter) || effectiveStatus !== "ALL");

  const headings =
    kind === "payments"
      ? [...(!fixedPartnerId ? ["Provider"] : []), "Transaction / Invoice", "Order & Listing", "Amount", "Method", "Status", "Actions"]
      : kind === "invoices"
        ? ["Invoice #", ...(!fixedPartnerId ? ["Provider"] : []), "Order & Listing", "Advertiser", "Amount", "Status", "Actions"]
        : ["Order & Campaign", ...(!fixedPartnerId ? ["Provider"] : []), "Channel / Source", "Dates", "Amount", "Status", "Actions"];

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className={`${cardClass} p-4`}>
          <p className="font-label text-caption text-on-surface-muted">Visible {copy.title}</p>
          <p className="font-display text-headline-md mt-1 tabular-nums">{rows.length}</p>
        </div>
        <div className={`${cardClass} p-4`}>
          <p className="font-label text-caption text-on-surface-muted">Total Value</p>
          <p className="font-display text-headline-md mt-1 tabular-nums">{inr(summary.totalAmount)}</p>
        </div>
        <div className={`${cardClass} p-4`}>
          <p className="font-label text-caption text-on-surface-muted">
            {kind === "orders" ? "Confirmed / Completed" : "Paid / Settled"}
          </p>
          <p className="font-display text-headline-md mt-1 tabular-nums">{summary.settled}</p>
        </div>
        <div className={`${cardClass} p-4`}>
          <p className="font-label text-caption text-on-surface-muted">Pending / In Progress</p>
          <p className="font-display text-headline-md mt-1 tabular-nums">{summary.pending}</p>
        </div>
      </div>

      <section className={`${cardClass} p-4 flex flex-wrap gap-3 items-end`}>
        <label className="space-y-1 min-w-[240px] flex-1">
          <span className="font-label text-label-sm text-on-surface-muted">Search</span>
          <input
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="Search order, listing, provider, advertiser, invoice # or transaction..."
            className={fieldClass}
          />
        </label>

        <label className="space-y-1 min-w-[170px]">
          <span className="font-label text-label-sm text-on-surface-muted">Status</span>
          <select
            value={effectiveStatus}
            onChange={(event) => {
              const next = event.target.value;
              if (onStatusChange) onStatusChange(next);
              else setStatusFilter(next);
            }}
            className={fieldClass}
          >
            <option value="ALL">All Statuses</option>
            {statuses.map((st) => (
              <option key={st} value={st}>
                {statusLabel(st)}
              </option>
            ))}
          </select>
        </label>

        {!fixedPartnerId ? (
          <label className="space-y-1 min-w-[210px]">
            <span className="font-label text-label-sm text-on-surface-muted">Service Provider / Partner</span>
            <select
              value={providerFilter}
              onChange={(event) => setProviderFilter(event.target.value)}
              className={fieldClass}
            >
              <option value="">All Providers ({providers.length})</option>
              {providers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.companyName}{p.partnerCode ? ` (${p.partnerCode})` : ""}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        <div className="flex items-center gap-2">
          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setQ("");
                if (!fixedPartnerId) setProviderFilter("");
                if (onStatusChange) onStatusChange("ALL");
                else setStatusFilter("ALL");
              }}
              className={btnSecondary}
            >
              Clear Filters
            </button>
          ) : null}
          <span className="font-body text-body-sm text-on-surface-muted whitespace-nowrap">
            Showing {rows.length} of {totalCount}
          </span>
        </div>
      </section>

      {error ? <p className="text-danger font-body text-body-sm">{error}</p> : null}

      <section className={`${cardClass} overflow-hidden`}>
        {partnerName ? (
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <span className="font-label text-label-lg">{copy.title} for {partnerName}</span>
            <span className="font-body text-body-sm text-on-surface-muted">{rows.length} record{rows.length === 1 ? "" : "s"}</span>
          </div>
        ) : null}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-subtle border-b border-border">
                {headings.map((heading) => (
                  <th key={heading} className={tableHeadClass}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {loading ? (
                <tr>
                  <td colSpan={headings.length} className="px-4 py-8 text-on-surface-muted">
                    Loading {copy.title.toLowerCase()}…
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={headings.length} className="px-4 py-8 text-on-surface-muted">
                    No {copy.title.toLowerCase()} match the selected filters.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id} className="hover:bg-surface-subtle/50 transition-colors">
                    {kind === "invoices" ? (
                      <td className="px-4 py-3 whitespace-nowrap">
                        <p className="font-label text-label-md">{row.invoiceNumber}</p>
                        <p className="font-body text-caption text-on-surface-muted">{fmtDate(row.invoiceIssuedAt || row.createdAt)}</p>
                      </td>
                    ) : null}

                    {kind === "orders" ? (
                      <td className="px-4 py-3">
                        <p className="font-label text-label-md">{row.booking}</p>
                        <p className="font-body text-body-sm text-on-surface-muted">{row.listing}</p>
                        <p className="font-body text-caption text-on-surface-muted">
                          #{row.bookingId.slice(-8).toUpperCase()} · {row.advertiser}
                        </p>
                      </td>
                    ) : null}

                    {!fixedPartnerId ? (
                      <td className="px-4 py-3">
                        <p className="font-label text-label-md">{row.partner}</p>
                        <p className="font-body text-caption text-on-surface-muted">
                          {row.partnerCode || "Partner"}{row.partnerCity ? ` · ${row.partnerCity}` : ""}
                        </p>
                      </td>
                    ) : null}

                    {kind === "payments" ? (
                      <td className="px-4 py-3 whitespace-nowrap">
                        <p className="font-label text-label-md">{row.transactionId || "—"}</p>
                        <p className="font-body text-caption text-on-surface-muted">
                          {row.invoiceNumber} · {fmtDate(row.paidAt || row.createdAt)}
                        </p>
                      </td>
                    ) : null}

                    {kind !== "orders" ? (
                      <td className="px-4 py-3">
                        <p className="font-label text-label-md">{row.booking}</p>
                        <p className="font-body text-body-sm text-on-surface-muted">{row.listing}</p>
                      </td>
                    ) : null}

                    {kind === "invoices" ? (
                      <td className="px-4 py-3">
                        <p className="font-body text-body-sm">{row.advertiser}</p>
                        <p className="font-body text-caption text-on-surface-muted">{row.advertiserEmail}</p>
                      </td>
                    ) : null}

                    {kind === "orders" ? (
                      <td className="px-4 py-3">
                        <p className="font-body text-body-sm">{channelLabel(row.channel)}</p>
                        <p className="font-body text-caption text-on-surface-muted">
                          {sourceLabel(row.source)}{row.agent ? ` · ${row.agent}` : ""}
                        </p>
                      </td>
                    ) : null}

                    {kind === "orders" ? (
                      <td className="px-4 py-3 whitespace-nowrap font-body text-body-sm">
                        <p>{fmtDate(row.startDate)}</p>
                        <p className="text-caption text-on-surface-muted">to {fmtDate(row.endDate)}</p>
                      </td>
                    ) : null}

                    <td className="px-4 py-3 whitespace-nowrap tabular-nums">
                      <p className="font-label text-label-md">{inr(row.amount)}</p>
                      <p className="font-body text-caption text-on-surface-muted">GST {inr(row.gstAmount)}</p>
                    </td>

                    {kind === "payments" ? (
                      <td className="px-4 py-3 whitespace-nowrap font-body text-body-sm">{row.method || "—"}</td>
                    ) : null}

                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={statusChip(row.status)}>{statusLabel(row.status)}</span>
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="inline-flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelected(row)}
                          className={btnTablePrimary}
                        >
                          View Details
                        </button>
                        <a
                          href={`/api/invoices/${row.bookingId}?download=1`}
                          className={btnTable}
                          title={`Download invoice ${row.invoiceNumber}`}
                        >
                          Download Invoice
                        </a>
                        {!fixedPartnerId ? (
                          <a href={`/admin/providers/${row.partnerId}?tab=${copy.tab}`} className={btnTable}>
                            Partner
                          </a>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selected ? (
        <div
          className="fixed inset-0 z-50 bg-sidebar-bg/60 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${copy.singular} details`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="bg-surface border border-border rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex items-start justify-between gap-4 bg-surface-subtle">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-label text-caption uppercase tracking-wider text-on-surface-muted">
                    {copy.singular} Details · #{selected.bookingId.slice(-8).toUpperCase()}
                  </span>
                  <span className={statusChip(selected.orderStatus)}>Order: {statusLabel(selected.orderStatus)}</span>
                  <span className={statusChip(selected.paymentStatus)}>Payment: {statusLabel(selected.paymentStatus)}</span>
                </div>
                <h2 className="font-headline text-headline-md mt-1">{selected.booking}</h2>
                <p className="font-body text-body-sm text-on-surface-muted">
                  Invoice {selected.invoiceNumber} · Created {fmtDate(selected.createdAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close details"
                className="w-9 h-9 rounded-lg hover:bg-surface inline-flex items-center justify-center text-on-surface"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="md:col-span-2 border border-border rounded-lg p-4 flex flex-col sm:flex-row gap-4 bg-surface">
                  {selected.listingImage ? (
                    <img
                      src={selected.listingImage}
                      alt={selected.listing}
                      className="w-full sm:w-32 h-28 object-cover rounded-md border border-border shrink-0"
                    />
                  ) : null}
                  <div className="space-y-1 min-w-0">
                    <p className="font-label text-caption uppercase tracking-wider text-on-surface-muted">Media Inventory</p>
                    <p className="font-title text-title-md">{selected.listing}</p>
                    <p className="font-body text-body-sm text-on-surface-muted">
                      {selected.listingCategory ? `${selected.listingCategory} · ` : ""}
                      {selected.listingArea}, {selected.listingCity}
                    </p>
                    <p className="font-body text-caption text-on-surface-muted">
                      Dimensions: {selected.listingDimensions} · Illumination: {selected.listingIllumination}
                    </p>
                    <p className="font-body text-caption text-on-surface-muted">
                      Campaign Dates: <strong className="text-on-surface">{fmtDate(selected.startDate)}</strong> to{" "}
                      <strong className="text-on-surface">{fmtDate(selected.endDate)}</strong> · Site Proofs: {selected.proofCount}
                    </p>
                  </div>
                </div>

                <div className="border border-border rounded-lg p-4 space-y-1.5 bg-surface-subtle/40">
                  <p className="font-label text-caption uppercase tracking-wider text-on-surface-muted">Channel Attribution</p>
                  <p className="font-label text-label-md">{channelLabel(selected.channel)}</p>
                  <p className="font-body text-body-sm text-on-surface-muted">Source: {sourceLabel(selected.source)}</p>
                  {selected.agent ? (
                    <p className="font-body text-body-sm">
                      Agent: <strong>{selected.agent}</strong> {selected.agentCode ? `(${selected.agentCode})` : ""}
                    </p>
                  ) : (
                    <p className="font-body text-caption text-on-surface-muted">Direct / non-agent order</p>
                  )}
                  {selected.brandName ? (
                    <p className="font-body text-body-sm">Brand: <strong>{selected.brandName}</strong></p>
                  ) : null}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="border border-border rounded-lg p-4 space-y-1">
                  <p className="font-label text-caption uppercase tracking-wider text-on-surface-muted">Service Provider / Channel Partner</p>
                  <p className="font-title text-title-md">{selected.partner}</p>
                  <p className="font-body text-body-sm text-on-surface-muted">Partner Code: {selected.partnerCode || "—"}</p>
                  <p className="font-body text-body-sm text-on-surface-muted">GSTIN: {selected.partnerGst || "—"}</p>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    {[selected.partnerAddress, selected.partnerCity].filter(Boolean).join(", ") || "—"}
                  </p>
                </div>
                <div className="border border-border rounded-lg p-4 space-y-1">
                  <p className="font-label text-caption uppercase tracking-wider text-on-surface-muted">Advertiser / Customer</p>
                  <p className="font-title text-title-md">{selected.advertiser}</p>
                  <p className="font-body text-body-sm text-on-surface-muted">Email: {selected.advertiserEmail}</p>
                  <p className="font-body text-body-sm text-on-surface-muted">Phone: {selected.advertiserPhone || "—"}</p>
                  <p className="font-body text-body-sm text-on-surface-muted">Invoice #: {selected.invoiceNumber}</p>
                </div>
              </div>

              <div className="border border-border rounded-lg overflow-hidden">
                <div className="px-4 py-2.5 bg-surface-subtle border-b border-border font-label text-label-md">
                  Financial &amp; Commission Breakdown
                </div>
                <div className="grid sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-border">
                  <div className="p-3.5">
                    <p className="font-label text-caption text-on-surface-muted">Subtotal</p>
                    <p className="font-title text-title-md tabular-nums mt-0.5">{inr(selected.subtotal)}</p>
                  </div>
                  <div className="p-3.5">
                    <p className="font-label text-caption text-on-surface-muted">GST</p>
                    <p className="font-title text-title-md tabular-nums mt-0.5">{inr(selected.gstAmount)}</p>
                  </div>
                  <div className="p-3.5 bg-adpinz-yellow-soft/40">
                    <p className="font-label text-caption text-on-surface-muted">Grand Total</p>
                    <p className="font-title text-title-md tabular-nums mt-0.5">{inr(selected.totalAmount)}</p>
                  </div>
                  <div className="p-3.5">
                    <p className="font-label text-caption text-on-surface-muted">
                      Commission ({selected.commissionRate}%)
                    </p>
                    <p className="font-title text-title-md tabular-nums mt-0.5">{inr(selected.commissionAmount)}</p>
                  </div>
                  <div className="p-3.5">
                    <p className="font-label text-caption text-on-surface-muted">Net Partner Payout</p>
                    <p className="font-title text-title-md tabular-nums mt-0.5">{inr(selected.netPartnerPayout)}</p>
                  </div>
                </div>
              </div>

              <div className="border border-border rounded-lg overflow-hidden">
                <div className="px-4 py-2.5 bg-surface-subtle border-b border-border font-label text-label-md">
                  Payment Transactions ({selected.payments.length})
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-border text-caption text-on-surface-muted">
                        <th className="px-4 py-2.5 font-label">Transaction ID</th>
                        <th className="px-4 py-2.5 font-label">Method</th>
                        <th className="px-4 py-2.5 font-label">Paid / Recorded Date</th>
                        <th className="px-4 py-2.5 font-label">Status</th>
                        <th className="px-4 py-2.5 font-label text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {selected.payments.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-4 py-4 text-body-sm text-on-surface-muted">
                            No payment transactions recorded yet.
                          </td>
                        </tr>
                      ) : (
                        selected.payments.map((payment) => (
                          <tr key={payment.id}>
                            <td className="px-4 py-2.5 font-label text-label-sm">{payment.transactionId}</td>
                            <td className="px-4 py-2.5 font-body text-body-sm">{payment.method}</td>
                            <td className="px-4 py-2.5 font-body text-body-sm">{fmtDate(payment.paidAt || payment.createdAt)}</td>
                            <td className="px-4 py-2.5"><span className={statusChip(payment.status)}>{statusLabel(payment.status)}</span></td>
                            <td className="px-4 py-2.5 font-label text-label-sm text-right tabular-nums">{inr(payment.amount)}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-border bg-surface-subtle flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {!fixedPartnerId ? (
                  <a href={`/admin/providers/${selected.partnerId}?tab=${copy.tab}`} className={btnSecondary}>
                    View Service Provider
                  </a>
                ) : null}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`/api/invoices/${selected.bookingId}`}
                  target="_blank"
                  rel="noreferrer"
                  className={btnSecondary}
                >
                  View PDF
                </a>
                <a
                  href={`/api/invoices/${selected.bookingId}?download=1`}
                  className={btnPrimary}
                >
                  Download Invoice (PDF)
                </a>
                <button type="button" onClick={() => setSelected(null)} className={btnSecondary}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function PartnerLedgerPage({ kind }: { kind: LedgerKind }) {
  const copy = COPY[kind];
  const [activeStatus, setActiveStatus] = useState("ALL");
  const [statusCounts, setStatusCounts] = useState<Record<string, number>>({});
  const [totalCount, setTotalCount] = useState(0);
  const [statuses, setStatuses] = useState<string[]>(copy.defaultStatuses);

  useEffect(() => {
    setActiveStatus("ALL");
    setStatuses(copy.defaultStatuses);
  }, [kind, copy.defaultStatuses]);

  const handleCounts = useCallback((counts: Record<string, number>, total: number, mergedStatuses: string[]) => {
    setStatusCounts(counts);
    setTotalCount(total);
    setStatuses(mergedStatuses);
  }, []);

  const navItems = useMemo(
    () => [
      { id: "ALL", label: `All ${copy.title}`, badge: totalCount },
      ...statuses.map((st) => ({
        id: st,
        label: statusLabel(st),
        badge: statusCounts[st] || 0,
      })),
    ],
    [copy.title, totalCount, statuses, statusCounts]
  );

  return (
    <ScreenPage>
      <AdminChrome
        title={copy.title}
        secondaryNav={
          <SecondaryNav
            items={navItems}
            active={activeStatus}
            onChange={(id) => setActiveStatus(id)}
          />
        }
      >
        <PartnerBanner title={copy.title} subtitle={copy.subtitle} />
        <PartnerLedgerPanel
          kind={kind}
          statusFilterExternal={activeStatus}
          onStatusChange={setActiveStatus}
          onStatusCounts={handleCounts}
        />
      </AdminChrome>
    </ScreenPage>
  );
}
