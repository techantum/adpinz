import { db, type InputJsonValue } from "@/lib/db";
import { jsonError, requireProvider } from "@/lib/guards";
import { hasValidStepUp } from "@/lib/step-up";
import { logOnboardingAudit, notifySuperAdmins, parseOnboardingData } from "@/lib/partner-onboarding";
import { serializeDocument } from "@/lib/partner-onboarding-write";
import { getPublicCatalog } from "@/lib/public-catalog";

export async function GET() {
  try {
    const { providerId } = await requireProvider();
    const provider = await db.serviceProvider.findUnique({ where: { id: providerId } });
    if (!provider) return Response.json({ error: "Partner not found." }, { status: 404 });
    const [requests, catalog, documents] = await Promise.all([
      db.partnerChangeRequest.findMany({ where: { providerId }, orderBy: { createdAt: "desc" } }),
      getPublicCatalog(),
      db.partnerDocument.findMany({ where: { providerId, isCurrent: true }, orderBy: { documentCode: "asc" } }),
    ]);
    return Response.json({
      provider: {
        companyName: provider.companyName,
        brandName: provider.brandName,
        description: provider.description,
        logoPath: provider.logoPath,
        contactName: provider.contactName,
        city: provider.city,
        approvedServices: provider.approvedServicesJson,
      },
      data: parseOnboardingData(provider),
      requests,
      documents: documents.map(serializeDocument),
      catalog: catalog.categories,
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const { user, provider, providerId } = await requireProvider();
    const body = await request.json();
    if (body.kind === "ordinary") {
      const updated = await db.serviceProvider.update({
        where: { id: providerId },
        data: {
          description: typeof body.description === "string" ? body.description : provider.description,
          logoPath: typeof body.logoPath === "string" ? body.logoPath : provider.logoPath,
          brandName: typeof body.brandName === "string" ? body.brandName : provider.brandName,
          contactName: typeof body.contactName === "string" ? body.contactName : provider.contactName,
        },
      });
      await logOnboardingAudit({
        actorId: user.id,
        partnerId: providerId,
        action: "PROFILE_UPDATED",
        comment: "Ordinary business profile fields updated.",
      });
      return Response.json({ ok: true, provider: updated });
    }

    if (!(await hasValidStepUp(user.id))) {
      return Response.json({ error: "Verify your mobile number to submit this change.", code: "STEP_UP_REQUIRED" }, { status: 403 });
    }

    if (body.kind === "sensitive") {
      const created = await db.partnerChangeRequest.create({
        data: {
          providerId,
          requestType: "SENSITIVE_PROFILE_CHANGE",
          status: "PENDING",
          payloadJson: (body.payload || {}) as InputJsonValue,
          supportingDocsJson: (body.supportingDocs || []) as InputJsonValue,
          requestedById: user.id,
        },
      });
      await notifySuperAdmins({
        title: "Sensitive Partner profile change",
        body: `${provider.companyName} requested a sensitive profile change.`,
        href: `/admin/providers/${providerId}?tab=Review`,
      });
      await logOnboardingAudit({
        actorId: user.id,
        partnerId: providerId,
        action: "SENSITIVE_CHANGE_REQUESTED",
        entityType: "PartnerChangeRequest",
        entityId: created.id,
      });
      return Response.json({ ok: true, request: created });
    }

    if (body.kind === "additional-services") {
      const subcategoryNames = Array.isArray(body.subcategoryNames) ? body.subcategoryNames.map(String) : [];
      if (!subcategoryNames.length) return Response.json({ error: "Select at least one additional service." }, { status: 400 });
      const created = await db.partnerChangeRequest.create({
        data: {
          providerId,
          requestType: "ADDITIONAL_SERVICES",
          status: "PENDING",
          payloadJson: {
            subcategoryIds: body.subcategoryIds || [],
            subcategoryNames,
            notes: body.notes || "",
          } as InputJsonValue,
          supportingDocsJson: (body.supportingDocs || []) as InputJsonValue,
          requestedById: user.id,
        },
      });
      await notifySuperAdmins({
        title: "Additional services requested",
        body: `${provider.companyName} requested additional advertising services.`,
        href: `/admin/providers/${providerId}?tab=Review`,
      });
      await logOnboardingAudit({
        actorId: user.id,
        partnerId: providerId,
        action: "ADDITIONAL_SERVICES_REQUESTED",
        entityType: "PartnerChangeRequest",
        entityId: created.id,
      });
      return Response.json({ ok: true, request: created });
    }

    return Response.json({ error: "Unknown profile action." }, { status: 400 });
  } catch (error) {
    return jsonError(error);
  }
}
