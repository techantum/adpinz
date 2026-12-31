import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { AdminChrome } from "@/components/portal/AdminChrome";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { DashboardProfileSecurity } from "@/components/portal/DashboardProfileSecurity";

export default async function AdminProfilePage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/admin/profile");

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
      <AdminChrome title="My Profile">
        <DashboardProfileSecurity
          name={user.name || "Super Admin"}
          email={user.email}
          phone={user.phone || null}
          phoneVerified={Boolean(user.phoneVerifiedAt)}
          roleLabel="Super Admin"
          activities={activities.map((a) => ({
            id: a.id,
            action: a.action,
            detail: a.detail,
            createdAt: a.createdAt.toISOString(),
          }))}
        />
      </AdminChrome>
    </ScreenPage>
  );
}
