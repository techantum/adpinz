import { prisma } from "@/lib/prisma";

export async function logAuthActivity(input: {
  userId?: string | null;
  email?: string | null;
  action: string;
  detail?: string | null;
}) {
  await prisma.authActivity.create({
    data: {
      userId: input.userId || undefined,
      email: input.email || undefined,
      action: input.action,
      detail: input.detail || undefined,
    },
  });
}
