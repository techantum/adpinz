"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminChrome, statusChip } from "@/components/portal/AdminChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { btnTable, btnTablePrimary, cardClass, fieldClass, tableHeadClass } from "@/components/portal/buttons";

type Agent = {
  id: string;
  agentCode: string;
  slug: string;
  dashboardUrl: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  status: string;
  createdAt: string;
  bookings: number;
  partnerCount: number;
  activePartners: number;
  partners: { partner: string; status: string }[];
};

export default function AdminAgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [statusOptions, setStatusOptions] = useState<{ id: string; label: string; value: string }[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [partner, setPartner] = useState("all");

  async function load() {
    const response = await fetch("/api/admin/agents");
    const payload = await response.json();
    if (response.ok) setAgents(payload.agents || []);
  }

  useEffect(() => {
    void load();
    void fetch("/api/public/master-data?groups=agent_status")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.byGroup?.agent_status) setStatusOptions(data.byGroup.agent_status);
      })
      .catch(() => null);
  }, []);

  async function setAgentStatus(id: string, next: string) {
    await fetch("/api/admin/agents", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: next }),
    });
    await load();
  }

  const partners = useMemo(() => Array.from(new Set(agents.flatMap((agent) => agent.partners.map((item) => item.partner)))), [agents]);
  const filtered = agents.filter((agent) => {
    const hay = `${agent.agentCode} ${agent.name} ${agent.email} ${agent.phone} ${agent.city}`.toLowerCase();
    const matchesQuery = !query || hay.includes(query.toLowerCase());
    const matchesStatus = status === "all" || agent.status === status;
    const matchesPartner = partner === "all" || agent.partners.some((item) => item.partner === partner);
    return matchesQuery && matchesStatus && matchesPartner;
  });

  return (
    <ScreenPage>
      <AdminChrome title="Agents">
        <p className="font-body text-body-md text-on-surface-muted">Cross-platform Agent visibility, Partner relationships and account status.</p>
        <div className={`${cardClass} p-4 flex flex-wrap items-center gap-3`}>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Agent" className={`${fieldClass} max-w-sm !w-auto min-w-[240px]`} />
          <select value={partner} onChange={(event) => setPartner(event.target.value)} className={`${fieldClass} !w-auto min-w-[180px]`}>
            <option value="all">All Partners</option>
            {partners.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          <select value={status} onChange={(event) => setStatus(event.target.value)} className={`${fieldClass} !w-auto min-w-[160px]`}>
            <option value="all">All Statuses</option>
            {statusOptions.map((opt) => (
              <option key={opt.id} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div className={`${cardClass} overflow-hidden`}>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-subtle border-b border-border">
                {["Agent Code", "Agent Name", "Email", "Mobile", "Slug", "Dashboard", "Partners", "Active Relationships", "Bookings", "Status", "Actions"].map((heading) => (
                  <th key={heading} className={tableHeadClass}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {filtered.map((agent) => (
                <tr key={agent.id} className="h-16">
                  <td className="px-4 py-3 font-label text-label-md tabular-nums">{agent.agentCode || "—"}</td>
                  <td className="px-4 py-3 font-label text-label-md">{agent.name}</td>
                  <td className="px-4 py-3 font-body text-body-sm">{agent.email}</td>
                  <td className="px-4 py-3 font-body text-body-sm">{agent.phone || "—"}</td>
                  <td className="px-4 py-3 font-body text-body-sm">{agent.slug || "—"}</td>
                  <td className="px-4 py-3 font-body text-body-sm">{agent.dashboardUrl || "—"}</td>
                  <td className="px-4 py-3 tabular-nums">{agent.partnerCount}</td>
                  <td className="px-4 py-3 tabular-nums">{agent.activePartners}</td>
                  <td className="px-4 py-3 tabular-nums">{agent.bookings}</td>
                  <td className="px-4 py-3"><span className={statusChip(agent.status)}>{agent.status}</span></td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <a href={`/admin/agents/${agent.id}`} className={btnTable}>View</a>
                      {agent.status === "SUSPENDED" ? (
                        <button type="button" onClick={() => setAgentStatus(agent.id, "ACTIVE")} className={btnTablePrimary}>Reactivate</button>
                      ) : (
                        <button type="button" onClick={() => setAgentStatus(agent.id, "SUSPENDED")} className={btnTable}>Suspend</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminChrome>
    </ScreenPage>
  );
}
