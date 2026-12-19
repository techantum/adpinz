"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { AuthShell } from "@/components/auth/AuthShell";

type Workspace = { id: string; label: string; subtitle: string; roleSlug: string; href: string };

export function WorkspaceForm() {
  const router = useRouter();
  const { update } = useSession();
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/session/roles")
      .then((response) => response.json())
      .then((payload) => setWorkspaces(payload.workspaces || []));
  }, []);

  async function choose(workspace: Workspace) {
    const response = await fetch("/api/session/role", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roleSlug: workspace.roleSlug, workspaceId: workspace.id }),
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.error || "Unable to open this workspace.");
      return;
    }
    await update({ roleSlug: workspace.roleSlug });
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
            <span className="material-symbols-outlined text-[14px]">workspaces</span>
            Workspace Access
          </span>
          <h1 className="font-display text-headline-lg text-on-surface">Choose Workspace</h1>
          <p className="font-body text-body-md text-on-surface">Select the organization you want to work in.</p>
        </div>
        <div className="space-y-3">
          {workspaces.map((workspace) => (
            <button
              key={workspace.id}
              type="button"
              onClick={() => choose(workspace)}
              className="w-full rounded-xl border border-border bg-surface p-4 text-left hover:border-adpinz-yellow hover:bg-adpinz-yellow-soft"
            >
              <p className="font-title text-title-md text-on-surface">{workspace.label}</p>
              <p className="font-body text-body-sm text-on-surface-muted">{workspace.subtitle}</p>
            </button>
          ))}
        </div>
        {error ? <p className="font-body text-body-sm text-danger">{error}</p> : null}
      </div>
    </AuthShell>
  );
}
