import { prisma } from "@/lib/prisma";
import { dashboardForRole, listWorkspaces } from "@/lib/workspaces";

function safeNext(next?: string | null) {
  if (!next || !next.startsWith("/") || next.startsWith("//")) return null;
  if (next.startsWith("/login") || next.startsWith("/onboarding") || next.startsWith("/select-")) return null;
  return next;
}

export async function resolvePostAuthPath(userId: string, next?: string | null) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      activeRole: true,
      provider: true,
      memberships: { include: { provider: true } },
      roles: { include: { role: true } },
    },
  });
  if (!user) return "/login";

  if (user.status === "SUSPENDED" || user.status === "INACTIVE") return "/account/status";

  const invitation = await prisma.invitation.findFirst({
    where: { email: user.email, status: "PENDING", expiresAt: { gt: new Date() } },
  });
  if (invitation && !user.memberships.some((item) => item.providerId === invitation.providerId)) {
    return "/invite";
  }

  if (user.onboardingStatus === "PENDING_ROLE") return "/onboarding/role";
  if (user.onboardingStatus === "PENDING_PROFILE") {
    const wantsProvider = user.roles.some((item) => item.role.slug === "provider");
    return wantsProvider ? "/onboarding/provider" : "/onboarding/customer";
  }

  const workspaces = await listWorkspaces(userId);
  const intended = safeNext(next);

  if (workspaces.length > 1 && !intended) return "/select-workspace";

  const provider = user.provider || user.memberships[0]?.provider;
  if (provider?.onboardingStatus === "CHANGES_REQUIRED" && user.activeRole?.slug === "provider") {
    return "/provider/business-profile";
  }

  if (intended) return intended;
  if (workspaces.length === 1) return workspaces[0].href;
  return dashboardForRole(user.activeRole?.slug);
}
