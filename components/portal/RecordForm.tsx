"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { MobileGate } from "@/components/auth/MobileGate";
import { goToHref } from "@/lib/portal-href";

export function RecordForm({
  resource,
  fields,
  redirectTo,
  imageField,
  defaults,
  id,
  method = "POST",
}: {
  resource: string;
  fields: {
    name: string;
    label: string;
    type?: string;
    required?: boolean;
    options?: { value: string; label: string }[];
  }[];
  redirectTo: string;
  imageField?: string;
  defaults?: Record<string, string | number | null | undefined>;
  id?: string;
  method?: "POST" | "PATCH";
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [gateOpen, setGateOpen] = useState(false);
  const [pendingPayload, setPendingPayload] = useState<Record<string, unknown> | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload: Record<string, unknown> = { resource, id };
    for (const field of fields) payload[field.name] = form.get(field.name);
    if (imageField) {
      const file = form.get(imageField);
      if (file instanceof File && file.size) {
        const upload = new FormData();
        upload.set("file", file);
        const response = await fetch("/api/upload", { method: "POST", body: upload });
        const data = await response.json();
        if (!response.ok) {
          setError(data.error || "Upload failed");
          return;
        }
        payload[imageField === "image" ? "imagePath" : imageField] = data.path;
      }
    }
    const response = await fetch("/api/provider/records", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      const data = await response.json();
      if (data.code === "STEP_UP_REQUIRED") {
        setPendingPayload(payload);
        setGateOpen(true);
        return;
      }
      setError(data.error || "Save failed");
      return;
    }
    goToHref(redirectTo, router.push);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="grid max-w-2xl gap-3 rounded-md border border-border bg-surface p-5">
      {fields.map((field) => (
        <label key={field.name} className="space-y-1">
          <span className="font-label text-label-md">{field.label}</span>
          {field.options ? (
            <select
              name={field.name}
              required={field.required !== false}
              defaultValue={String(defaults?.[field.name] ?? field.options[0]?.value ?? "")}
              className="h-11 w-full rounded border border-border px-3"
            >
              {field.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              name={field.name}
              type={field.type || "text"}
              required={field.required !== false}
              defaultValue={defaults?.[field.name] == null ? "" : String(defaults[field.name])}
              className="h-11 w-full rounded border border-border px-3"
            />
          )}
        </label>
      ))}
      {imageField ? <ImageUpload label="Upload image" name={imageField} /> : null}
      {error ? <p className="text-danger">{error}</p> : null}
      <button className="h-11 rounded bg-adpinz-yellow font-button text-on-adpinz-yellow">Save</button>
      <MobileGate
        open={gateOpen}
        onClose={() => setGateOpen(false)}
        onVerified={async () => {
          setGateOpen(false);
          if (!pendingPayload) return;
          const retry = await fetch("/api/provider/records", {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(pendingPayload),
          });
          if (retry.ok) {
            goToHref(redirectTo, router.push);
            router.refresh();
          }
        }}
      />
    </form>
  );
}
