import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/auth";
import { WorkspaceForm } from "@/components/auth/WorkspaceForm";
import { listWorkspaces, dashboardForRole } from "@/lib/workspaces";

export default async function Page() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const host = (await headers()).get("host");
  const workspaces = await listWorkspaces(session.user.id, host);
  if (workspaces.length <= 1) redirect(workspaces[0]?.href || dashboardForRole(session.user.roleSlug, host));
  return <WorkspaceForm />;
}
