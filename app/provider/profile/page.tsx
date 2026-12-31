import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { resolveWorkspaceAccess } from "@/lib/workspace";
import { AgentWorkspace } from "@/components/agent/AgentWorkspace";
import { PartnerChrome } from "@/components/portal/PartnerChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { DashboardProfileSecurity } from "@/components/portal/DashboardProfileSecurity";
import { btnSecondary } from "@/components/portal/buttons";

export default async function Page() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/provider/profile");

  const access = await resolveWorkspaceAccess(session.user.id, session.user.providerId);
  if (access?.kind === "agent") return <AgentWorkspace view="profile" />;

  const [user, activities] = await Promise.all([
    db.user.findUnique({ where: { id: session.user.id } }),
    db.authActivity.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      take: 12,
    }),
  ]);

  if (!user) redirect("/login");

  return (
    <ScreenPage>
      <PartnerChrome
        title="My Profile"
        subtitle="Manage your personal login email, mobile verification, and account security."
        action={
          <a href="/provider/business-profile" className={btnSecondary}>
            Business Profile
          </a>
        }
      >
        <DashboardProfileSecurity
          name={user.name || "Partner"}
          email={user.email}
          phone={user.phone || null}
          phoneVerified={Boolean(user.phoneVerifiedAt)}
          roleLabel="Channel Partner"
          extraInfo={access?.partner?.companyName ? `Workspace: ${access.partner.companyName}` : undefined}
          activities={activities.map((a) => ({
            id: a.id,
            action: a.action,
            detail: a.detail,
            createdAt: a.createdAt.toISOString(),
          }))}
        />
      </PartnerChrome>
    </ScreenPage>
  );
}
