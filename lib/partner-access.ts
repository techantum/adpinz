import { prisma } from "@/lib/prisma";

export type PartnerAccessKind = "staff" | "agent";

export async function userIsPartnerStaff(userId: string, partnerId: string) {
  const [owned, membership] = await Promise.all([
    prisma.serviceProvider.findFirst({ where: { id: partnerId, userId }, select: { id: true } }),
    prisma.providerMembership.findFirst({
      where: { providerId: partnerId, userId, status: "ACTIVE" },
      select: { id: true },
    }),
  ]);
  return Boolean(owned || membership);
}

export async function userIsActiveAgent(userId: string, partnerId: string) {
  const agent = await prisma.agent.findUnique({
    where: { userId },
    include: {
      relationships: {
        where: { partnerId, status: "ACTIVE" },
        take: 1,
      },
    },
  });
  if (!agent || agent.status !== "ACTIVE") return false;
  return agent.relationships.length > 0;
}

export async function resolvePartnerAccess(userId: string, partnerId: string) {
  if (await userIsPartnerStaff(userId, partnerId)) {
    return { kind: "staff" as const, partnerId };
  }
  const agent = await prisma.agent.findUnique({
    where: { userId },
    include: {
      relationships: { where: { partnerId }, take: 1 },
    },
  });
  if (!agent || agent.status !== "ACTIVE") return null;
  const relationship = agent.relationships[0];
  if (!relationship) return null;
  return {
    kind: "agent" as const,
    partnerId,
    agentId: agent.id,
    relationshipStatus: relationship.status,
    relationshipId: relationship.id,
  };
}

export async function listActiveAgentPartners(userId: string) {
  const agent = await prisma.agent.findUnique({
    where: { userId },
    include: {
      relationships: {
        where: { status: "ACTIVE" },
        include: { partner: true },
        orderBy: { invitedAt: "asc" },
      },
    },
  });
  if (!agent || agent.status !== "ACTIVE") return [];
  return agent.relationships
    .filter((item) => item.partner.kycStatus !== "SUSPENDED" && item.partner.onboardingStatus !== "SUSPENDED")
    .map((item) => item.partner);
}

export function partnerIsPubliclyAvailable(partner: {
  kycStatus: string;
  onboardingStatus: string;
}) {
  return partner.kycStatus === "APPROVED" && partner.onboardingStatus === "APPROVED";
}

export function partnerIsOperational(partner: {
  kycStatus: string;
  onboardingStatus: string;
}) {
  return partner.kycStatus !== "SUSPENDED" && partner.onboardingStatus !== "SUSPENDED" && partner.onboardingStatus !== "INACTIVE";
}
