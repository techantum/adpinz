import { auth } from "@/auth";
import { listWorkspaces } from "@/lib/workspaces";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const workspaces = await listWorkspaces(session.user.id);
  return Response.json({
    roles: workspaces.map((item) => item.roleSlug),
    workspaces,
    activeRole: session.user.roleSlug,
  });
}
