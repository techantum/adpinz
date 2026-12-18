"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function SettingsForm({ gstRate, defaultCommission }: { gstRate: number; defaultCommission: number }) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "settings",
        gstRate: Number(form.get("gstRate")),
        defaultCommission: Number(form.get("defaultCommission")),
      }),
    });
    setMessage("Settings saved.");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="max-w-lg space-y-3 rounded-md border border-border bg-surface p-5">
      <label className="block space-y-1">
        <span>GST %</span>
        <input name="gstRate" type="number" defaultValue={gstRate} className="h-11 w-full rounded border border-border px-3" />
      </label>
      <label className="block space-y-1">
        <span>Default commission %</span>
        <input name="defaultCommission" type="number" defaultValue={defaultCommission} className="h-11 w-full rounded border border-border px-3" />
      </label>
      <button className="h-10 rounded bg-adpinz-yellow px-4 font-button">Save settings</button>
      {message ? <p>{message}</p> : null}
    </form>
  );
}
