import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/dashboard");
  if (session.user.status !== "ACTIVE") redirect("/account/status");
  const adminRole = await prisma.userRole.findFirst({
    where: { userId: session.user.id, role: { slug: "superadmin" } },
  });
  if (!adminRole) redirect("/access-denied");
  return <div className="workspace-width">{children}</div>;
}
