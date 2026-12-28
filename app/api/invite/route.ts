import { headers } from "next/headers";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { logAuthActivity } from "@/lib/activity";
import { partnerOrigin } from "@/lib/portal";
import { logAudit, notifyUser } from "@/lib/audit";

export async function GET() {
  const session = await auth();
  if (!session?.user?.email) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const invitation = await db.invitation.findFirst({
    where: { email: session.user.email.toLowerCase(), status: "PENDING", expiresAt: { gt: new Date() } },
    include: { provider: true },
  });
  if (invitation) {
    return Response.json({
      invitation: {
        id: invitation.id,
        companyName: invitation.provider.companyName,
        roleTitle: invitation.roleTitle,
        kind: "staff",
      },
    });
  }

  const agentInvite = await db.partnerAgentRelationship.findFirst({
    where: {
      status: "INVITED",
      agent: { email: session.user.email.toLowerCase() },
    },
    include: { partner: true, agent: true },
  });
  if (!agentInvite) return Response.json({ invitation: null });
  return Response.json({
    invitation: {
      id: agentInvite.id,
      companyName: agentInvite.partner.companyName,
      roleTitle: "Agent",
      kind: "agent",
    },
  });
}

export async function POST() {
  const session = await auth();
  if (!session?.user?.id || !session.user.email) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const headerStore = await headers();
  const proto = headerStore.get("x-forwarded-proto") || (process.env.NODE_ENV === "production" ? "https" : "http");
  const host = headerStore.get("host");

  const invitation = await db.invitation.findFirst({
    where: { email: session.user.email.toLowerCase(), status: "PENDING", expiresAt: { gt: new Date() } },
    include: { provider: true },
  });

  if (invitation) {
    const providerRole = await db.role.findUnique({ where: { slug: "provider" } });
    if (providerRole) {
      await db.userRole.upsert({
        where: { userId_roleId: { userId: session.user.id, roleId: providerRole.id } },
        update: {},
        create: { userId: session.user.id, roleId: providerRole.id },
      });
    }

    await db.providerMembership.upsert({
      where: { providerId_userId: { providerId: invitation.providerId, userId: session.user.id } },
      update: { roleTitle: invitation.roleTitle, status: "ACTIVE" },
      create: {
        providerId: invitation.providerId,
        userId: session.user.id,
        roleTitle: invitation.roleTitle,
      },
    });

    await db.partner.updateMany({
      where: { providerId: invitation.providerId, email: invitation.email },
      data: { userId: session.user.id, status: "ACTIVE" },
    });

    await db.invitation.update({ where: { id: invitation.id }, data: { status: "ACCEPTED" } });
    await db.user.update({
      where: { id: session.user.id },
      data: {
        activeRoleId: providerRole?.id,
        onboardingStatus: "COMPLETE",
        name: session.user.name || invitation.email.split("@")[0],
      },
    });

    await logAuthActivity({
      userId: session.user.id,
      email: session.user.email,
      action: "INVITATION_ACCEPTED",
      detail: invitation.provider.companyName,
    });

    return Response.json({
      ok: true,
      href: `${partnerOrigin(invitation.provider.slug, host, proto)}/dashboard`,
    });
  }

  const agentInvite = await db.partnerAgentRelationship.findFirst({
    where: {
      status: "INVITED",
      agent: { userId: session.user.id },
    },
    include: { partner: true, agent: true },
  });
  if (!agentInvite) return Response.json({ error: "No pending invitation was found for this email." }, { status: 404 });

  const agentRole = await db.role.findUnique({ where: { slug: "agent" } });
  if (agentRole) {
    await db.userRole.upsert({
      where: { userId_roleId: { userId: session.user.id, roleId: agentRole.id } },
      update: {},
      create: { userId: session.user.id, roleId: agentRole.id },
    });
  }

  const now = new Date();
  await db.partnerAgentRelationship.update({
    where: { id: agentInvite.id },
    data: { status: "ACTIVE", acceptedAt: now, activatedAt: now },
  });
  await db.user.update({
    where: { id: session.user.id },
    data: {
      activeRoleId: agentRole?.id || undefined,
      onboardingStatus: "COMPLETE",
    },
  });

  await logAudit({
    actorId: session.user.id,
    partnerId: agentInvite.partnerId,
    action: "AGENT_ACCEPTED",
    entityType: "PartnerAgentRelationship",
    entityId: agentInvite.id,
    detail: agentInvite.partner.companyName,
  });
  await notifyUser({
    userId: agentInvite.partner.userId,
    title: "Agent accepted invitation",
    body: `${agentInvite.agent.name} accepted access to ${agentInvite.partner.companyName}.`,
    href: "/agents",
  });
  await notifyUser({
    userId: session.user.id,
    title: "Partner access approved",
    body: `You can now access ${agentInvite.partner.companyName}.`,
    href: "/dashboard",
  });

  return Response.json({
    ok: true,
    href: `${partnerOrigin(agentInvite.partner.slug, host, proto)}/dashboard`,
  });
}
