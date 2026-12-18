import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { resolvePostAuthPath } from "@/lib/auth-routing";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/admin/dashboard");
  if (session.user.status !== "ACTIVE") redirect("/account/status");
  if (session.user.roleSlug !== "superadmin") redirect(await resolvePostAuthPath(session.user.id));
  return children;
}
