import { z } from "zod";
import { issueOtp } from "@/lib/otp";
import { prisma } from "@/lib/prisma";
import { maskEmail } from "@/lib/mask";
import { verifyRecaptcha } from "@/lib/recaptcha";

const schema = z.object({ email: z.string().email(), recaptchaToken: z.string().optional() });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  const captcha = await verifyRecaptcha(parsed.data.recaptchaToken, "login");
  if (!captcha.ok) return Response.json({ error: captcha.error }, { status: 400 });
  const email = parsed.data.email.toLowerCase();
  const result = await issueOtp(email, "EMAIL_LOGIN", "email");
  if (!result.ok) {
    return Response.json({ error: result.error, cooldownSeconds: result.cooldownSeconds }, { status: 429 });
  }
  const user = await prisma.user.findUnique({ where: { email } });
  return Response.json({
    email,
    knownUser: Boolean(user),
    maskedEmail: maskEmail(email),
    ...result,
  });
}
