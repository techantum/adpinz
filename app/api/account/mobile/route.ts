import { auth } from "@/auth";
import { db } from "@/lib/db";
import { hasValidStepUp } from "@/lib/step-up";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const user = await db.user.findUnique({ where: { id: session.user.id } });
  const verified = Boolean(user?.phoneVerifiedAt);
  const stepUpValid = await hasValidStepUp(session.user.id);
  return Response.json({
    canChange: !verified || stepUpValid,
    phoneVerified: verified,
  });
}
