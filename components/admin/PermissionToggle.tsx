"use client";

import { useRouter } from "next/navigation";

export function PermissionToggle({
  id,
  field,
  value,
  snapshot,
}: {
  id: string;
  field: "canView" | "canCreate" | "canEdit" | "canDelete";
  value: boolean;
  snapshot: { canView: boolean; canCreate: boolean; canEdit: boolean; canDelete: boolean };
}) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        await fetch("/api/admin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "permission", id, ...snapshot, [field]: !value }),
        });
        router.refresh();
      }}
      className={`rounded px-2 py-1 font-label text-label-sm ${value ? "bg-adpinz-yellow text-on-adpinz-yellow" : "border border-border"}`}
    >
      {value ? "Yes" : "No"}
    </button>
  );
}
