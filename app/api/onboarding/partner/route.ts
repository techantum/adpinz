import { jsonError, requireOnboardingPartner } from "@/lib/guards";
import { db } from "@/lib/db";
import { loadOnboardingBundle, saveOnboardingDraft } from "@/lib/partner-onboarding-write";
import type { PartnerOnboardingData } from "@/lib/partner-onboarding";

export async function GET() {
  try {
    const { provider, user } = await requireOnboardingPartner();
    const freshUser = await db.user.findUnique({ where: { id: user.id } });
    if (!freshUser) return Response.json({ error: "Account not found." }, { status: 404 });
    return Response.json(await loadOnboardingBundle(provider, freshUser));
  } catch (error) {
    return jsonError(error);
  }
}

export async function PUT(request: Request) {
  try {
    const { provider, user } = await requireOnboardingPartner();
    const body = (await request.json()) as PartnerOnboardingData;
    const updated = await saveOnboardingDraft(provider, (await db.user.findUnique({ where: { id: user.id } }))!, body);
    const freshUser = await db.user.findUnique({ where: { id: user.id } });
    return Response.json(await loadOnboardingBundle(updated, freshUser!));
  } catch (error) {
    return jsonError(error);
  }
}
