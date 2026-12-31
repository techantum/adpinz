import { db } from "@/lib/db";
import { dashboardForRole, listWorkspaces } from "@/lib/workspaces";
import { detectPortal, partnerOrigin, portalOrigin, workspaceSlugFromPath } from "@/lib/portal";
import { findProviderBySlug } from "@/lib/provider-slug";
import { findAgentBySlug } from "@/lib/agent-slug";
import { resolvePartnerAccess } from "@/lib/partner-access";
import { userCanAccessProvider } from "@/lib/workspace";
import { canonicalAuthOrigin, safeAuthOrigin } from "@/lib/google-auth";
import { ensurePartnerApplication, onboardingDestinationForPartner } from "@/lib/partner-onboarding";

function safeNext(next?: string | null, _host?: string | null) {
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
  const proto = process.env.NODE_ENV === "production" ? "https" : "http";
  const origin = portalOrigin(portal, host || "localhost:3000", proto);
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

function wantsDashboard(next?: string | null) {
  if (!next) return false;
  const path = next.startsWith("http") ? new URL(next).pathname : next.split("?")[0];
  return /\/dashboard(?:\/|$)/.test(path) || path.includes("/provider/");
}

function originlessPartnerFallback(host: string | null | undefined, proto: string) {
  return portalOrigin("partner", host || "localhost:3000", proto);
}

function partnerDestinationUrl(
  partner: {
    slug: string;
    kycStatus: string;
    onboardingStatus: string;
    accountStatus?: string | null;
    loginEnabled?: boolean;
    isDraft?: boolean;
    approvalWelcomeSeenAt?: Date | string | null;
  },
  host: string | null | undefined,
  proto: string
) {
  const dest = onboardingDestinationForPartner(partner);
  if (dest.kind === "dashboard") return `${partnerOrigin(partner.slug, host, proto)}/dashboard`;
  if (detectPortal(host) === "partner") {
    return `${portalOrigin("partner", host || "localhost:3000", proto)}${dest.path}`;
  }
  return withHost(dest.path, host);
}

export async function resolvePostAuthPath(userId: string, next?: string | null, host?: string | null) {
  host ||= new URL(canonicalAuthOrigin()).host;
  const user = await db.user.findUnique({
    where: { id: userId },
    include: {
      activeRole: true,
      provider: true,
      memberships: { where: { status: "ACTIVE" }, include: { provider: true } },
      roles: { include: { role: true } },
      agent: { include: { relationships: { include: { partner: true } } } },
    },
  });
  if (!user) return withHost("/login", host);

  if (user.status === "SUSPENDED" || user.status === "INACTIVE") return withHost("/account/status", host);
  if (user.agent?.status === "SUSPENDED") return withHost("/account/status", host);

  const portal = detectPortal(host);
  const proto = process.env.NODE_ENV === "production" ? "https" : "http";
  const intended = safeNext(next, host);
  const intendedPath = intended ? (intended.startsWith("http") ? new URL(intended).pathname : intended.split("?")[0]) : "";
  const workspaceSlug = portal === "partner" ? workspaceSlugFromPath(intendedPath) : null;

  if (portal === "partner" && workspaceSlug) {
    const partner = await findProviderBySlug(workspaceSlug);
    const agentWorkspace = partner ? null : await findAgentBySlug(workspaceSlug);

    if (agentWorkspace) {
      return withHost("/access-denied?reason=agent-entry", host);
    }
    if (!partner) return withHost("/partner-site/missing", host);
    if (partner.kycStatus === "SUSPENDED" || partner.onboardingStatus === "SUSPENDED" || partner.onboardingStatus === "INACTIVE" || partner.accountStatus === "SUSPENDED" || partner.accountStatus === "ARCHIVED" || !partner.loginEnabled) {
      return `${partnerOrigin(partner.slug, host, proto)}/unavailable`;
    }

    const staffInvite = await db.invitation.findFirst({
      where: { email: user.email, providerId: partner.id, status: "PENDING", expiresAt: { gt: new Date() } },
    });
    if (staffInvite && !user.memberships.some((item) => item.providerId === partner.id)) {
      return withHost("/invite", host);
    }

    const access = await resolvePartnerAccess(user.id, partner.id);
    if (access?.kind === "staff") {
      const dest = onboardingDestinationForPartner(partner);
      if (dest.kind !== "dashboard") {
        return partnerDestinationUrl(partner, host, proto);
      }
      if (wantsDashboard(intended) && intended && !intended.startsWith("http")) {
        return `${partnerOrigin(partner.slug, host, proto)}${intended.replace(`/${partner.slug}`, "") || "/dashboard"}`;
      }
      return partnerOrigin(partner.slug, host, proto);
    }

    const invited = user.agent?.relationships.find((item) => item.partnerId === partner.id && item.status === "INVITED" && item.loginEnabled);
    if (invited) {
      if (user.onboardingStatus !== "COMPLETE" || !user.agent?.name) {
        return withHost("/onboarding/agent", host);
      }
      return withHost("/invite", host);
    }

    if (access?.kind === "agent" && access.relationshipStatus === "ACTIVE" && access.loginEnabled && user.agent?.slug) {
      return `${partnerOrigin(user.agent.slug, host, proto)}/dashboard`;
    }

    return withHost("/access-denied?reason=partner", host);
  }

  const admin = portal === "admin" || (portal === "public" && /^\/admin(?:[/?]|$)/.test(intended || ""));
  if (admin && !user.roles.some((item) => item.role.slug === "superadmin")) {
    return withHost("/access-denied", host);
  }

  const invitation = await db.invitation.findFirst({
    where: { email: user.email, status: "PENDING", expiresAt: { gt: new Date() } },
  });
  if (invitation && !user.memberships.some((item) => item.providerId === invitation.providerId)) {
    return withHost("/invite", host);
  }

  const agentInvite = user.agent?.relationships.find((item) => item.status === "INVITED");
  if (agentInvite && portal !== "public") {
    if (user.onboardingStatus !== "COMPLETE") return withHost("/onboarding/agent", host);
    return withHost("/invite", host);
  }

  if (user.onboardingStatus === "PENDING_ROLE") return withHost("/onboarding/role", host);
  if (user.onboardingStatus === "PENDING_PROFILE") {
    const wantsProvider = user.roles.some((item) => item.role.slug === "provider");
    const wantsAgent = user.roles.some((item) => item.role.slug === "agent") || Boolean(user.agent);
    if (wantsAgent && !wantsProvider) return withHost("/access-denied?reason=agent-public", host);
    if (wantsProvider) {
      await ensurePartnerApplication(user.id);
      await db.user.update({ where: { id: user.id }, data: { onboardingStatus: "COMPLETE" } });
      const partner = await db.serviceProvider.findUnique({ where: { userId: user.id } });
      if (partner) return partnerDestinationUrl(partner, host, proto);
      return withHost("/onboarding", host);
    }
    return withHost("/onboarding/customer", host);
  }

  const workspaces = (await listWorkspaces(userId, host)).filter(({ roleSlug }) => {
    if (admin) return roleSlug === "superadmin";
    if (portal === "provider" || portal === "partner") return roleSlug === "provider" || roleSlug === "agent";
    if (portal === "customer") return roleSlug === "advertiser" || roleSlug === "agency";
    if (portal === "public") return roleSlug !== "agent";
    return true;
  });

  const agentOnly =
    Boolean(user.agent) &&
    !user.roles.some((item) => ["advertiser", "agency", "provider", "superadmin"].includes(item.role.slug));
  if (portal === "public" && agentOnly) {
    return withHost("/access-denied?reason=agent-public", host);
  }

  if (portal !== "public" && !workspaces.length) return withHost("/access-denied", host);

  const providerForGate = user.provider || user.memberships[0]?.provider;
  if (providerForGate && user.roles.some((item) => item.role.slug === "provider")) {
    const dest = onboardingDestinationForPartner(providerForGate);
    if (dest.kind !== "dashboard") return partnerDestinationUrl(providerForGate, host, proto);
  }

  if (intended) {
    if (intended.startsWith("http")) {
      if (portal !== "public" && new URL(intended).host !== host) return withHost("/access-denied", host);
      return intended;
    }
    if (portal === "customer" && (intended === "/admin" || intended.startsWith("/admin/"))) return withHost("/access-denied", host);
    return withHost(intended, host);
  }

  if (workspaces.length > 1) return withHost("/select-workspace", host);

  const provider = user.provider || user.memberships[0]?.provider;
  if (provider && workspaces[0]?.roleSlug === "provider") {
    const dest = onboardingDestinationForPartner(provider);
    if (dest.kind !== "dashboard") return partnerDestinationUrl(provider, host, proto);
  }

  if (workspaces.length === 1) {
    if (workspaces[0].roleSlug === "provider") {
      return provider ? partnerDestinationUrl(provider, host, proto) : `${originlessPartnerFallback(host, proto)}`;
    }
    return workspaces[0].href;
  }
  return dashboardForRole(user.activeRole?.slug, host);
}
