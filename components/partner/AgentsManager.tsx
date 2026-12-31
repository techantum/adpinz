"use client";

import { useEffect, useMemo, useState } from "react";
import { PartnerChrome } from "@/components/portal/PartnerChrome";
import { statusChip } from "@/components/portal/AdminChrome";
import { btnPrimary, btnTable, btnTableDanger, btnTablePrimary, cardClass, fieldClass, tableHeadClass } from "@/components/portal/buttons";
import { inr } from "@/lib/format";

type AgentRow = {
  id: string;
  agentId: string;
  agentCode: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  status: string;
  invitedAt: string;
  bookings: number;
  bookingValue: number;
  lastActivity: string | null;
};

export function AgentsManager() {
  const [agents, setAgents] = useState<AgentRow[]>([]);
  const [statusOptions, setStatusOptions] = useState<{ id: string; label: string; value: string }[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  async function load() {
    const response = await fetch("/api/provider/agents");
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

  async function updateStatus(id: string, next: string) {
    await fetch("/api/provider/agents", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: next }),
    });
    await load();
  }

  async function resendInvitation(agentId: string) {
    await fetch(`/api/provider/agents/${agentId}`, { method: "POST" });
  }

  const filtered = useMemo(
    () =>
      agents.filter((agent) => {
        const hay = `${agent.agentCode} ${agent.name} ${agent.email} ${agent.phone} ${agent.city}`.toLowerCase();
        return (!query || hay.includes(query.toLowerCase())) && (status === "all" || agent.status === status);
      }),
    [agents, query, status]
  );

  return (
    <PartnerChrome
      title="Agents"
      subtitle="Manage your agents, access, bookings and activity."
      action={
        <a href="/provider/agents/new" className={btnPrimary}>
          + Add Agent
        </a>
      }
    >
      <div className={`${cardClass} p-4 flex flex-wrap items-center gap-3`}>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Agent" className={`${fieldClass} max-w-sm !w-auto min-w-[240px]`} />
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
              {["S.No.", "Agent Code", "Agent Name", "Contact Details", "Joined Date", "Total Bookings", "Booking Value", "Status", "Actions"].map((heading) => (
                <th key={heading} className={tableHeadClass}>{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {filtered.map((agent, index) => (
              <tr key={agent.id} className="h-16">
                <td className="px-4 py-3 tabular-nums">{index + 1}</td>
                <td className="px-4 py-3 font-label text-label-md">{agent.agentCode || "—"}</td>
                <td className="px-4 py-3 font-label text-label-md">{agent.name}</td>
                <td className="px-4 py-3">
                  <p className="font-body text-body-sm">{agent.email}</p>
                  <p className="font-body text-caption text-on-surface-muted">{agent.phone || "—"}</p>
                </td>
                <td className="px-4 py-3">{agent.invitedAt.slice(0, 10)}</td>
                <td className="px-4 py-3 tabular-nums">{agent.bookings}</td>
                <td className="px-4 py-3 tabular-nums">{inr(agent.bookingValue || 0)}</td>
                <td className="px-4 py-3"><span className={statusChip(agent.status)}>{agent.status}</span></td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex flex-wrap items-center justify-end gap-2">
                    <a href={`/provider/agents/${agent.agentId}`} className={btnTable}>View</a>
                    <button type="button" onClick={() => resendInvitation(agent.agentId)} className={btnTable}>Resend invitation</button>
                    {agent.status === "ACTIVE" ? (
                      <button type="button" onClick={() => updateStatus(agent.id, "INACTIVE")} className={btnTable}>Disable</button>
                    ) : (
                      <button type="button" onClick={() => updateStatus(agent.id, "ACTIVE")} className={btnTablePrimary}>Enable</button>
                    )}
                    <button type="button" onClick={() => updateStatus(agent.id, "REMOVED")} className={btnTableDanger}>Remove association</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PartnerChrome>
  );
}
