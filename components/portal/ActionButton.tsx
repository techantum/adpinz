"use client";

import { useRouter } from "next/navigation";

export function ActionButton({
  label,
  endpoint = "/api/admin",
  method = "POST",
  payload,
}: {
  label: string;
  endpoint?: string;
  method?: "POST" | "PATCH";
  payload: Record<string, unknown>;
}) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        await fetch(endpoint, {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        router.refresh();
      }}
      className="h-8 rounded bg-adpinz-yellow px-3 font-button text-label-sm text-on-adpinz-yellow"
    >
      {label}
    </button>
  );
}
