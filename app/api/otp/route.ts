import { z } from "zod";
import { issueOtp } from "@/lib/otp";
import { prisma } from "@/lib/prisma";
import { maskEmail } from "@/lib/mask";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { detectPortal } from "@/lib/portal";

const schema = z.object({ email: z.string().email(), recaptchaToken: z.string().optional() });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  const captcha = await verifyRecaptcha(parsed.data.recaptchaToken, "login");
  if (!captcha.ok) return Response.json({ error: captcha.error }, { status: 400 });
  const email = parsed.data.email.toLowerCase();
  if (detectPortal(request.headers.get("host")) === "admin") {
    const admin = await prisma.user.findFirst({
      where: { email, roles: { some: { role: { slug: "superadmin" } } } },
    });
    if (!admin) {
      return Response.json({ error: "This email is not authorized for the Admin portal." }, { status: 403 });
    }
  }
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
