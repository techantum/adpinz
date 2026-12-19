import { auth } from "@/auth";
import { listWorkspaces } from "@/lib/workspaces";

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const workspaces = await listWorkspaces(session.user.id, request.headers.get("host"));
  return Response.json({
    roles: workspaces.map((item) => item.roleSlug),
    workspaces,
    activeRole: session.user.roleSlug,
  });
}
