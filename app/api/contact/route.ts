import { z } from "zod";
import { sendContactEmail } from "@/lib/mail";
import { verifyRecaptcha } from "@/lib/recaptcha";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(10),
  recaptchaToken: z.string().optional(),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return Response.json({ error: "Enter your name, email, and a short message." }, { status: 400 });
  }
  const captcha = await verifyRecaptcha(parsed.data.recaptchaToken, "contact");
  if (!captcha.ok) return Response.json({ error: captcha.error }, { status: 400 });

  try {
    await sendContactEmail({
      name: parsed.data.name.trim(),
      email: parsed.data.email.toLowerCase(),
      phone: parsed.data.phone?.trim(),
      message: parsed.data.message.trim(),
    });
  } catch {
    return Response.json({ error: "We could not send your message right now. Please try again." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
