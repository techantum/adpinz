import { prisma } from "@/lib/prisma";
import { dashboardForRole, listWorkspaces } from "@/lib/workspaces";
import { detectPortal, portalBase, portalOrigin } from "@/lib/portal";
import { findProviderBySlug } from "@/lib/provider-slug";
import { userCanAccessProvider } from "@/lib/workspace";
import { canonicalAuthOrigin, safeAuthOrigin } from "@/lib/google-auth";

function safeNext(next?: string | null) {
  if (!next) return null;
  if (next.startsWith("/") && !next.startsWith("//")) {
    if (next.startsWith("/login") || next.startsWith("/onboarding") || next.startsWith("/select-")) return null;
    return next;
  }
  try {
    const url = new URL(next);
    if (!safeAuthOrigin(url.origin)) return null;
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
  host ||= new URL(canonicalAuthOrigin()).host;
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      activeRole: true,
      provider: true,
      memberships: { where: { status: "ACTIVE" }, include: { provider: true } },
      roles: { include: { role: true } },
    },
  });
  if (!user) return withHost("/login", host);

  if (user.status === "SUSPENDED" || user.status === "INACTIVE") return withHost("/account/status", host);

  const portal = detectPortal(host);
  const intended = safeNext(next);
  const admin = portal === "admin" || (portal === "public" && /^\/admin(?:[/?]|$)/.test(intended || ""));
  if (admin && !user.roles.some((item) => item.role.slug === "superadmin")) {
    return withHost("/access-denied", host);
  }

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

  const workspaces = (await listWorkspaces(userId, host)).filter(({ roleSlug }) => {
    if (admin) return roleSlug === "superadmin";
    if (portal === "provider") return roleSlug === "provider";
    if (portal === "customer") return roleSlug === "advertiser" || roleSlug === "agency";
    return true;
  });
  if (portal !== "public" && !workspaces.length) return withHost("/access-denied", host);

  if (intended) {
    if (intended.startsWith("http")) {
      if (portal !== "public" && new URL(intended).host !== host) return withHost("/access-denied", host);
      return intended;
    }
    if (portal === "provider") {
      const slug = intended.split("?")[0].split("/").filter(Boolean)[0];
      if (slug === "dashboard") return withHost("/provider/dashboard", host);
      if (slug && slug !== "provider") {
        const provider = await findProviderBySlug(slug);
        if (provider && (await userCanAccessProvider(userId, provider.id))) {
          return withHost(intended === `/${slug}` ? `/${provider.slug}/dashboard` : intended.replace(`/${slug}`, `/${provider.slug}`), host);
        }
        return withHost("/access-denied", host);
      }
    }
    if (portal === "customer" && (intended === "/admin" || intended.startsWith("/admin/"))) return withHost("/access-denied", host);
    return withHost(intended, host);
  }

  if (workspaces.length > 1) return withHost("/select-workspace", host);

  const provider = user.provider || user.memberships[0]?.provider;
  if (provider?.onboardingStatus === "CHANGES_REQUIRED" && workspaces[0]?.roleSlug === "provider") {
    return `${portalBase("provider", host, process.env.NODE_ENV === "production" ? "https" : "http")}/${provider.slug}/business-profile`;
  }

  if (workspaces.length === 1) return workspaces[0].href;
  return dashboardForRole(user.activeRole?.slug, host);
}
