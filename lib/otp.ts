import { OtpPurpose } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { resendConfigured, sendOtpEmail } from "@/lib/mail";
import { sendOtpSms } from "@/lib/sms";

export type OtpIssueResult = {
  ok: boolean;
  error?: string;
  expiresIn?: number;
  cooldownSeconds?: number;
  maskedDestination?: string;
  devOtp?: string;
};

async function settings() {
  const row = await prisma.platformSetting.findUnique({ where: { id: "default" } });
  return {
    expiryMinutes: row?.otpExpiryMinutes ?? 10,
    maxAttempts: row?.otpMaxAttempts ?? 5,
    maxResends: row?.otpMaxResends ?? 5,
    cooldownSeconds: row?.resendCooldownSeconds ?? 30,
  };
}

export function generateOtp() {
  if (process.env.AUTH_DEV_OTP) return process.env.AUTH_DEV_OTP;
  return String(Math.floor(100000 + Math.random() * 900000));
}

export async function issueOtp(destination: string, purpose: OtpPurpose, channel: "email" | "sms") {
  const cfg = await settings();
  const now = new Date();
  const throttle = await prisma.otpThrottle.findUnique({
    where: { destination_purpose: { destination, purpose } },
  });

  if (throttle?.lockedUntil && throttle.lockedUntil > now) {
    return { ok: false, error: "Too many attempts. Please wait and request a new code." } satisfies OtpIssueResult;
  }

  if (throttle) {
    const elapsed = (now.getTime() - throttle.lastSentAt.getTime()) / 1000;
    if (elapsed < cfg.cooldownSeconds) {
      return {
        ok: false,
        error: `Please wait ${Math.ceil(cfg.cooldownSeconds - elapsed)} seconds before requesting another code.`,
        cooldownSeconds: Math.ceil(cfg.cooldownSeconds - elapsed),
      } satisfies OtpIssueResult;
    }
    const windowAge = now.getTime() - throttle.windowStart.getTime();
    const sendCount = windowAge > 60 * 60 * 1000 ? 0 : throttle.sendCount;
    if (sendCount >= cfg.maxResends) {
      return { ok: false, error: "Resend limit reached. Please try again later." } satisfies OtpIssueResult;
    }
  }

  const code = generateOtp();
  await prisma.otpToken.deleteMany({ where: { destination, purpose, consumedAt: null } });
  await prisma.otpToken.create({
    data: {
      destination,
      purpose,
      code,
      expiresAt: new Date(Date.now() + cfg.expiryMinutes * 60 * 1000),
    },
  });

  const windowExpired = !throttle || now.getTime() - throttle.windowStart.getTime() > 60 * 60 * 1000;
  await prisma.otpThrottle.upsert({
    where: { destination_purpose: { destination, purpose } },
    update: {
      sendCount: windowExpired ? 1 : { increment: 1 },
      windowStart: windowExpired ? now : throttle.windowStart,
      lastSentAt: now,
      lockedUntil: null,
    },
    create: { destination, purpose, sendCount: 1, lastSentAt: now, windowStart: now },
  });

  try {
    if (channel === "email") await sendOtpEmail(destination, code);
    else await sendOtpSms(destination, code);
  } catch {
    const allowDevOtp = process.env.NODE_ENV !== "production" && Boolean(process.env.AUTH_DEV_OTP);
    if (!allowDevOtp) {
      return {
        ok: false,
        error: channel === "email" ? "We could not send the email right now. Please try again." : "We could not send the SMS right now. Please try again.",
      } satisfies OtpIssueResult;
    }
  }

  return {
    ok: true,
    expiresIn: cfg.expiryMinutes * 60,
    cooldownSeconds: cfg.cooldownSeconds,
    devOtp: process.env.NODE_ENV !== "production" && !resendConfigured() ? code : undefined,
  } satisfies OtpIssueResult;
}

export async function consumeOtp(destination: string, code: string, purpose: OtpPurpose) {
  const cfg = await settings();
  const throttle = await prisma.otpThrottle.findUnique({
    where: { destination_purpose: { destination, purpose } },
  });
  if (throttle?.lockedUntil && throttle.lockedUntil > new Date()) {
    return { ok: false, error: "Too many attempts. Request a new code to continue." };
  }

  const token = await prisma.otpToken.findFirst({
    where: { destination, purpose, consumedAt: null },
    orderBy: { createdAt: "desc" },
  });

  if (!token) return { ok: false, error: "The verification code is invalid. Request a new code to continue." };
  if (token.expiresAt < new Date()) {
    return { ok: false, error: "The verification code has expired. Request a new code to continue." };
  }

  if (token.code !== code.trim()) {
    const attempts = token.attempts + 1;
    await prisma.otpToken.update({ where: { id: token.id }, data: { attempts } });
    if (attempts >= cfg.maxAttempts) {
      await prisma.otpThrottle.update({
        where: { destination_purpose: { destination, purpose } },
        data: { lockedUntil: new Date(Date.now() + 15 * 60 * 1000) },
      });
      return { ok: false, error: "Too many incorrect attempts. Request a new code to continue." };
    }
    return { ok: false, error: "The verification code is incorrect. Please try again." };
  }

  await prisma.otpToken.update({ where: { id: token.id }, data: { consumedAt: new Date() } });
  await prisma.otpToken.deleteMany({ where: { destination, purpose, id: { not: token.id } } });
  return { ok: true };
}
