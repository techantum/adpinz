"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AdminChrome, statusChip } from "@/components/portal/AdminChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { btnPrimary, btnSecondary, cardClass, tableHeadClass } from "@/components/portal/buttons";

export default function AdminAgentDetailPage() {
  const params = useParams<{ id: string }>();
  const [data, setData] = useState<any>(null);

  async function load() {
    const response = await fetch(`/api/admin/agents/${params.id}`);
    const payload = await response.json();
    if (response.ok) setData(payload);
  }

  useEffect(() => {
    void load();
  }, [params.id]);

  async function setStatus(status: string) {
    await fetch("/api/admin/agents", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: params.id, status }),
    });
    await load();
  }

  if (!data) {
    return (
      <ScreenPage>
        <AdminChrome title="Agent Profile">
          <p className="font-body text-body-sm text-on-surface-muted">Loading Agent profile…</p>
        </AdminChrome>
      </ScreenPage>
    );
  }

  const agent = data.agent;
  return (
    <ScreenPage>
      <AdminChrome
        title={agent.name}
        action={
          agent.status === "SUSPENDED" ? (
            <button type="button" onClick={() => setStatus("ACTIVE")} className={btnPrimary}>Reactivate</button>
          ) : (
            <button type="button" onClick={() => setStatus("SUSPENDED")} className={btnSecondary}>Suspend globally</button>
          )
        }
      >
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            ["Agent Code", agent.agentCode],
            ["Email", agent.email],
            ["Mobile", agent.phone || "—"],
            ["Account Status", agent.status],
            ["Created", agent.createdAt.slice(0, 10)],
            ["Last Login", agent.lastLogin ? agent.lastLogin.slice(0, 10) : "—"],
          ].map(([label, value]) => (
            <article key={label} className="bg-surface border border-border rounded-md shadow-sm p-4">
              <p className="font-label text-label-sm text-on-surface-muted">{label}</p>
              <p className="font-label text-label-lg mt-1">{label === "Account Status" ? <span className={statusChip(value)}>{value}</span> : value}</p>
            </article>
          ))}
        </section>
        <section className={`${cardClass} overflow-hidden`}>
          <div className="px-4 py-3 border-b border-border font-label text-label-lg">Partner Associations</div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-subtle">
                {["Partner", "Status", "Joined", "Bookings"].map((heading) => (
                  <th key={heading} className={tableHeadClass}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.partners.map((item: any) => (
                <tr key={item.partnerId} className="border-t border-border">
                  <td className="px-4 py-3"><a href={`/admin/providers/${item.partnerId}`} className="text-info">{item.partner}</a></td>
                  <td className="px-4 py-3"><span className={statusChip(item.status)}>{item.status}</span></td>
                  <td className="px-4 py-3">{item.joined.slice(0, 10)}</td>
                  <td className="px-4 py-3">{item.bookings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className={`${cardClass} overflow-hidden`}>
          <div className="px-4 py-3 border-b border-border font-label text-label-lg">Booking History</div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-subtle">
                {["Campaign", "Partner", "Listing", "Status"].map((heading) => (
                  <th key={heading} className={tableHeadClass}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.bookings.map((booking: any) => (
                <tr key={booking.id} className="border-t border-border">
                  <td className="px-4 py-3">{booking.campaignName}</td>
                  <td className="px-4 py-3">{booking.partner}</td>
                  <td className="px-4 py-3">{booking.listingTitle}</td>
                  <td className="px-4 py-3"><span className={statusChip(booking.status)}>{booking.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className={`${cardClass} p-4 space-y-2`}>
          <h2 className="font-label text-label-lg">Activity</h2>
          {data.activity.map((item: any) => (
            <p key={item.id} className="font-body text-body-sm text-on-surface-muted">{item.createdAt.slice(0, 10)} · {item.action} {item.detail}</p>
          ))}
        </section>
      </AdminChrome>
    </ScreenPage>
  );
}
