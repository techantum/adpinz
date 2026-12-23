"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/auth/AuthShell";

export default function InvitePage() {
  const router = useRouter();
  const [invitation, setInvitation] = useState<{ companyName: string; roleTitle: string; kind?: string } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/invite")
      .then((response) => response.json())
      .then((payload) => setInvitation(payload.invitation));
  }, []);

  async function accept() {
    setBusy(true);
    const response = await fetch("/api/invite", { method: "POST" });
    const payload = await response.json();
    setBusy(false);
    if (!response.ok) {
      setError(payload.error || "Unable to accept this invitation.");
      return;
    }
    if (String(payload.href || "").startsWith("http")) {
      window.location.href = payload.href;
      return;
    }
    router.push(payload.href);
    router.refresh();
  }

  return (
    <AuthShell>
      <div className="w-full max-w-[460px] space-y-6 rounded-xl border border-surface/50 bg-surface/85 p-6 shadow-xl backdrop-blur-md sm:p-8">
        <div className="space-y-1.5 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-adpinz-yellow/50 bg-adpinz-yellow-soft px-3 py-1 font-label text-caption text-on-adpinz-yellow">
            <span className="material-symbols-outlined text-[14px]">handshake</span>
            {invitation?.kind === "agent" ? "Partner Invitation" : "Team Invitation"}
          </span>
          <h1 className="font-display text-headline-lg text-on-surface">Accept Invitation</h1>
          <p className="font-body text-body-md text-on-surface">
            {invitation
              ? invitation.kind === "agent"
                ? `${invitation.companyName} has invited you to access their Adpinz Partner Workspace.`
                : `Join ${invitation.companyName} as ${invitation.roleTitle}.`
              : "No pending invitation was found for this email."}
          </p>
        </div>
        {invitation ? (
          <button
            type="button"
            onClick={accept}
            disabled={busy}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-adpinz-yellow font-button text-button-md text-on-adpinz-yellow shadow-sm hover:bg-adpinz-yellow-hover"
          >
            {busy ? "Please wait..." : "Accept Invitation"}
          </button>
        ) : null}
        {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}
      </div>
    </AuthShell>
  );
}
