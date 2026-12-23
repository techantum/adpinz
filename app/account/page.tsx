import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/auth";
import { hasAssignedRole } from "@/lib/guards";
import { detectPortal } from "@/lib/portal";
import { AccountSecurityForm } from "@/components/auth/AccountSecurityForm";
import { AuthShell } from "@/components/auth/AuthShell";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function Page() {
  const session = await auth();
  const customer = detectPortal((await headers()).get("host")) === "customer";
  if (!session?.user?.id) redirect(customer ? "/login?next=/profile" : "/login?next=/account");
  if (customer && !(await hasAssignedRole(session.user.id, ["advertiser", "agency"]))) redirect("/access-denied");
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  const activities = await prisma.authActivity.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 12,
  });

  return (
    <AuthShell>
      <div className="w-full max-w-[720px] space-y-6 rounded-xl border border-surface/50 bg-surface/85 p-6 shadow-xl backdrop-blur-md sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-adpinz-yellow/50 bg-adpinz-yellow-soft px-3 py-1 font-label text-caption text-on-adpinz-yellow">
              <span className="material-symbols-outlined text-[14px]">lock</span>
              Account Security
            </span>
            <h1 className="font-display text-headline-lg text-on-surface">Account & Security</h1>
            <p className="font-body text-body-md text-on-surface">Manage login email, mobile verification, and recent authentication activity.</p>
          </div>
          <Link href="/" className="inline-flex h-9 items-center rounded border border-border px-3 font-label text-label-md text-on-surface hover:bg-surface-subtle">
            Back
          </Link>
        </div>
        <AccountSecurityForm email={user?.email || ""} phone={user?.phone || null} phoneVerified={Boolean(user?.phoneVerifiedAt)} />
        <section className="space-y-3 rounded-xl border border-border bg-surface/90 p-5">
          <h2 className="font-headline text-headline-md text-on-surface">Authentication activity</h2>
          <ul className="space-y-2">
            {activities.length ? (
              activities.map((item) => (
                <li key={item.id} className="font-body text-body-sm text-on-surface-muted">
                  {item.createdAt.toLocaleString()} · {item.action}
                  {item.detail ? ` · ${item.detail}` : ""}
                </li>
              ))
            ) : (
              <li className="font-body text-body-sm text-on-surface-muted">No authentication activity yet.</li>
            )}
          </ul>
        </section>
      </div>
    </AuthShell>
  );
}
