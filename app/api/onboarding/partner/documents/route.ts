import { jsonError, requireOnboardingPartner } from "@/lib/guards";
import { db } from "@/lib/db";
import { serializeDocument, storePartnerDocument } from "@/lib/partner-onboarding-write";
import { isPartnerAuthorized, logOnboardingAudit } from "@/lib/partner-onboarding";

export async function POST(request: Request) {
  try {
    const { provider, user } = await requireOnboardingPartner();
    const form = await request.formData();
    const file = form.get("file");
    const documentCode = String(form.get("documentCode") || "");
    if (!(file instanceof File) || !documentCode) {
      return Response.json({ error: "Choose a document file and requirement." }, { status: 400 });
    }
    const created = await storePartnerDocument({
      provider,
      user: (await db.user.findUnique({ where: { id: user.id } }))!,
      file,
      documentCode,
      documentNumber: String(form.get("documentNumber") || ""),
      issueDate: String(form.get("issueDate") || "") || undefined,
      expiryDate: String(form.get("expiryDate") || "") || undefined,
    });
    return Response.json(serializeDocument(created));
  } catch (error) {
    return jsonError(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const { provider, user } = await requireOnboardingPartner();
    const id = new URL(request.url).searchParams.get("id") || "";
    const doc = await db.partnerDocument.findFirst({ where: { id, providerId: provider.id, isCurrent: true } });
    if (!doc) return Response.json({ error: "Document not found." }, { status: 404 });
    if (isPartnerAuthorized(provider) || ["UNDER_REVIEW", "SUBMITTED_FOR_APPROVAL", "RESUBMITTED"].includes(provider.onboardingStatus)) {
      return Response.json({ error: "Documents cannot be removed in the current status." }, { status: 403 });
    }
    if (doc.status === "VERIFIED") {
      return Response.json({ error: "Verified documents cannot be removed." }, { status: 403 });
    }
    await db.partnerDocument.update({ where: { id: doc.id }, data: { isCurrent: false, status: "NOT_UPLOADED" } });
    await logOnboardingAudit({
      actorId: user.id,
      partnerId: provider.id,
      action: "DOCUMENT_REMOVED",
      comment: doc.documentName,
      entityType: "PartnerDocument",
      entityId: doc.id,
    });
    return Response.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
