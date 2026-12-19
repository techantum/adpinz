import { prisma } from "@/lib/prisma";
import { dashboardForRole, listWorkspaces } from "@/lib/workspaces";
import { detectPortal, portalOrigin } from "@/lib/portal";
import { findProviderBySlug } from "@/lib/provider-slug";
import { userCanAccessProvider } from "@/lib/workspace";

function allowedHost(hostname: string) {
  return (
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname === "adpinz.com" ||
    hostname.endsWith(".adpinz.com")
  );
}

function safeNext(next?: string | null, host?: string | null) {
  if (!next) return null;
  if (next.startsWith("/") && !next.startsWith("//")) {
    if (next.startsWith("/login") || next.startsWith("/onboarding") || next.startsWith("/select-")) return null;
    return next;
  }
  try {
    const url = new URL(next);
    if (!allowedHost(url.hostname)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function withHost(path: string, host?: string | null) {
  if (path.startsWith("http")) return path;
  const portal = detectPortal(host);
  const origin = portalOrigin(portal, host || "localhost:3000", process.env.NODE_ENV === "production" ? "https" : "http");
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

export async function resolvePostAuthPath(userId: string, next?: string | null, host?: string | null) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      activeRole: true,
      provider: true,
      memberships: { include: { provider: true } },
      roles: { include: { role: true } },
    },
  });
  if (!user) return withHost("/login", host);

  if (user.status === "SUSPENDED" || user.status === "INACTIVE") return withHost("/account/status", host);

  const invitation = await prisma.invitation.findFirst({
    where: { email: user.email, status: "PENDING", expiresAt: { gt: new Date() } },
  });
  if (invitation && !user.memberships.some((item) => item.providerId === invitation.providerId)) {
    return withHost("/invite", host);
  }

  if (user.onboardingStatus === "PENDING_ROLE") return withHost("/onboarding/role", host);
  if (user.onboardingStatus === "PENDING_PROFILE") {
    const wantsProvider = user.roles.some((item) => item.role.slug === "provider");
    return withHost(wantsProvider ? "/onboarding/provider" : "/onboarding/customer", host);
  }

  const workspaces = await listWorkspaces(userId, host);
  const intended = safeNext(next, host);
  const portal = detectPortal(host);

  if (intended) {
    if (intended.startsWith("http")) return intended;
    if (portal === "provider") {
      const slug = intended.split("/").filter(Boolean)[0];
      if (slug && slug !== "provider") {
        const provider = await findProviderBySlug(slug);
        if (provider && (await userCanAccessProvider(userId, provider.id))) {
          return withHost(intended === `/${slug}` ? `/${provider.slug}/dashboard` : intended.replace(`/${slug}`, `/${provider.slug}`), host);
        }
        return withHost("/access-denied", host);
      }
    }
    if (portal === "admin" && !user.roles.some((item) => item.role.slug === "superadmin")) {
      return withHost("/access-denied", host);
    }
    if (portal === "customer" && (intended === "/admin" || intended.startsWith("/admin/"))) return withHost("/access-denied", host);
    if ((intended.startsWith("/cart") || intended.startsWith("/services") || intended.startsWith("/contact")) && portal === "public") {
      return withHost(intended, host);
    }
    if (portal === "public" && (intended.startsWith("/cart") || intended.startsWith("/services"))) {
      return `${portalOrigin("public", host || "localhost:3000")}${intended}`;
    }
    return withHost(intended, host);
  }

  if (workspaces.length > 1) return withHost("/select-workspace", host);

  const provider = user.provider || user.memberships[0]?.provider;
  if (provider?.onboardingStatus === "CHANGES_REQUIRED" && user.activeRole?.slug === "provider") {
    return `${portalOrigin("provider", host || "localhost:3000")}/${provider.slug}/business-profile`;
  }

  if (workspaces.length === 1) return workspaces[0].href;
  return dashboardForRole(user.activeRole?.slug, host);
}
