"use client";

import { FormEvent, useEffect, useState } from "react";

type AgentRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: string;
  invitedAt: string;
  bookings: number;
  lastActivity: string | null;
};

export function AgentsManager() {
  const [agents, setAgents] = useState<AgentRow[]>([]);
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [existing, setExisting] = useState<{ name: string; email: string } | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function load() {
    const response = await fetch("/api/provider/agents");
    const payload = await response.json();
    if (response.ok) setAgents(payload.agents || []);
  }

  useEffect(() => {
    void load();
  }, []);

  async function lookup() {
    setError("");
    setExisting(null);
    const response = await fetch(`/api/provider/agents?email=${encodeURIComponent(email)}`);
    const payload = await response.json();
    if (payload.existing) {
      setExisting(payload.agent);
      setName(payload.agent.name || name);
      setMessage("Existing Adpinz Agent Found");
    } else {
      setMessage("No existing Agent found. A new Agent identity will be created.");
    }
  }

  async function invite(event: FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/provider/agents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, confirmExisting: Boolean(existing) }),
    });
    const payload = await response.json();
    if (payload.existing && !existing) {
      setExisting(payload.agent);
      setMessage(payload.message || "Existing Adpinz Agent Found");
      return;
    }
    if (!response.ok) {
      setError(payload.error || "Unable to invite this Agent.");
      return;
    }
    setName("");
    setEmail("");
    setPhone("");
    setExisting(null);
    setMessage("Invitation sent.");
    await load();
  }

  async function updateStatus(id: string, status: string) {
    await fetch("/api/provider/agents", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    await load();
  }

  const filtered = agents.filter((agent) => `${agent.name} ${agent.email}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="min-h-screen bg-canvas-bg p-6 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-label text-caption text-on-surface-muted">Partner Dashboard</p>
          <h1 className="font-display text-headline-lg">Agents</h1>
        </div>
        <a href="/dashboard" className="h-10 px-4 inline-flex items-center rounded border border-border">Back to dashboard</a>
      </div>

      <form onSubmit={invite} className="rounded-xl border border-border bg-surface p-5 grid md:grid-cols-4 gap-3">
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Agent name" className="h-11 rounded border border-border px-3" required />
        <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" type="email" className="h-11 rounded border border-border px-3" required />
        <input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Mobile" className="h-11 rounded border border-border px-3" />
        <div className="flex gap-2">
          <button type="button" onClick={lookup} className="h-11 px-4 rounded border border-border">Check</button>
          <button className="h-11 px-4 rounded bg-adpinz-yellow font-button text-on-adpinz-yellow">Add Agent</button>
        </div>
        {message ? <p className="md:col-span-4 font-body text-body-sm">{message}{existing ? ` Invite ${existing.name} without creating a duplicate account.` : ""}</p> : null}
        {error ? <p className="md:col-span-4 text-danger">{error}</p> : null}
      </form>

      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Agents" className="h-11 w-full max-w-md rounded border border-border px-3" />

      <div className="rounded-xl border border-border bg-surface overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-surface-subtle">
            <tr>
              {["Agent", "Status", "Joined", "Bookings", "Activity", "Actions"].map((heading) => (
                <th key={heading} className="px-4 py-3 font-label text-label-sm">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((agent) => (
              <tr key={agent.id} className="border-t border-border">
                <td className="px-4 py-3">
                  <p className="font-label text-label-md">{agent.name}</p>
                  <p className="font-body text-caption text-on-surface-muted">{agent.email} {agent.phone}</p>
                </td>
                <td className="px-4 py-3">{agent.status}</td>
                <td className="px-4 py-3">{agent.invitedAt.slice(0, 10)}</td>
                <td className="px-4 py-3">{agent.bookings}</td>
                <td className="px-4 py-3">{agent.lastActivity ? agent.lastActivity.slice(0, 10) : "—"}</td>
                <td className="px-4 py-3 space-x-2">
                  <button type="button" onClick={() => updateStatus(agent.id, "ACTIVE")} className="text-info">Activate</button>
                  <button type="button" onClick={() => updateStatus(agent.id, "INACTIVE")} className="text-info">Deactivate</button>
                  <button type="button" onClick={() => updateStatus(agent.id, "SUSPENDED")} className="text-info">Suspend</button>
                  <button type="button" onClick={() => updateStatus(agent.id, "REMOVED")} className="text-danger">Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
