import { cookies, headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { detectPortal, partnerSlugFromHost } from "@/lib/portal";
import { findProviderBySlug } from "@/lib/provider-slug";
import { resolvePartnerAccess, userIsPartnerStaff } from "@/lib/partner-access";

export const WORKSPACE_COOKIE = "adpinz-workspace";
export const WORKSPACE_SLUG_COOKIE = "adpinz-workspace-slug";

function slugFromReferer(referer: string | null, host: string | null) {
  if (!referer) return null;
  try {
    const url = new URL(referer);
    const portal = detectPortal(url.host);
    if (portal === "partner") return partnerSlugFromHost(url.host);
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

export async function resolveWorkspaceProviderId(fallbackProviderId?: string | null) {
  const headerStore = await headers();
  const cookieStore = await cookies();
  const hostSlug = partnerSlugFromHost(headerStore.get("host"));
  const slug =
    headerStore.get("x-adpinz-provider-slug") ||
    hostSlug ||
    slugFromReferer(headerStore.get("referer"), headerStore.get("host")) ||
    cookieStore.get(WORKSPACE_SLUG_COOKIE)?.value;
  if (slug) {
    const provider = await findProviderBySlug(slug);
    return provider?.id || null;
  }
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
  const providerId = await resolveWorkspaceProviderId(fallbackProviderId);
  if (!providerId) return null;
  const access = await resolvePartnerAccess(userId, providerId);
  if (!access) return null;
  const partner = await prisma.serviceProvider.findUnique({ where: { id: providerId } });
  if (!partner) return null;
  return { ...access, partner };
}
