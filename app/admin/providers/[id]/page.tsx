"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { AdminChrome, statusChip } from "@/components/portal/AdminChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { PartnerBanner, PartnerTabs } from "@/components/admin/partner/PartnerBanner";
import { PartnerCommissionPanel } from "@/components/admin/partner/PartnerCommission";
import { btnPrimary, btnSecondary, btnTable, cardClass, fieldClass, tableHeadClass } from "@/components/portal/buttons";
import { partnerPortalUrls } from "@/lib/partner-urls";
import { inr } from "@/lib/format";
import { channelLabel, sourceLabel } from "@/lib/codes";

const PARTNER_TABS = ["Partner Details", "Commission", "Orders", "Invoices", "Payments"] as const;

type LedgerRow = {
  id: string;
  booking: string;
  listing: string;
  invoiceNumber: string;
  amount: number;
  method: string;
  status: string;
  channel: string;
  source: string;
};

export default function AdminPartnerDetailPage() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get("tab") || "Partner Details";
  const tab = PARTNER_TABS.includes(requestedTab as (typeof PARTNER_TABS)[number]) ? requestedTab : "Partner Details";
  const [data, setData] = useState<any>(null);
  const [slug, setSlug] = useState("");
  const [host, setHost] = useState("localhost:3001");
  const [ledgerRows, setLedgerRows] = useState<LedgerRow[]>([]);
  const [ledgerLoading, setLedgerLoading] = useState(false);

  async function load() {
    const response = await fetch(`/api/admin/partners/${params.id}`);
    const payload = await response.json();
    if (response.ok) {
      setData(payload);
      setSlug(payload.partner.slug);
    }
  }

  useEffect(() => {
    setHost(window.location.host);
    void load();
  }, [params.id]);

  useEffect(() => {
    if (tab !== "Orders" && tab !== "Invoices" && tab !== "Payments") return;
    const kind = tab.toLowerCase();
    setLedgerLoading(true);
    void fetch(`/api/admin/partners/ledger?kind=${kind}&partnerId=${encodeURIComponent(params.id)}`)
      .then((response) => response.json())
      .then((payload) => setLedgerRows(payload.rows || []))
      .finally(() => setLedgerLoading(false));
  }, [params.id, tab]);

  const urls = useMemo(() => (data ? partnerPortalUrls(data.partner.slug, host) : null), [data, host]);

  async function saveSlug() {
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "provider-slug", id: params.id, slug }),
    });
    await load();
  }

  async function setKyc(status: string) {
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "kyc", id: params.id, status }),
    });
    await load();
  }

  async function setRelationship(relationshipId: string, status: string) {
    await fetch(`/api/admin/partners/${params.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ relationshipId, status }),
    });
    await load();
  }

  if (!data || !urls) {
    return (
      <ScreenPage>
        <AdminChrome title="Partner">
          <p className="font-body text-body-sm text-on-surface-muted">Loading Partner…</p>
        </AdminChrome>
      </ScreenPage>
    );
  }

  const partner = data.partner;
  return (
    <ScreenPage>
      <AdminChrome
        title={partner.companyName}
        action={
          <div className="flex gap-2">
            <a href={`/admin/providers/${partner.id}/edit`} className={btnSecondary}>Edit</a>
            {partner.kycStatus === "APPROVED" ? (
              <button type="button" onClick={() => setKyc("SUSPENDED")} className={btnSecondary}>Disable</button>
            ) : (
              <button type="button" onClick={() => setKyc("APPROVED")} className={btnPrimary}>Enable</button>
            )}
          </div>
        }
        secondaryNav={<PartnerTabs partnerId={partner.id} active={tab} />}
      >
        <p className="font-body text-body-sm text-on-surface-muted">
          <a href="/admin/providers" className="text-info">Partners</a> › {partner.companyName}
        </p>
        <PartnerBanner title={partner.companyName} subtitle="Manage partner details, commission, orders, invoices and payments." />

        {tab === "Partner Details" ? (
          <div className="space-y-6">
            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {[
                ["Total Listings", data.stats.listings],
                ["Available Listings", data.stats.availableListings],
                ["Active Bookings", data.stats.activeBookings],
                ["Total Agents", data.stats.agents],
                ["Active Agents", data.stats.activeAgents],
                ["Revenue / Booking Value", inr(data.stats.revenue)],
                ["Outstanding Payments", inr(data.stats.outstanding)],
              ].map(([label, value]) => (
                <article key={String(label)} className={`${cardClass} p-4`}>
                  <p className="font-label text-label-sm text-on-surface-muted">{label}</p>
                  <p className="font-display text-headline-md mt-1">{value}</p>
                </article>
              ))}
            </section>
            <section className={`${cardClass} p-5 grid md:grid-cols-2 gap-4`}>
              <p className="md:col-span-2"><span className={statusChip(partner.kycStatus)}>{partner.kycStatus}</span> · {partner.partnerCode}</p>
              {[
                ["Partner Code", partner.partnerCode],
                ["Partner Name", partner.companyName],
                ["Contact Person", partner.contactName],
                ["Email Address", partner.email],
                ["Mobile Number", partner.phone || "—"],
                ["GSTIN", partner.gstNumber || "—"],
                ["PAN", partner.panNumber || "—"],
                ["Address", partner.address || "—"],
                ["State", partner.state || "—"],
                ["City", partner.city],
                ["PIN Code", partner.pinCode || "—"],
                ["Services Offered", partner.primaryCategory || "—"],
              ].map(([label, value]) => (
                <div key={label}><p className="font-label text-label-sm text-on-surface-muted">{label}</p><p className="font-label text-label-md">{value}</p></div>
              ))}
              <label className="md:col-span-2 space-y-1">
                <span className="font-label text-label-sm">Partner Slug</span>
                <div className="flex gap-2">
                  <input value={slug} onChange={(event) => setSlug(event.target.value)} className={`${fieldClass} flex-1`} />
                  <button type="button" onClick={saveSlug} className={btnPrimary}>Save slug</button>
                </div>
              </label>
              <div className="md:col-span-2 space-y-2">
                <p className="font-label text-label-md">Partner Landing Page</p>
                <div className="flex flex-wrap gap-2">
                  <input readOnly value={urls.portal} className={`${fieldClass} flex-1 min-w-[220px] bg-surface-subtle`} />
                  <button type="button" onClick={() => navigator.clipboard.writeText(urls.portal)} className={btnSecondary}>Copy</button>
                  <a href={urls.portal} target="_blank" rel="noreferrer" className={btnSecondary}>Open Landing Page</a>
                </div>
                <p className="font-label text-label-md">Partner Login</p>
                <div className="flex flex-wrap gap-2">
                  <input readOnly value={urls.login} className={`${fieldClass} flex-1 min-w-[220px] bg-surface-subtle`} />
                  <button type="button" onClick={() => navigator.clipboard.writeText(urls.login)} className={btnSecondary}>Copy</button>
                  <a href={urls.login} target="_blank" rel="noreferrer" className={btnSecondary}>Open Login Page</a>
                </div>
                <p className="font-label text-label-md">Partner Dashboard</p>
                <div className="flex flex-wrap gap-2">
                  <input readOnly value={urls.dashboard} className={`${fieldClass} flex-1 min-w-[220px] bg-surface-subtle`} />
                  <button type="button" onClick={() => navigator.clipboard.writeText(urls.dashboard)} className={btnSecondary}>Copy</button>
                  <a href={urls.dashboard} target="_blank" rel="noreferrer" className={btnSecondary}>Open Dashboard</a>
                </div>
              </div>
            </section>
            <div className={`${cardClass} overflow-hidden`}>
              <div className="px-4 py-3 border-b border-border font-label text-label-lg">Listings</div>
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-subtle">
                    {["Listing", "City", "Category", "Status"].map((heading) => (
                      <th key={heading} className={tableHeadClass}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.listings.map((listing: any) => (
                    <tr key={listing.id} className="border-t border-border">
                      <td className="px-4 py-3">{listing.title}</td>
                      <td className="px-4 py-3">{listing.city}</td>
                      <td className="px-4 py-3">{listing.category}</td>
                      <td className="px-4 py-3"><span className={statusChip(listing.approvalStatus)}>{listing.approvalStatus}</span></td>
                    </tr>
                  ))}
                  {!data.listings.length ? <tr><td colSpan={4} className="px-4 py-8 text-on-surface-muted">No listings yet for this Partner.</td></tr> : null}
                </tbody>
              </table>
            </div>
            <div className={`${cardClass} overflow-x-auto`}>
              <div className="px-4 py-3 border-b border-border font-label text-label-lg">Agents</div>
              <table className="w-full min-w-[1100px] text-left">
                <thead>
                  <tr className="bg-surface-subtle">
                    {["Agent Name", "Email", "Mobile", "Agent Code", "Relationship Status", "Joined Date", "Total Bookings", "Actions"].map((heading) => (
                      <th key={heading} className={tableHeadClass}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.agents.map((agent: any) => (
                    <tr key={agent.id} className="border-t border-border">
                      <td className="px-4 py-3">{agent.name}</td>
                      <td className="px-4 py-3">{agent.email}</td>
                      <td className="px-4 py-3">{agent.phone || "—"}</td>
                      <td className="px-4 py-3">{agent.agentCode}</td>
                      <td className="px-4 py-3"><span className={statusChip(agent.status)}>{agent.status}</span></td>
                      <td className="px-4 py-3">{agent.invitedAt.slice(0, 10)}</td>
                      <td className="px-4 py-3">{agent.bookings}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <a href={`/admin/agents/${agent.agentId}`} className={btnTable}>View</a>
                          <button type="button" onClick={() => setRelationship(agent.id, "ACTIVE")} className={btnTable}>Activate</button>
                          <button type="button" onClick={() => setRelationship(agent.id, "INACTIVE")} className={btnTable}>Deactivate</button>
                          <button type="button" onClick={() => setRelationship(agent.id, "SUSPENDED")} className={btnTable}>Suspend</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {!data.agents.length ? <tr><td colSpan={8} className="px-4 py-8 text-on-surface-muted">No Agents yet for this Partner.</td></tr> : null}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {tab === "Commission" ? <PartnerCommissionPanel partnerId={partner.id} partnerName={partner.companyName} /> : null}

        {tab === "Orders" || tab === "Invoices" || tab === "Payments" ? (
          <section className={`${cardClass} overflow-hidden`}>
            <div className="px-4 py-3 border-b border-border font-label text-label-lg">{tab} for {partner.companyName}</div>
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-subtle">
                  {(tab === "Payments" ? ["Booking", "Amount", "Method", "Status"] : tab === "Invoices" ? ["Invoice", "Booking", "Amount", "Status"] : ["Booking", "Channel", "Source", "Amount", "Status"]).map((heading) => (
                    <th key={heading} className={tableHeadClass}>{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ledgerLoading ? (
                  <tr><td colSpan={5} className="px-4 py-8 text-on-surface-muted">Loading {tab.toLowerCase()}…</td></tr>
                ) : ledgerRows.map((row) => (
                  <tr key={row.id} className="border-t border-border">
                    {tab === "Invoices" ? <td className="px-4 py-3">{row.invoiceNumber}</td> : null}
                    <td className="px-4 py-3">{row.booking}<p className="text-body-sm text-on-surface-muted">{row.listing}</p></td>
                    {tab === "Orders" ? <td className="px-4 py-3">{channelLabel(row.channel)}</td> : null}
                    {tab === "Orders" ? <td className="px-4 py-3">{sourceLabel(row.source)}</td> : null}
                    <td className="px-4 py-3">{inr(row.amount)}</td>
                    {tab === "Payments" ? <td className="px-4 py-3">{row.method}</td> : null}
                    <td className="px-4 py-3"><span className={statusChip(row.status)}>{row.status}</span></td>
                  </tr>
                ))}
                {!ledgerLoading && !ledgerRows.length ? (
                  <tr><td colSpan={5} className="px-4 py-8 text-on-surface-muted">No {tab.toLowerCase()} yet for {partner.companyName}.</td></tr>
                ) : null}
              </tbody>
            </table>
          </section>
        ) : null}
      </AdminChrome>
    </ScreenPage>
  );
}
