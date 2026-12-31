import { db } from "@/lib/db";
import { logAudit, notifyUser } from "@/lib/audit";
import { sendNoticeEmail } from "@/lib/mail";
import { partnerOrigin } from "@/lib/portal";
import { nextAgentCode } from "@/lib/codes";
import { uniqueAgentSlug } from "@/lib/agent-slug";
import { isPartnerAuthorized } from "@/lib/partner-onboarding";

export async function findAgentByEmail(email: string) {
  return db.agent.findUnique({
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
    return db.agent.findFirst({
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
  slug?: string;
  loginEnabled?: boolean;
  host?: string | null;
}) {
  const email = input.email.trim().toLowerCase();
  const partner = await db.serviceProvider.findUnique({ where: { id: input.partnerId } });
  if (!partner) throw Object.assign(new Error("Partner not found."), { status: 404 });
  if (!isPartnerAuthorized(partner)) {
    throw Object.assign(new Error("Partner authorization is required before inviting Agents."), { status: 403 });
  }

  const existingUser = await db.user.findUnique({ where: { email } });
  const existingAgent = (await findAgentByContact(email, input.phone)) || null;

  if (existingAgent) {
    const current = await db.partnerAgentRelationship.findUnique({
      where: { partnerId_agentId: { partnerId: partner.id, agentId: existingAgent.id } },
    });
    if (current && current.status !== "REMOVED") {
      throw Object.assign(new Error("This Agent is already linked to your Partner workspace."), { status: 409 });
    }
    const isActiveExisting = existingAgent.status === "ACTIVE";
    const now = new Date();
    const relationship = current
      ? await db.partnerAgentRelationship.update({
          where: { id: current.id },
          data: {
            status: isActiveExisting ? "ACTIVE" : "INVITED",
            invitedAt: now,
            acceptedAt: isActiveExisting ? now : null,
            activatedAt: isActiveExisting ? now : null,
            deactivatedAt: null,
            loginEnabled: input.loginEnabled !== false,
            createdById: input.actorId,
            notes: input.notes || null,
          },
        })
      : await db.partnerAgentRelationship.create({
          data: {
            partnerId: partner.id,
            agentId: existingAgent.id,
            createdById: input.actorId,
            status: isActiveExisting ? "ACTIVE" : "INVITED",
            acceptedAt: isActiveExisting ? now : null,
            activatedAt: isActiveExisting ? now : null,
            loginEnabled: input.loginEnabled !== false,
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
      `Your ${partner.companyName} Agent Access`,
      `Hello ${input.name.trim() || existingAgent.name},\n\n${partner.companyName} has invited you to access its advertising inventory and booking portal powered by Adpinz.\n\nLogin Email: ${existingAgent.email}\nLogin URL:\n${partnerOrigin(partner.slug, input.host, proto)}/login\n\nUse your registered email address and complete OTP verification to access your account.\n\nRegards,\n${partner.companyName}`
    ).catch(() => undefined);

    return { existing: true, agent: existingAgent, relationship };
  }

  const user =
    existingUser ||
    (await db.user.create({
      data: {
        email,
        name: input.name.trim() || email.split("@")[0],
        phone: input.phone || undefined,
        onboardingStatus: "PENDING_PROFILE",
        status: "ACTIVE",
      },
    }));

  const agentRole = await db.role.findUnique({ where: { slug: "agent" } });
  if (agentRole) {
    await db.userRole.upsert({
      where: { userId_roleId: { userId: user.id, roleId: agentRole.id } },
      update: {},
      create: { userId: user.id, roleId: agentRole.id },
    });
  }

  const agent = await db.agent.create({
    data: {
      userId: user.id,
      agentCode: await nextAgentCode(),
      slug: await uniqueAgentSlug(input.slug || input.name.trim() || user.name),
      name: input.name.trim() || user.name,
      email,
      phone: input.phone || user.phone,
      company: input.company,
      city: input.city,
      status: "ACTIVE",
    },
  });

  const relationship = await db.partnerAgentRelationship.create({
    data: {
      partnerId: partner.id,
      agentId: agent.id,
      createdById: input.actorId,
      status: "INVITED",
      notes: input.notes || null,
      loginEnabled: input.loginEnabled !== false,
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
    `Your ${partner.companyName} Agent Access`,
    `Hello ${input.name.trim() || user.name},\n\n${partner.companyName} has invited you to access its advertising inventory and booking portal powered by Adpinz.\n\nLogin Email: ${email}\nLogin URL:\n${partnerOrigin(partner.slug, input.host, proto)}/login\n\nUse your registered email address and complete OTP verification to access your account.\n\nRegards,\n${partner.companyName}`
  ).catch(() => undefined);

  return { existing: Boolean(existingUser), agent, relationship };
}

export async function resendAgentInvitation(input: {
  partnerId: string;
  relationshipId: string;
  actorId: string;
  host?: string | null;
}) {
  const relationship = await db.partnerAgentRelationship.findFirst({
    where: { id: input.relationshipId, partnerId: input.partnerId, status: { not: "REMOVED" } },
    include: { agent: true, partner: true },
  });
  if (!relationship) throw Object.assign(new Error("Agent relationship not found."), { status: 404 });

  const proto = process.env.NODE_ENV === "production" ? "https" : "http";
  await sendNoticeEmail(
    relationship.agent.email,
    `Your ${relationship.partner.companyName} Agent Access`,
    `Hello ${relationship.agent.name},\n\n${relationship.partner.companyName} has invited you to access its advertising inventory and booking portal powered by Adpinz.\n\nLogin Email: ${relationship.agent.email}\nLogin URL:\n${partnerOrigin(relationship.partner.slug, input.host, proto)}/login\n\nUse your registered email address and complete OTP verification to access your account.\n\nRegards,\n${relationship.partner.companyName}`
  ).catch(() => undefined);

  await logAudit({
    actorId: input.actorId,
    partnerId: input.partnerId,
    action: "AGENT_INVITATION_RESENT",
    entityType: "PartnerAgentRelationship",
    entityId: relationship.id,
    detail: relationship.agent.email,
  });

  return relationship;
}

export async function setAgentRelationshipStatus(input: {
  partnerId: string;
  relationshipId: string;
  actorId: string;
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED" | "REMOVED";
}) {
  const relationship = await db.partnerAgentRelationship.findFirst({
    where: { id: input.relationshipId, partnerId: input.partnerId },
    include: { agent: true, partner: true },
  });
  if (!relationship) throw Object.assign(new Error("Agent relationship not found."), { status: 404 });

  const now = new Date();
  const updated = await db.partnerAgentRelationship.update({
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
