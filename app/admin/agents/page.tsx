"use client";

import { useEffect, useState } from "react";

type Agent = {
  id: string;
  name: string;
  email: string;
  status: string;
  bookings: number;
  partners: { partner: string; status: string }[];
};

export default function AdminAgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [query, setQuery] = useState("");

  async function load() {
    const response = await fetch("/api/admin/agents");
    const payload = await response.json();
    if (response.ok) setAgents(payload.agents || []);
  }

  useEffect(() => {
    void load();
  }, []);

  async function setStatus(id: string, status: string) {
    await fetch("/api/admin/agents", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    await load();
  }

  const filtered = agents.filter((agent) => `${agent.name} ${agent.email}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="min-h-screen bg-canvas-bg p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-label text-caption text-on-surface-muted">Adpinz Admin</p>
          <h1 className="font-display text-headline-lg">Agent Management</h1>
        </div>
        <a href="/dashboard" className="h-10 px-4 inline-flex items-center rounded border border-border">Dashboard</a>
      </div>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Agents" className="h-11 w-full max-w-md rounded border border-border px-3" />
      <div className="rounded-xl border border-border bg-surface overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-surface-subtle">
            <tr>
              {["Agent", "Partners", "Bookings", "Status", "Actions"].map((heading) => (
                <th key={heading} className="px-4 py-3 font-label text-label-sm">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((agent) => (
              <tr key={agent.id} className="border-t border-border">
                <td className="px-4 py-3">
                  <p className="font-label text-label-md">{agent.name}</p>
                  <p className="font-body text-caption text-on-surface-muted">{agent.email}</p>
                </td>
                <td className="px-4 py-3">
                  {agent.partners.map((item) => `${item.partner} (${item.status})`).join(", ") || "—"}
                </td>
                <td className="px-4 py-3">{agent.bookings}</td>
                <td className="px-4 py-3">{agent.status}</td>
                <td className="px-4 py-3 space-x-2">
                  <button type="button" className="text-info" onClick={() => setStatus(agent.id, "SUSPENDED")}>Suspend globally</button>
                  <button type="button" className="text-info" onClick={() => setStatus(agent.id, "ACTIVE")}>Reactivate</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
