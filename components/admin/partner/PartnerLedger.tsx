"use client";

import { useEffect, useState } from "react";
import { AdminChrome, statusChip } from "@/components/portal/AdminChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { PartnerBanner, PartnerListTabs } from "@/components/admin/partner/PartnerBanner";
import { btnPrimary, btnSecondary, btnTable, cardClass, fieldClass, tableHeadClass } from "@/components/portal/buttons";
import { inr } from "@/lib/format";
import { channelLabel, sourceLabel } from "@/lib/codes";

type LedgerKind = "orders" | "invoices" | "payments";

type LedgerRow = {
  id: string;
  partnerId: string;
  partner: string;
  partnerCode: string;
  booking: string;
  listing: string;
  advertiser: string;
  invoiceNumber: string;
  amount: number;
  method: string;
  status: string;
  channel: string;
  source: string;
  agent: string;
};

const COPY: Record<LedgerKind, { title: string; tab: string; subtitle: string }> = {
  orders: { title: "Orders", tab: "Orders", subtitle: "All Partner orders across the marketplace." },
  invoices: { title: "Invoices", tab: "Invoices", subtitle: "All Partner invoices across the marketplace." },
  payments: { title: "Payments", tab: "Payments", subtitle: "All Partner payments across the marketplace." },
};

export function PartnerLedgerPage({ kind }: { kind: LedgerKind }) {
  const copy = COPY[kind];
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<LedgerRow[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function load(query = q) {
    setLoading(true);
    const response = await fetch(`/api/admin/partners/ledger?kind=${kind}&q=${encodeURIComponent(query)}`);
    const payload = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(payload.error || `Unable to load ${copy.title.toLowerCase()}.`);
      return;
    }
    setError("");
    setRows(payload.rows || []);
  }

  useEffect(() => {
    void load("");
  }, [kind]);

  const headings =
    kind === "payments"
      ? ["Partner", "Booking", "Amount", "Method", "Status", "Actions"]
      : kind === "invoices"
        ? ["Invoice", "Partner", "Booking", "Amount", "Status", "Actions"]
        : ["Partner", "Booking", "Channel", "Source", "Amount", "Status", "Actions"];

  return (
    <ScreenPage>
      <AdminChrome title={copy.title} secondaryNav={<PartnerListTabs active={copy.tab} />}>
        <p className="font-body text-body-sm text-on-surface-muted">
          <a href="/admin/providers" className="text-info">Partners</a> › {copy.title}
        </p>
        <PartnerBanner title={copy.title} subtitle={copy.subtitle} />
        <section className={`${cardClass} p-4 flex flex-wrap gap-3 items-end`}>
          <label className="space-y-1 min-w-[240px] flex-1">
            <span className="font-label text-label-sm text-on-surface-muted">Search</span>
            <input value={q} onChange={(event) => setQ(event.target.value)} placeholder="Search Partner, booking, listing or invoice..." className={fieldClass} />
          </label>
          <div className="flex gap-2">
            <button type="button" onClick={() => load(q)} className={btnPrimary}>Search</button>
            <button type="button" onClick={() => { setQ(""); void load(""); }} className={btnSecondary}>Reset</button>
          </div>
        </section>
        {error ? <p className="text-danger">{error}</p> : null}
        <section className={`${cardClass} overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-subtle">
                  {headings.map((heading) => (
                    <th key={heading} className={tableHeadClass}>{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={headings.length} className="px-4 py-8 text-on-surface-muted">Loading {copy.title.toLowerCase()}…</td></tr>
                ) : rows.length === 0 ? (
                  <tr><td colSpan={headings.length} className="px-4 py-8 text-on-surface-muted">No {copy.title.toLowerCase()} found.</td></tr>
                ) : rows.map((row) => (
                  <tr key={row.id} className="border-t border-border">
                    {kind === "invoices" ? <td className="px-4 py-3">{row.invoiceNumber}</td> : null}
                    <td className="px-4 py-3">
                      <p className="font-label text-label-md">{row.partner}</p>
                      <p className="font-body text-body-sm text-on-surface-muted">{row.partnerCode}</p>
                    </td>
                    <td className="px-4 py-3">{row.booking}<p className="text-body-sm text-on-surface-muted">{row.listing}</p></td>
                    {kind === "orders" ? <td className="px-4 py-3">{channelLabel(row.channel)}</td> : null}
                    {kind === "orders" ? <td className="px-4 py-3">{sourceLabel(row.source)}</td> : null}
                    {kind === "payments" ? <td className="px-4 py-3">{inr(row.amount)}</td> : <td className="px-4 py-3">{inr(row.amount)}</td>}
                    {kind === "payments" ? <td className="px-4 py-3">{row.method}</td> : null}
                    <td className="px-4 py-3"><span className={statusChip(row.status)}>{row.status}</span></td>
                    <td className="px-4 py-3"><a href={`/admin/providers/${row.partnerId}?tab=${copy.tab}`} className={btnTable}>View Partner</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </AdminChrome>
    </ScreenPage>
  );
}
