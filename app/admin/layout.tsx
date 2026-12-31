import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { getPublicCms } from "@/lib/cms";
import { AdminWorkspaceShell } from "@/components/portal/AdminWorkspaceShell";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/dashboard");
  if (session.user.status !== "ACTIVE") redirect("/account/status");
  const [adminRole, cms] = await Promise.all([
    db.userRole.findFirst({
      where: { userId: session.user.id, role: { slug: "superadmin" } },
    }),
    getPublicCms(["global"]).catch(() => null),
  ]);
  if (!adminRole) redirect("/access-denied");

  const rawLogo = cms?.branding?.logoDarkPath || cms?.branding?.logoLightPath || "";
  const brandLogo = rawLogo && !rawLogo.startsWith("/images/welcome_skyline") ? rawLogo : "";
  const wordmark = cms?.branding?.config?.wordmark || "adpinz";

  return (
    <div className="workspace-width">
      <AdminWorkspaceShell
        userName={session.user.name || "Super Admin"}
        initialLogo={brandLogo}
        initialWordmark={wordmark}
      >
        {children}
      </AdminWorkspaceShell>
    </div>
  );
}
