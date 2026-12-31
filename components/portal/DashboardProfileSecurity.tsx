import { AccountSecurityForm } from "@/components/auth/AccountSecurityForm";
import { statusChip } from "@/components/portal/AdminChrome";
import { cardClass } from "@/components/portal/buttons";

export type AuthActivityRow = {
  id: string;
  action: string;
  detail: string | null;
  createdAt: string;
};

export function DashboardProfileSecurity({
  name,
  email,
  phone,
  phoneVerified,
  roleLabel,
  extraInfo,
  activities,
}: {
  name: string;
  email: string;
  phone: string | null;
  phoneVerified: boolean;
  roleLabel: string;
  extraInfo?: string;
  activities: AuthActivityRow[];
}) {
  return (
    <div className="space-y-6 max-w-4xl">
      <section className={`${cardClass} p-6 flex flex-wrap items-center justify-between gap-4`}>
        <div className="flex items-center gap-4 min-w-0">
          <span className="w-12 h-12 rounded-full bg-sidebar-bg text-adpinz-yellow inline-flex items-center justify-center font-headline text-title-md shrink-0">
            {name.trim().slice(0, 2).toUpperCase() || "AD"}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-headline text-headline-md text-on-surface truncate">{name}</h2>
              <span className={statusChip("ACTIVE")}>{roleLabel}</span>
            </div>
            <p className="font-body text-body-sm text-on-surface-muted truncate">{email}</p>
            {extraInfo ? (
              <p className="font-body text-caption text-on-surface-muted mt-0.5">{extraInfo}</p>
            ) : null}
          </div>
        </div>
        <span className={statusChip(phoneVerified ? "Verified" : "Pending")}>
          {phoneVerified ? "Mobile Verified" : "Mobile Unverified"}
        </span>
      </section>

      <AccountSecurityForm email={email} phone={phone} phoneVerified={phoneVerified} />

      <section className={`${cardClass} p-5 space-y-3`}>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-headline text-headline-md text-on-surface">Authentication Activity</h3>
          <span className="font-label text-caption text-on-surface-muted tabular-nums">
            Last {activities.length} event{activities.length === 1 ? "" : "s"}
          </span>
        </div>
        {activities.length > 0 ? (
          <ul className="divide-y divide-border-subtle">
            {activities.map((item) => (
              <li key={item.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2 font-body text-body-sm">
                <span className="font-label text-label-md text-on-surface">
                  {item.action.replace(/_/g, " ")}
                  {item.detail ? <span className="font-body text-on-surface-muted"> · {item.detail}</span> : null}
                </span>
                <span className="font-body text-caption text-on-surface-muted tabular-nums">
                  {new Date(item.createdAt).toLocaleString("en-IN")}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="font-body text-body-sm text-on-surface-muted">No authentication activity recorded yet.</p>
        )}
      </section>
    </div>
  );
}
