import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { requireWorkspaceProviderId, resolveWorkspaceAccess } from "@/lib/workspace";

export async function requireUser() {
  const session = await auth();
  if (!session?.user?.id) {
    throw Object.assign(new Error("Unauthorized"), { status: 401 });
  }
  if (session.user.status === "SUSPENDED" || session.user.status === "INACTIVE") {
    throw Object.assign(new Error("This account cannot access Adpinz right now."), { status: 403 });
  }
  return session.user;
}

export async function requireProvider() {
  const user = await requireUser();
  if (user.onboardingStatus && user.onboardingStatus !== "COMPLETE") {
    throw Object.assign(new Error("Complete onboarding to continue."), { status: 403 });
  }
  const providerId = await requireWorkspaceProviderId(user.id, user.providerId);
  if (!providerId) {
    throw Object.assign(new Error("You do not have access to this partner workspace."), { status: 403 });
  }
  return { user, providerId };
}

export async function hasAssignedRole(userId: string, slugs: string[]) {
  const assignment = await prisma.userRole.findFirst({
    where: { userId, role: { slug: { in: slugs } } },
    select: { roleId: true },
  });
  return Boolean(assignment);
}

export async function requirePartnerWorkspace() {
  const user = await requireUser();
  if (user.onboardingStatus && user.onboardingStatus !== "COMPLETE") {
    throw Object.assign(new Error("Complete onboarding to continue."), { status: 403 });
  }
  const access = await resolveWorkspaceAccess(user.id, user.providerId);
  if (!access) {
    throw Object.assign(new Error("You do not have access to this partner workspace."), { status: 403 });
  }
  return { user, ...access, providerId: access.partnerId };
}

export async function requireAgentWorkspace() {
  const workspace = await requirePartnerWorkspace();
  if (workspace.kind !== "agent" || workspace.relationshipStatus !== "ACTIVE") {
    throw Object.assign(new Error("Agent access is required for this workspace."), { status: 403 });
  }
  return workspace;
}

export async function requireRole(slugs: string[]) {
  const user = await requireUser();
  if (user.onboardingStatus && user.onboardingStatus !== "COMPLETE") {
    throw Object.assign(new Error("Complete onboarding to continue."), { status: 403 });
  }
  if (!(await hasAssignedRole(user.id, slugs))) {
    throw Object.assign(new Error("Forbidden"), { status: 403 });
  }
  return user;
}

export async function hasPermission(moduleKey: string, action: "canView" | "canCreate" | "canEdit" | "canDelete") {
  const user = await requireUser();
  if (!user.roleSlug) return false;
  const role = await prisma.role.findUnique({
    where: { slug: user.roleSlug },
    include: { permissions: { where: { moduleKey } } },
  });
  return Boolean(role?.permissions[0]?.[action]);
}

export function jsonError(error: unknown) {
  const status = typeof error === "object" && error && "status" in error ? Number(error.status) : 500;
  const message = error instanceof Error ? error.message : "Unexpected error";
  const code = typeof error === "object" && error && "code" in error ? String(error.code) : undefined;
  return Response.json({ error: message, code }, { status: status || 500 });
}
