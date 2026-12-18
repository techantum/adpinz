import { z } from "zod";
import { consumeOtp } from "@/lib/otp";
import { issueLoginTicket } from "@/lib/login-ticket";

const schema = z.object({
  email: z.string().email(),
  otp: z.string().min(4).max(8),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return Response.json({ error: "Enter the verification code sent to your email." }, { status: 400 });
  }
  const email = parsed.data.email.toLowerCase();
  const result = await consumeOtp(email, parsed.data.otp, "EMAIL_LOGIN");
  if (!result.ok) return Response.json({ error: result.error }, { status: 400 });
  await issueLoginTicket(email);
  return Response.json({ ok: true });
}
