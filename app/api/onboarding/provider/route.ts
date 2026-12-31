import { auth } from "@/auth";
import { hasAssignedRole } from "@/lib/guards";
import { ensurePartnerApplication, onboardingDestinationForPartner } from "@/lib/partner-onboarding";
import { db } from "@/lib/db";

export async function POST() {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await hasAssignedRole(session.user.id, ["provider"]))) {
    return Response.json({ error: "Provider role required." }, { status: 403 });
  }
  await db.user.update({
    where: { id: session.user.id },
    data: { onboardingStatus: "COMPLETE" },
  });
  const provider = await ensurePartnerApplication(session.user.id);
  return Response.json({
    ok: true,
    href: onboardingDestinationForPartner(provider).path,
    slug: provider.slug,
  });
}
