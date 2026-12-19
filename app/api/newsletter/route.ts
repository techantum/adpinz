import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendNoticeEmail } from "@/lib/mail";
import { verifyRecaptcha } from "@/lib/recaptcha";

const schema = z.object({ email: z.string().email(), recaptchaToken: z.string().optional() });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: "Enter a valid email." }, { status: 400 });
  const captcha = await verifyRecaptcha(parsed.data.recaptchaToken, "newsletter");
  if (!captcha.ok) return Response.json({ error: captcha.error }, { status: 400 });
  const email = parsed.data.email.toLowerCase();
  await prisma.newsletterSubscriber.upsert({
    where: { email },
    update: {},
    create: { email },
  });
  try {
    await sendNoticeEmail(email, "You're subscribed to Adpinz", "Thanks for subscribing to Adpinz marketplace updates.");
  } catch {
    // Subscription is stored even if the welcome email is delayed.
  }
  return Response.json({ ok: true });
}
