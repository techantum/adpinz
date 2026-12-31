"use client";

import { FormEvent, useState } from "react";
import { PartnerChrome } from "@/components/portal/PartnerChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { btnPrimary, btnSecondary, cardClass, fieldClass } from "@/components/portal/buttons";

export default function AddAgentPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [slug, setSlug] = useState("");
  const [loginEnabled, setLoginEnabled] = useState(true);
  const [created, setCreated] = useState<{ name: string; agentCode?: string; email: string; slug: string; loginUrl: string; dashboardUrl: string; partnerName: string } | null>(null);
  const [existing, setExisting] = useState<{ agentCode?: string; slug?: string; name: string; email: string; phone?: string } | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function lookup() {
    if (!email && !phone) return;
    const params = new URLSearchParams();
    if (email) params.set("email", email);
    if (phone) params.set("phone", phone);
    const response = await fetch(`/api/provider/agents?${params.toString()}`);
    const payload = await response.json();
    if (payload.existing) {
      setExisting(payload.agent);
      setName(payload.agent.name || name);
      setEmail(payload.agent.email || email);
      setPhone(payload.agent.phone || phone);
      setMessage("Existing Adpinz Agent Found");
    } else {
      setExisting(null);
      setMessage("No existing Agent found. A new Agent identity will be created.");
    }
  }

  async function invite(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const response = await fetch("/api/provider/agents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, company, city, notes, slug, loginEnabled, confirmExisting: Boolean(existing) }),
    });
    const payload = await response.json();
    setBusy(false);
    if (payload.existing && !existing) {
      setExisting(payload.agent);
      setMessage(payload.message || "Existing Adpinz Agent Found");
      return;
    }
    if (!response.ok) {
      setError(payload.error || "Unable to invite this Agent.");
      return;
    }
    setCreated(payload.agent);
  }

  return (
    <ScreenPage>
      <PartnerChrome title="Add Agent" subtitle="Invite an Agent to this Partner workspace.">
        <form onSubmit={invite} className="space-y-6">
          <section className={`${cardClass} p-5 grid md:grid-cols-2 gap-4`}>
            <h2 className="md:col-span-2 font-label text-label-lg">Agent Details</h2>
            <label className="space-y-1"><span className="font-label text-label-sm">Agent Name</span><input required value={name} onChange={(event) => setName(event.target.value)} className={fieldClass} /></label>
            <label className="space-y-1"><span className="font-label text-label-sm">Email Address</span><input required type="email" value={email} onBlur={lookup} onChange={(event) => setEmail(event.target.value)} className={fieldClass} /></label>
            <label className="space-y-1"><span className="font-label text-label-sm">Mobile Number</span><input value={phone} onBlur={lookup} onChange={(event) => setPhone(event.target.value)} className={fieldClass} /></label>
            <label className="space-y-1"><span className="font-label text-label-sm">Company Name</span><input value={company} onChange={(event) => setCompany(event.target.value)} className={fieldClass} /></label>
            <label className="space-y-1"><span className="font-label text-label-sm">Location</span><input value={city} onChange={(event) => setCity(event.target.value)} className={fieldClass} /></label>
            <label className="space-y-1"><span className="font-label text-label-sm">Agent Slug</span><input value={slug} onChange={(event) => setSlug(event.target.value)} placeholder="Auto-generated from Agent name" className={fieldClass} /></label>
            <label className="md:col-span-2 space-y-1"><span className="font-label text-label-sm">Notes</span><textarea value={notes} onChange={(event) => setNotes(event.target.value)} className="min-h-24 w-full rounded border border-border bg-surface px-3 py-2 font-body text-body-sm" /></label>
          </section>
          {existing ? (
            <section className="bg-adpinz-yellow-soft border border-adpinz-yellow-tint rounded-md p-5 space-y-2">
              <h2 className="font-label text-label-lg">Existing Adpinz Agent Found</h2>
              <p className="font-body text-body-sm">{existing.name} · {existing.email} · {existing.phone || "—"} · {existing.agentCode || "Agent"}</p>
              <p className="font-body text-body-sm text-on-surface-muted">Assign this existing Agent to your Partner workspace. Multiple partners can share the same Agent without creating duplicate accounts — your approved listings will appear immediately on their Agent Dashboard.</p>
            </section>
          ) : null}
          <section className={`${cardClass} p-5 space-y-2`}>
            <h2 className="font-label text-label-lg">Login Access</h2>
            <p className="font-body text-body-sm text-on-surface-muted">The Agent signs in with Email OTP on this Partner login page. Invitation status starts as Invited.</p>
            <label className="inline-flex items-center gap-2 font-body text-body-sm"><input type="checkbox" checked={loginEnabled} onChange={(event) => setLoginEnabled(event.target.checked)} /> Enable login access</label>
          </section>
          {created ? (
            <section className={`${cardClass} p-5 space-y-2`}>
              <h2 className="font-label text-label-lg">Agent login information</h2>
              <p className="font-body text-body-sm">Agent Name: {created.name}</p>
              <p className="font-body text-body-sm">Agent Code: {created.agentCode}</p>
              <p className="font-body text-body-sm">Login Email: {created.email}</p>
              <p className="font-body text-body-sm">Associated Partner: {created.partnerName}</p>
              <p className="font-body text-body-sm">Agent Login URL: {created.loginUrl}</p>
              <p className="font-body text-body-sm">Agent Dashboard URL: {created.dashboardUrl}</p>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={btnSecondary} onClick={() => navigator.clipboard.writeText(created.loginUrl)}>Copy Login Link</button>
                <button type="button" className={btnSecondary} onClick={() => navigator.clipboard.writeText(created.email)}>Copy Login Email</button>
                <a href="/provider/agents" className={btnPrimary}>Back to Agents</a>
              </div>
            </section>
          ) : null}
          {message ? <p className="font-body text-body-sm">{message}</p> : null}
          {error ? <p className="text-danger">{error}</p> : null}
          <div className={`${cardClass} px-5 py-4 flex justify-end gap-3`}>
            <a href="/provider/agents" className={btnSecondary}>Cancel</a>
            <button disabled={busy} className={btnPrimary}>{existing ? "Invite Agent" : "Invite / Add Agent"}</button>
          </div>
        </form>
      </PartnerChrome>
    </ScreenPage>
  );
}
