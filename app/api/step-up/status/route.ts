import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { hasValidStepUp } from "@/lib/step-up";
import { maskPhone } from "@/lib/mask";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  return Response.json({
    phoneVerified: Boolean(user?.phoneVerifiedAt),
    phone: user?.phone || null,
    countryCode: user?.phoneCountryCode || "+91",
    maskedPhone: user?.phone ? maskPhone(user.phoneCountryCode || "+91", user.phone) : null,
    stepUpValid: await hasValidStepUp(session.user.id),
  });
}
