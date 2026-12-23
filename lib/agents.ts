import { prisma } from "@/lib/prisma";
import { logAudit, notifyUser } from "@/lib/audit";
import { sendNoticeEmail } from "@/lib/mail";
import { partnerOrigin } from "@/lib/portal";
import { nextAgentCode } from "@/lib/codes";

export async function findAgentByEmail(email: string) {
  return prisma.agent.findUnique({
    where: { email: email.toLowerCase() },
    include: { user: true, relationships: { include: { partner: true } } },
  });
}

export async function findAgentByContact(email?: string, phone?: string) {
  if (email) {
    const byEmail = await findAgentByEmail(email);
    if (byEmail) return byEmail;
  }
  const digits = (phone || "").replace(/\D/g, "");
  if (digits.length >= 8) {
    return prisma.agent.findFirst({
      where: { phone: { contains: digits.slice(-10) } },
      include: { user: true, relationships: { include: { partner: true } } },
    });
  }
  return null;
}

export async function inviteAgentToPartner(input: {
  partnerId: string;
  actorId: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  city?: string;
  notes?: string;
  host?: string | null;
}) {
  const email = input.email.trim().toLowerCase();
  const partner = await prisma.serviceProvider.findUnique({ where: { id: input.partnerId } });
  if (!partner) throw Object.assign(new Error("Partner not found."), { status: 404 });

  const existingUser = await prisma.user.findUnique({ where: { email } });
  const existingAgent = (await findAgentByContact(email, input.phone)) || null;

  if (existingAgent) {
    const current = await prisma.partnerAgentRelationship.findUnique({
      where: { partnerId_agentId: { partnerId: partner.id, agentId: existingAgent.id } },
    });
    if (current && current.status !== "REMOVED") {
      throw Object.assign(new Error("This Agent is already linked to your Partner workspace."), { status: 409 });
    }
    const relationship = current
      ? await prisma.partnerAgentRelationship.update({
          where: { id: current.id },
          data: {
            status: "INVITED",
            invitedAt: new Date(),
            acceptedAt: null,
            activatedAt: null,
            deactivatedAt: null,
            createdById: input.actorId,
            notes: input.notes || null,
          },
        })
      : await prisma.partnerAgentRelationship.create({
          data: {
            partnerId: partner.id,
            agentId: existingAgent.id,
            createdById: input.actorId,
            status: "INVITED",
            notes: input.notes || null,
          },
        });

    await logAudit({
      actorId: input.actorId,
      partnerId: partner.id,
      action: "AGENT_INVITED",
      entityType: "PartnerAgentRelationship",
      entityId: relationship.id,
      detail: existingAgent.email,
    });
    await notifyUser({
      userId: existingAgent.userId,
      title: "Partner invitation",
      body: `${partner.companyName} has invited you to access their Adpinz Partner Workspace.`,
      href: "/invite",
    });
    const proto = process.env.NODE_ENV === "production" ? "https" : "http";
    await sendNoticeEmail(
      existingAgent.email,
      `${partner.companyName} invited you to Adpinz`,
      `${partner.companyName} has invited you to access their Adpinz Partner Workspace. Open ${partnerOrigin(partner.slug, input.host, proto)}/login to continue.`
    ).catch(() => undefined);

    return { existing: true, agent: existingAgent, relationship };
  }

  const user =
    existingUser ||
    (await prisma.user.create({
      data: {
        email,
        name: input.name.trim() || email.split("@")[0],
        phone: input.phone || undefined,
        onboardingStatus: "PENDING_PROFILE",
        status: "ACTIVE",
      },
    }));

  const agentRole = await prisma.role.findUnique({ where: { slug: "agent" } });
  if (agentRole) {
    await prisma.userRole.upsert({
      where: { userId_roleId: { userId: user.id, roleId: agentRole.id } },
      update: {},
      create: { userId: user.id, roleId: agentRole.id },
    });
  }

  const agent = await prisma.agent.create({
    data: {
      userId: user.id,
      agentCode: await nextAgentCode(),
      name: input.name.trim() || user.name,
      email,
      phone: input.phone || user.phone,
      company: input.company,
      city: input.city,
      status: "ACTIVE",
    },
  });

  const relationship = await prisma.partnerAgentRelationship.create({
    data: {
      partnerId: partner.id,
      agentId: agent.id,
      createdById: input.actorId,
      status: "INVITED",
      notes: input.notes || null,
    },
  });

  await logAudit({
    actorId: input.actorId,
    partnerId: partner.id,
    action: "AGENT_INVITED",
    entityType: "PartnerAgentRelationship",
    entityId: relationship.id,
    detail: email,
  });
  await notifyUser({
    userId: user.id,
    title: "Partner invitation",
    body: `${partner.companyName} has invited you to access their Adpinz Partner Workspace.`,
    href: "/invite",
  });
  const proto = process.env.NODE_ENV === "production" ? "https" : "http";
  await sendNoticeEmail(
    email,
    `${partner.companyName} invited you to Adpinz`,
    `${partner.companyName} has invited you to access their Adpinz Partner Workspace. Open ${partnerOrigin(partner.slug, input.host, proto)}/login to continue.`
  ).catch(() => undefined);

  return { existing: Boolean(existingUser), agent, relationship };
}

export async function setAgentRelationshipStatus(input: {
  partnerId: string;
  relationshipId: string;
  actorId: string;
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED" | "REMOVED";
}) {
  const relationship = await prisma.partnerAgentRelationship.findFirst({
    where: { id: input.relationshipId, partnerId: input.partnerId },
    include: { agent: true, partner: true },
  });
  if (!relationship) throw Object.assign(new Error("Agent relationship not found."), { status: 404 });

  const now = new Date();
  const updated = await prisma.partnerAgentRelationship.update({
    where: { id: relationship.id },
    data: {
      status: input.status,
      activatedAt: input.status === "ACTIVE" ? now : relationship.activatedAt,
      deactivatedAt: input.status === "ACTIVE" ? null : now,
    },
  });

  const action =
    input.status === "ACTIVE"
      ? "AGENT_ACTIVATED"
      : input.status === "REMOVED"
        ? "AGENT_REMOVED"
        : "AGENT_DEACTIVATED";
  await logAudit({
    actorId: input.actorId,
    partnerId: input.partnerId,
    action,
    entityType: "PartnerAgentRelationship",
    entityId: relationship.id,
    detail: `${relationship.agent.email} → ${input.status}`,
  });
  await notifyUser({
    userId: relationship.agent.userId,
    title: "Partner access changed",
    body: `${relationship.partner.companyName} updated your access to ${input.status.toLowerCase()}.`,
    href: "/my-partners",
  });
  return updated;
}
