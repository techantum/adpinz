import { db } from "@/lib/db";
import { detectPortal, partnerOrigin, portalBase, type PortalKind } from "@/lib/portal";
import { listActiveAgentPartners } from "@/lib/partner-access";
import { onboardingDestinationForPartner } from "@/lib/partner-onboarding";

export type Workspace = {
  id: string;
  label: string;
  subtitle: string;
  roleSlug: string;
  href: string;
};

function origin(portal: PortalKind, host?: string | null) {
  return portalBase(portal, host || "localhost:3000", process.env.NODE_ENV === "production" ? "https" : "http");
}

function proto() {
  return process.env.NODE_ENV === "production" ? "https" : "http";
}

export async function listWorkspaces(userId: string, host?: string | null): Promise<Workspace[]> {
  const user = await db.user.findUnique({
    where: { id: userId },
    include: {
      roles: { include: { role: true } },
      provider: true,
      memberships: { include: { provider: true }, where: { status: "ACTIVE" } },
    },
  });
  if (!user) return [];

  const slugs = new Set(user.roles.map((item) => item.role.slug));
  const workspaces: Workspace[] = [];

  if (slugs.has("advertiser") || slugs.has("agency")) {
    workspaces.push({
      id: "advertiser",
      label: user.companyName || user.name || "Advertiser",
      subtitle: slugs.has("agency") && !slugs.has("advertiser") ? "Agency" : "Advertiser",
      roleSlug: slugs.has("advertiser") ? "advertiser" : "agency",
      href: `${origin("customer", host)}/dashboard`,
    });
  }

  const providers = new Map<string, NonNullable<typeof user.provider>>();
  if (user.provider) providers.set(user.provider.id, user.provider);
  for (const membership of user.memberships) providers.set(membership.provider.id, membership.provider);

  if (providers.size || slugs.has("provider")) {
    for (const provider of providers.values()) {
      const dest = onboardingDestinationForPartner(provider);
      workspaces.push({
        id: provider.id,
        label: provider.companyName || "Partner",
        subtitle: "Partner",
        roleSlug: "provider",
        href:
          dest.kind === "dashboard"
            ? partnerOrigin(provider.slug, host || "localhost:3000", proto())
            : detectPortal(host) === "partner"
              ? `${origin("partner", host)}${dest.path}`
              : `${origin("public", host)}${dest.path}`,
      });
    }
    if (!providers.size) {
      workspaces.push({
        id: "provider",
        label: "Partner",
        subtitle: "Partner",
        roleSlug: "provider",
        href: `${origin("public", host)}/login`,
      });
    }
  }

  const agent = await db.agent.findUnique({ where: { userId } });
  const agentPartners = await listActiveAgentPartners(userId);
  for (const partner of agentPartners) {
    if (providers.has(partner.id)) continue;
    workspaces.push({
      id: `agent:${partner.id}`,
      label: partner.companyName,
      subtitle: "Agent",
      roleSlug: "agent",
      href: agent?.slug ? `${partnerOrigin(agent.slug, host || "localhost:3000", proto())}/dashboard` : `${origin("public", host)}/login`,
    });
  }

  if (slugs.has("superadmin")) {
    workspaces.push({
      id: "admin",
      label: "Adpinz Admin",
      subtitle: "Admin Dashboard",
      roleSlug: "superadmin",
      href: `${origin("admin", host)}/dashboard`,
    });
  }

  return workspaces;
}

export function dashboardForRole(roleSlug: string | null | undefined, host?: string | null) {
  if (roleSlug === "provider") return `${origin("partner", host)}/`;
  if (roleSlug === "agent") return `${origin("public", host)}/access-denied?reason=agent-public`;
  if (roleSlug === "superadmin") return `${origin("admin", host)}/dashboard`;
  return `${origin("customer", host)}/dashboard`;
}
