import { cookies, headers } from "next/headers";
import { db } from "@/lib/db";
import { detectPortal, workspaceSlugFromPath } from "@/lib/portal";
import { findProviderBySlug } from "@/lib/provider-slug";
import { findAgentBySlug } from "@/lib/agent-slug";
import { listActiveAgentPartners, resolvePartnerAccess, userIsPartnerStaff } from "@/lib/partner-access";

export const WORKSPACE_COOKIE = "adpinz-workspace";
export const WORKSPACE_SLUG_COOKIE = "adpinz-workspace-slug";
export const AGENT_ENTRY_COOKIE = "adpinz-agent-entry";

function slugFromReferer(referer: string | null, host: string | null) {
  if (!referer) return null;
  try {
    const url = new URL(referer);
    const portal = detectPortal(url.host);
    if (portal === "partner") return workspaceSlugFromPath(url.pathname);
    if (portal !== "provider" && detectPortal(host) !== "provider") return null;
    const segment = url.pathname.split("/").filter(Boolean)[0];
    if (!segment || segment === "provider" || segment === "login") return null;
    return segment;
  } catch {
    return null;
  }
}

export async function userCanAccessProvider(userId: string, providerId: string) {
  return userIsPartnerStaff(userId, providerId);
}

async function partnerIdFromSlug(slug: string | null) {
  if (!slug) return null;
  const provider = await findProviderBySlug(slug);
  if (provider) return provider.id;
  const agent = await findAgentBySlug(slug);
  if (!agent) return null;
  const cookieStore = await cookies();
  const cookieId = cookieStore.get(WORKSPACE_COOKIE)?.value;
  if (cookieId) return cookieId;
  const relationship = await db.partnerAgentRelationship.findFirst({
    where: { agentId: agent.id, status: "ACTIVE", loginEnabled: true },
    orderBy: { invitedAt: "asc" },
  });
  return relationship?.partnerId || null;
}

export async function resolveWorkspaceProviderId(fallbackProviderId?: string | null) {
  const headerStore = await headers();
  const cookieStore = await cookies();
  const slug =
    headerStore.get("x-adpinz-provider-slug") ||
    slugFromReferer(headerStore.get("referer"), headerStore.get("host")) ||
    cookieStore.get(WORKSPACE_SLUG_COOKIE)?.value ||
    null;
  const fromSlug = await partnerIdFromSlug(slug);
  if (fromSlug) return fromSlug;
  const cookieId = cookieStore.get(WORKSPACE_COOKIE)?.value;
  if (cookieId) return cookieId;
  return fallbackProviderId || null;
}

export async function requireWorkspaceProviderId(userId: string, fallbackProviderId?: string | null) {
  const providerId = await resolveWorkspaceProviderId(fallbackProviderId);
  if (!providerId) return null;
  const allowed = await userCanAccessProvider(userId, providerId);
  return allowed ? providerId : null;
}

export async function resolveWorkspaceAccess(userId: string, fallbackProviderId?: string | null) {
  let providerId = await resolveWorkspaceProviderId(fallbackProviderId);
  if (!providerId) {
    const agentPartners = await listActiveAgentPartners(userId);
    providerId = agentPartners[0]?.id || null;
  }
  if (!providerId) return null;
  const access = await resolvePartnerAccess(userId, providerId);
  if (!access) return null;
  const partner = await db.serviceProvider.findUnique({ where: { id: providerId } });
  if (!partner) return null;
  return { ...access, partner };
}
