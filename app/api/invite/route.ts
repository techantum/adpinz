import { headers } from "next/headers";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { logAuthActivity } from "@/lib/activity";
import { portalOrigin } from "@/lib/portal";

export async function GET() {
  const session = await auth();
  if (!session?.user?.email) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const invitation = await prisma.invitation.findFirst({
    where: { email: session.user.email.toLowerCase(), status: "PENDING", expiresAt: { gt: new Date() } },
    include: { provider: true },
  });
  if (!invitation) return Response.json({ invitation: null });
  return Response.json({
    invitation: {
      id: invitation.id,
      companyName: invitation.provider.companyName,
      roleTitle: invitation.roleTitle,
    },
  });
}

export async function POST() {
  const session = await auth();
  if (!session?.user?.id || !session.user.email) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const invitation = await prisma.invitation.findFirst({
    where: { email: session.user.email.toLowerCase(), status: "PENDING", expiresAt: { gt: new Date() } },
    include: { provider: true },
  });
  if (!invitation) return Response.json({ error: "No pending invitation was found for this email." }, { status: 404 });

  const providerRole = await prisma.role.findUnique({ where: { slug: "provider" } });
  if (providerRole) {
    await prisma.userRole.upsert({
      where: { userId_roleId: { userId: session.user.id, roleId: providerRole.id } },
      update: {},
      create: { userId: session.user.id, roleId: providerRole.id },
    });
  }

  await prisma.providerMembership.upsert({
    where: { providerId_userId: { providerId: invitation.providerId, userId: session.user.id } },
    update: { roleTitle: invitation.roleTitle, status: "ACTIVE" },
    create: {
      providerId: invitation.providerId,
      userId: session.user.id,
      roleTitle: invitation.roleTitle,
    },
  });

  await prisma.partner.updateMany({
    where: { providerId: invitation.providerId, email: invitation.email },
    data: { userId: session.user.id, status: "ACTIVE" },
  });

  await prisma.invitation.update({ where: { id: invitation.id }, data: { status: "ACCEPTED" } });
  await prisma.user.update({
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

  const headerStore = await headers();
  const proto = headerStore.get("x-forwarded-proto") || (process.env.NODE_ENV === "production" ? "https" : "http");
  return Response.json({
    ok: true,
    href: `${portalOrigin("provider", headerStore.get("host"), proto)}/${invitation.provider.slug}/dashboard`,
  });
}
