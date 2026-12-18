import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { WorkspaceForm } from "@/components/auth/WorkspaceForm";
import { listWorkspaces } from "@/lib/workspaces";
import { dashboardForRole } from "@/lib/workspaces";

export default async function Page() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const workspaces = await listWorkspaces(session.user.id);
  if (workspaces.length <= 1) redirect(workspaces[0]?.href || dashboardForRole(session.user.roleSlug));
  return <WorkspaceForm />;
}
