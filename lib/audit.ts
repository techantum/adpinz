import { prisma } from "@/lib/prisma";

export async function logAudit(input: {
  actorId?: string | null;
  partnerId?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  detail?: string | null;
}) {
  await prisma.auditEvent.create({
    data: {
      actorId: input.actorId || undefined,
      partnerId: input.partnerId || undefined,
      action: input.action,
      entityType: input.entityType,
      entityId: input.entityId || undefined,
      detail: input.detail || undefined,
    },
  });
}

export async function notifyUser(input: { userId: string; title: string; body: string; href?: string | null }) {
  await prisma.notification.create({
    data: {
      userId: input.userId,
      title: input.title,
      body: input.body,
      href: input.href || undefined,
    },
  });
}
