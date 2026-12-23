"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { PartnerChrome } from "@/components/portal/PartnerChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { statusChip } from "@/components/portal/AdminChrome";
import { SecondaryNav } from "@/components/portal/SecondaryNav";
import { cardClass, tableHeadClass } from "@/components/portal/buttons";
import { inr } from "@/lib/format";

export default function PartnerAgentDetailPage() {
  const params = useParams<{ id: string }>();
  const [tab, setTab] = useState("Overview");
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    void fetch(`/api/provider/agents/${params.id}`)
      .then((response) => response.json())
      .then((payload) => {
        if (payload.agent) setData(payload);
      });
  }, [params.id]);

  if (!data) {
    return (
      <ScreenPage>
        <PartnerChrome title="Agent">
          <p className="font-body text-body-sm text-on-surface-muted">Loading Agent…</p>
        </PartnerChrome>
      </ScreenPage>
    );
  }

  return (
    <ScreenPage>
      <PartnerChrome
        title={data.agent.name}
        subtitle={data.agent.agentCode}
        secondaryNav={
          <SecondaryNav
            title="Agent"
            active={tab}
            onChange={setTab}
            items={[
              { id: "Overview", label: "Overview", icon: "dashboard" },
              { id: "Bookings", label: "Bookings", icon: "event_available" },
              { id: "Activity", label: "Activity", icon: "history" },
            ]}
          />
        }
      >
        {tab === "Overview" ? (
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              ["Agent Code", data.agent.agentCode],
              ["Email", data.agent.email],
              ["Mobile", data.agent.phone || "—"],
              ["Relationship Status", data.relationship.status],
              ["Joined Date", data.relationship.invitedAt.slice(0, 10)],
              ["Last Activity", data.agent.lastActivity ? data.agent.lastActivity.slice(0, 10) : "—"],
              ["Total Bookings", data.stats.bookings],
              ["Upcoming Bookings", data.stats.upcoming],
              ["Completed Bookings", data.stats.completed],
            ].map(([label, value]) => (
              <article key={String(label)} className={`${cardClass} p-4`}>
                <p className="font-label text-label-sm text-on-surface-muted">{label}</p>
                <p className="font-label text-label-lg mt-1">{label === "Relationship Status" ? <span className={statusChip(String(value))}>{value}</span> : value}</p>
              </article>
            ))}
          </section>
        ) : null}
        {tab === "Bookings" ? (
          <div className={`${cardClass} overflow-hidden`}>
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-subtle">
                  {["Campaign", "Listing", "Status", "Amount"].map((heading) => (
                    <th key={heading} className={tableHeadClass}>{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.bookings.map((booking: any) => (
                  <tr key={booking.id} className="border-t border-border">
                    <td className="px-4 py-3">{booking.campaignName}</td>
                    <td className="px-4 py-3">{booking.listingTitle}</td>
                    <td className="px-4 py-3"><span className={statusChip(booking.status)}>{booking.status}</span></td>
                    <td className="px-4 py-3">{inr(booking.totalAmount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {tab === "Activity" ? (
          <section className={`${cardClass} p-5 space-y-2`}>
            {data.activity.map((item: any) => (
              <p key={item.id} className="font-body text-body-sm text-on-surface-muted">{item.createdAt.slice(0, 10)} · {item.action} {item.detail}</p>
            ))}
          </section>
        ) : null}
      </PartnerChrome>
    </ScreenPage>
  );
}
