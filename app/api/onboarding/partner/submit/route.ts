import { jsonError, requireOnboardingPartner } from "@/lib/guards";
import { db } from "@/lib/db";
import { loadOnboardingBundle, submitOnboardingApplication } from "@/lib/partner-onboarding-write";
import type { PartnerOnboardingData } from "@/lib/partner-onboarding";

export async function POST(request: Request) {
  try {
    const { provider, user } = await requireOnboardingPartner();
    const body = (await request.json().catch(() => ({}))) as { agreements?: PartnerOnboardingData["agreements"] };
    const freshUser = await db.user.findUnique({ where: { id: user.id } });
    if (!freshUser) return Response.json({ error: "Account not found." }, { status: 404 });
    const updated = await submitOnboardingApplication(provider, freshUser, body.agreements);
    return Response.json(await loadOnboardingBundle(updated, freshUser));
  } catch (error) {
    return jsonError(error);
  }
}
