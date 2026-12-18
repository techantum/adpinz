import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

export const STEP_UP_COOKIE = "adpinz-step-up";

export async function getStepUpMinutes() {
  const settings = await prisma.platformSetting.findUnique({ where: { id: "default" } });
  return settings?.stepUpMinutes ?? 15;
}

export async function hasValidStepUp(userId: string) {
  const grant = await prisma.stepUpGrant.findFirst({
    where: { userId, expiresAt: { gt: new Date() } },
    orderBy: { expiresAt: "desc" },
  });
  return Boolean(grant);
}

export async function createStepUp(userId: string) {
  const minutes = await getStepUpMinutes();
  const expiresAt = new Date(Date.now() + minutes * 60 * 1000);
  await prisma.stepUpGrant.deleteMany({ where: { userId } });
  await prisma.stepUpGrant.create({ data: { userId, expiresAt } });
  const store = await cookies();
  store.set(STEP_UP_COOKIE, expiresAt.toISOString(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
  return expiresAt;
}

export async function clearStepUp(userId?: string) {
  if (userId) await prisma.stepUpGrant.deleteMany({ where: { userId } });
  const store = await cookies();
  store.delete(STEP_UP_COOKIE);
}

export async function requireStepUp(userId: string) {
  const valid = await hasValidStepUp(userId);
  if (!valid) {
    throw Object.assign(new Error("Verify your mobile number to continue."), {
      status: 403,
      code: "STEP_UP_REQUIRED",
    });
  }
}
