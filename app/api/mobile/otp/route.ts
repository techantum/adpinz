import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { issueOtp } from "@/lib/otp";
import { maskPhone, normalizePhone } from "@/lib/mask";

const schema = z.object({
  countryCode: z.string().default("+91"),
  phone: z.string().min(10),
  purpose: z.enum(["MOBILE_VERIFY", "MOBILE_CHANGE", "STEP_UP"]).default("MOBILE_VERIFY"),
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: "Enter a valid mobile number." }, { status: 400 });

  const phone = normalizePhone(parsed.data.phone);
  if (phone.length !== 10) return Response.json({ error: "Enter a valid 10-digit mobile number." }, { status: 400 });

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) return Response.json({ error: "Account not found." }, { status: 404 });

  const purpose = parsed.data.purpose;
  const destinationPhone = purpose === "STEP_UP" && user.phoneVerifiedAt && user.phone ? user.phone : phone;
  const destination = `${parsed.data.countryCode}${destinationPhone}`;

  if (purpose !== "STEP_UP") {
    const taken = await prisma.user.findFirst({
      where: { phone: destinationPhone, phoneVerifiedAt: { not: null }, id: { not: user.id } },
    });
    if (taken) {
      return Response.json({ error: "This mobile number is already associated with another Adpinz account." }, { status: 409 });
    }
  }

  const result = await issueOtp(destination, purpose, "sms");
  if (!result.ok) return Response.json({ error: result.error, cooldownSeconds: result.cooldownSeconds }, { status: 429 });

  return Response.json({
    maskedPhone: maskPhone(parsed.data.countryCode, destinationPhone),
    ...result,
  });
}
