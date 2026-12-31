import { jsonError, requireOnboardingPartner } from "@/lib/guards";
import { db } from "@/lib/db";
import { isPartnerAuthorized } from "@/lib/partner-onboarding";
import { partnerOrigin } from "@/lib/portal";

export async function POST(request: Request) {
  try {
    const { provider } = await requireOnboardingPartner();
    if (!isPartnerAuthorized(provider)) {
      return Response.json({ error: "Partner approval is required." }, { status: 403 });
    }
    const updated = await db.serviceProvider.update({
      where: { id: provider.id },
      data: { approvalWelcomeSeenAt: new Date() },
    });
    const host = request.headers.get("host");
    const proto = request.headers.get("x-forwarded-proto") || (process.env.NODE_ENV === "production" ? "https" : "http");
    return Response.json({
      ok: true,
      href: `${partnerOrigin(updated.slug, host, proto)}/dashboard`,
    });
  } catch (error) {
    return jsonError(error);
  }
}
