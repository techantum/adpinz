import { cookies, headers } from "next/headers";
import { detectPortal, workspaceSlugFromPath, workspaceSlugFromRequest } from "@/lib/portal";
import { findProviderBySlug } from "@/lib/provider-slug";
import { findAgentBySlug } from "@/lib/agent-slug";
import { partnerIsPubliclyAvailable } from "@/lib/partner-access";
import { WORKSPACE_COOKIE } from "@/lib/workspace";
import { db } from "@/lib/db";
import { auth } from "@/auth";

export async function resolveWorkspaceSlug(slug: string | null) {
  if (!slug) return { kind: "missing" as const, slug: null, partner: null, agent: null };
  const partner = await findProviderBySlug(slug);
  if (partner) return { kind: "partner" as const, slug, partner, agent: null };
  const agent = await findAgentBySlug(slug);
  if (agent) return { kind: "agent" as const, slug, partner: null, agent };
  return { kind: "missing" as const, slug, partner: null, agent: null };
}

async function partnerFromWorkspaceSlug(slug: string | null) {
  const workspace = await resolveWorkspaceSlug(slug);
  if (workspace.kind === "partner") return workspace.partner;
  if (workspace.kind !== "agent" || !workspace.agent) return null;
  const cookieStore = await cookies();
  const partnerId = cookieStore.get(WORKSPACE_COOKIE)?.value;
  if (partnerId) {
    const selected = await db.serviceProvider.findUnique({ where: { id: partnerId } });
    if (selected) return selected;
  }
  const relationship = await db.partnerAgentRelationship.findFirst({
    where: { agentId: workspace.agent.id, status: "ACTIVE", loginEnabled: true },
    include: { partner: true },
    orderBy: { invitedAt: "asc" },
  });
  return relationship?.partner || null;
}

export async function currentWorkspaceSlug() {
  const headerStore = await headers();
  const host = headerStore.get("host");
  return (
    headerStore.get("x-adpinz-provider-slug") ||
    (detectPortal(host) === "partner" ? workspaceSlugFromPath(headerStore.get("x-adpinz-public-path") || "") : null)
  );
}

export async function resolveRequestPartner() {
  return partnerFromWorkspaceSlug(await currentWorkspaceSlug());
}

export async function resolvePublicPartner() {
  const slug = await currentWorkspaceSlug();
  const workspace = await resolveWorkspaceSlug(slug);
  if (workspace.kind === "agent") {
    const session = await auth();
    if (session?.user?.id && workspace.agent?.userId === session.user.id) {
      const partner = await partnerFromWorkspaceSlug(slug);
      if (!partner) return { partner: null, state: "missing" as const };
      if (!partnerIsPubliclyAvailable(partner)) return { partner, state: "unavailable" as const };
      return { partner, state: "ready" as const };
    }
    return { partner: null, state: "agent" as const, agent: workspace.agent };
  }
  const partner = workspace.partner;
  if (!partner) return { partner: null, state: "missing" as const };
  if (!partnerIsPubliclyAvailable(partner)) return { partner, state: "unavailable" as const };
  return { partner, state: "ready" as const };
}

export async function resolveRequestPartnerFromHttp(request: Request) {
  return partnerFromWorkspaceSlug(workspaceSlugFromRequest(request));
}
