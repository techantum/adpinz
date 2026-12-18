import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { consumeOtp, issueOtp } from "@/lib/otp";
import { maskEmail } from "@/lib/mask";
import { logAuthActivity } from "@/lib/activity";
import { sendNoticeEmail } from "@/lib/mail";
import { clearStepUp } from "@/lib/step-up";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json();
  const parsed = z.object({ email: z.string().email() }).safeParse(body);
  if (!parsed.success) return Response.json({ error: "Enter a valid new email address." }, { status: 400 });

  const email = parsed.data.email.toLowerCase();
  const taken = await prisma.user.findUnique({ where: { email } });
  if (taken) return Response.json({ error: "This email is already used by another Adpinz account." }, { status: 409 });

  await prisma.user.update({ where: { id: session.user.id }, data: { pendingEmail: email } });
  const result = await issueOtp(email, "EMAIL_CHANGE", "email");
  if (!result.ok) return Response.json({ error: result.error }, { status: 429 });
  return Response.json({ maskedEmail: maskEmail(email), ...result });
}

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = z.object({ otp: z.string().min(4) }).safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: "Enter the verification code sent to the new email." }, { status: 400 });

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user?.pendingEmail) return Response.json({ error: "Request an email change first." }, { status: 400 });

  const result = await consumeOtp(user.pendingEmail, parsed.data.otp, "EMAIL_CHANGE");
  if (!result.ok) return Response.json({ error: result.error }, { status: 400 });

  const previous = user.email;
  await prisma.user.update({
    where: { id: user.id },
    data: { email: user.pendingEmail, pendingEmail: null, emailVerified: new Date() },
  });
  await logAuthActivity({
    userId: user.id,
    email: user.pendingEmail,
    action: "EMAIL_CHANGED",
    detail: `${previous} → ${user.pendingEmail}`,
  });
  await sendNoticeEmail(
    previous,
    "Your Adpinz login email was changed",
    "Your Adpinz login email was changed. If this was not you, contact support."
  );
  await clearStepUp(user.id);
  return Response.json({ ok: true, email: user.pendingEmail });
}
