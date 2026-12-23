import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { dashboardForRole, listWorkspaces } from "@/lib/workspaces";
import { logAuthActivity } from "@/lib/activity";

const schema = z.object({
  roleSlug: z.enum(["advertiser", "agency", "provider", "agent", "superadmin"]),
  workspaceId: z.string().optional(),
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: "Invalid workspace" }, { status: 400 });

  const workspaces = await listWorkspaces(session.user.id, request.headers.get("host"));
  const match = workspaces.find(
    (item) => item.roleSlug === parsed.data.roleSlug && (!parsed.data.workspaceId || item.id === parsed.data.workspaceId)
  );
  if (!match) return Response.json({ error: "This workspace is not assigned to your account." }, { status: 403 });

  const role = await prisma.role.findUnique({ where: { slug: match.roleSlug } });
  if (!role) return Response.json({ error: "Role not assigned to this account." }, { status: 403 });

  await prisma.user.update({
    where: { id: session.user.id },
    data: { activeRoleId: role.id },
  });
  await logAuthActivity({
    userId: session.user.id,
    email: session.user.email,
    action: "WORKSPACE_SWITCHED",
    detail: match.label,
  });

  return Response.json({ ok: true, href: match.href || dashboardForRole(match.roleSlug), roleSlug: match.roleSlug });
}
