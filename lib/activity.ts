import { db } from "@/lib/db";

export async function logAuthActivity(input: {
  userId?: string | null;
  email?: string | null;
  action: string;
  detail?: string | null;
}) {
  await db.authActivity.create({
    data: {
      userId: input.userId || undefined,
      email: input.email || undefined,
      action: input.action,
      detail: input.detail || undefined,
    },
  });
}
