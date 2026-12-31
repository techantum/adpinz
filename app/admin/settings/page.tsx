import { Suspense } from "react";
import { AdminSettingsManager } from "@/components/admin/AdminSettingsManager";

export default function Page() {
  return (
    <Suspense fallback={<div className="p-8 text-on-surface-muted">Loading settings…</div>}>
      <AdminSettingsManager />
    </Suspense>
  );
}
