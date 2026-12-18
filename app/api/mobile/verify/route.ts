import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { consumeOtp } from "@/lib/otp";
import { normalizePhone } from "@/lib/mask";
import { createStepUp } from "@/lib/step-up";
import { logAuthActivity } from "@/lib/activity";

const schema = z.object({
  countryCode: z.string().default("+91"),
  phone: z.string().optional(),
  otp: z.string().min(4).max(8),
  purpose: z.enum(["MOBILE_VERIFY", "MOBILE_CHANGE", "STEP_UP"]).default("MOBILE_VERIFY"),
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: "Enter the verification code sent to your mobile." }, { status: 400 });

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) return Response.json({ error: "Account not found." }, { status: 404 });

  const purpose = parsed.data.purpose;
  const phone = purpose === "STEP_UP" && user.phone ? user.phone : normalizePhone(parsed.data.phone || "");
  if (!phone) return Response.json({ error: "Enter a valid mobile number." }, { status: 400 });
  const destination = `${parsed.data.countryCode}${phone}`;

  const result = await consumeOtp(destination, parsed.data.otp, purpose);
  if (!result.ok) return Response.json({ error: result.error }, { status: 400 });

  if (purpose !== "STEP_UP") {
    await prisma.user.update({
      where: { id: user.id },
      data: {
        phone,
        phoneCountryCode: parsed.data.countryCode,
        phoneVerifiedAt: new Date(),
      },
    });
    await logAuthActivity({
      userId: user.id,
      email: user.email,
      action: purpose === "MOBILE_CHANGE" ? "MOBILE_CHANGED" : "MOBILE_VERIFIED",
      detail: destination,
    });
  } else {
    await logAuthActivity({
      userId: user.id,
      email: user.email,
      action: "CRITICAL_VERIFICATION",
      detail: "Mobile OTP step-up completed.",
    });
  }

  const expiresAt = await createStepUp(user.id);
  return Response.json({ ok: true, expiresAt });
}
