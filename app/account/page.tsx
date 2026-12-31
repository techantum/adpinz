import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";

export default async function AccountRedirectPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const roles = await db.userRole.findMany({
    where: { userId: session.user.id },
    select: { role: { select: { slug: true } } },
  });
  const slugs = new Set(roles.map((r) => r.role.slug));
  const activeRole = session.user.roleSlug || "";

  if (activeRole === "superadmin" || (!activeRole && slugs.has("superadmin"))) {
    redirect("/admin/profile");
  }
  if (
    activeRole === "provider" ||
    activeRole === "agent" ||
    (!activeRole && (slugs.has("provider") || slugs.has("agent")))
  ) {
    redirect("/provider/profile");
  }
  redirect("/campaigns?tab=profile");
}
