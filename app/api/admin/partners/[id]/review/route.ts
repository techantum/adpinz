import { db, type InputJsonValue } from "@/lib/db";
import { jsonError, requireRole } from "@/lib/guards";
import {
  computeOnboardingEvaluation,
  listDocumentRequirements,
  logOnboardingAudit,
  maskBankAccount,
  maskPan,
  notifyPartner,
  parseOnboardingData,
  type StepKey,
} from "@/lib/partner-onboarding";
import { serializeDocument } from "@/lib/partner-onboarding-write";
import { uniqueProviderSlug } from "@/lib/provider-slug";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(["superadmin"]);
    const { id } = await context.params;
    const provider = await db.serviceProvider.findUnique({ where: { id }, include: { user: true } });
    if (!provider) return Response.json({ error: "Partner not found." }, { status: 404 });
    const [requirements, documents, changeRequests, history] = await Promise.all([
      listDocumentRequirements(false),
      db.partnerDocument.findMany({ where: { providerId: id }, orderBy: [{ documentCode: "asc" }, { version: "desc" }] }),
      db.partnerChangeRequest.findMany({ where: { providerId: id }, orderBy: { createdAt: "desc" } }),
      db.auditEvent.findMany({ where: { partnerId: id }, orderBy: { createdAt: "desc" }, take: 80 }),
    ]);
    const current = documents.filter((doc) => doc.isCurrent);
    const evaluation = computeOnboardingEvaluation(provider, provider.user, requirements, current);
    const data = parseOnboardingData(provider);
    return Response.json({
      partner: {
        id: provider.id,
        companyName: provider.companyName,
        partnerCode: provider.partnerCode,
        applicationId: provider.applicationId,
        slug: provider.slug,
        onboardingStatus: provider.onboardingStatus,
        accountStatus: provider.accountStatus,
        kycStatus: provider.kycStatus,
        submittedAt: provider.submittedAt,
        submissionVersion: provider.submissionVersion,
        rejectionReason: provider.rejectionReason,
        rejectionNotes: provider.rejectionNotes,
        resubmissionAllowed: provider.resubmissionAllowed,
        approvalComments: provider.approvalComments,
      },
      user: {
        email: provider.user.email,
        emailVerified: Boolean(provider.user.emailVerified),
        phone: provider.user.phone,
        phoneVerified: Boolean(provider.user.phoneVerifiedAt),
      },
      data: {
        ...data,
        business: { ...data.business, panNumber: maskPan(data.business?.panNumber) },
        bank: { ...data.bank, accountNumber: maskBankAccount(data.bank?.accountNumber), confirmAccountNumber: maskBankAccount(data.bank?.confirmAccountNumber) },
      },
      evaluation,
      documents: current.map(serializeDocument),
      documentHistory: documents.map(serializeDocument),
      changeRequests,
      history: history.map((event) => ({
        id: event.id,
        action: event.action,
        detail: event.detail || "",
        createdAt: event.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireRole(["superadmin"]);
    const { id } = await context.params;
    const body = await request.json();
    const provider = await db.serviceProvider.findUnique({ where: { id }, include: { user: true } });
    if (!provider) return Response.json({ error: "Partner not found." }, { status: 404 });
    const action = String(body.action || "");

    if (action === "document") {
      const doc = await db.partnerDocument.findFirst({ where: { id: String(body.documentId), providerId: id, isCurrent: true } });
      if (!doc) return Response.json({ error: "Document not found." }, { status: 404 });
      const status = String(body.status || "");
      if (!["VERIFIED", "CORRECTION_REQUIRED", "REJECTED", "NOT_APPLICABLE", "UNDER_REVIEW"].includes(status)) {
        return Response.json({ error: "Select a valid document review action." }, { status: 400 });
      }
      if ((status === "CORRECTION_REQUIRED" || status === "REJECTED") && !String(body.reason || "").trim()) {
        return Response.json({ error: "Enter a reason for the Partner." }, { status: 400 });
      }
      await db.partnerDocument.update({
        where: { id: doc.id },
        data: {
          status,
          reviewerId: admin.id,
          reviewedAt: new Date(),
          reviewerComments: String(body.comments || ""),
          correctionReason: String(body.reason || ""),
        },
      });
      if (status === "CORRECTION_REQUIRED" || status === "REJECTED") {
        await db.serviceProvider.update({
          where: { id },
          data: { onboardingStatus: "CHANGES_REQUIRED" },
        });
        await notifyPartner({
          userId: provider.userId,
          email: provider.user.email,
          title: "Document correction required",
          body: `${doc.documentName}: ${String(body.reason || "Please replace this document.")}`,
          href: "/onboarding?mode=corrections",
          emailSubject: "Adpinz Partner document correction required",
        });
      }
      await logOnboardingAudit({
        actorId: admin.id,
        partnerId: id,
        action: `DOCUMENT_${status}`,
        comment: `${doc.documentName}${body.reason ? ` · ${body.reason}` : ""}`,
        entityType: "PartnerDocument",
        entityId: doc.id,
      });
      return Response.json({ ok: true });
    }

    if (action === "corrections") {
      const sections = Array.isArray(body.sections) ? body.sections : [];
      if (!sections.length || !String(body.reason || "").trim()) {
        return Response.json({ error: "Select sections and enter a correction reason." }, { status: 400 });
      }
      const data = parseOnboardingData(provider);
      const corrections = [
        ...(data.review?.sectionCorrections || []).filter((item) => item.resolved),
        ...sections.map((section: StepKey) => ({
          section,
          reason: String(body.reason),
          requestedAt: new Date().toISOString(),
          requestedById: admin.id,
          resolved: false,
        })),
      ];
      await db.serviceProvider.update({
        where: { id },
        data: {
          onboardingStatus: "CHANGES_REQUIRED",
          onboardingDataJson: { ...data, review: { ...data.review, sectionCorrections: corrections, lastAdminComments: String(body.reason) } } as InputJsonValue,
        },
      });
      await notifyPartner({
        userId: provider.userId,
        email: provider.user.email,
        title: "Changes required",
        body: String(body.reason),
        href: "/onboarding?mode=corrections",
        emailSubject: "Adpinz Partner application needs changes",
      });
      await logOnboardingAudit({
        actorId: admin.id,
        partnerId: id,
        action: "CORRECTIONS_REQUESTED",
        previousStatus: provider.onboardingStatus,
        newStatus: "CHANGES_REQUIRED",
        comment: String(body.reason),
      });
      return Response.json({ ok: true });
    }

    if (action === "verify-section") {
      const section = String(body.section || "") as StepKey;
      const data = parseOnboardingData(provider);
      await db.serviceProvider.update({
        where: { id },
        data: {
          onboardingDataJson: {
            ...data,
            review: {
              ...data.review,
              verifiedSections: {
                ...(data.review?.verifiedSections || {}),
                [section]: { verifiedAt: new Date().toISOString(), verifiedById: admin.id },
              },
            },
            bank: section === "bank" ? { ...data.bank, bankReviewed: true, bankReviewedById: admin.id, bankReviewedAt: new Date().toISOString() } : data.bank,
          } as InputJsonValue,
        },
      });
      await logOnboardingAudit({
        actorId: admin.id,
        partnerId: id,
        action: "SECTION_VERIFIED",
        comment: section,
      });
      return Response.json({ ok: true });
    }

    if (action === "approve") {
      const [requirements, documents] = await Promise.all([
        listDocumentRequirements(false),
        db.partnerDocument.findMany({ where: { providerId: id, isCurrent: true } }),
      ]);
      const evaluation = computeOnboardingEvaluation(provider, provider.user, requirements, documents);
      if (!evaluation.canApprove) {
        return Response.json({ error: evaluation.approvalBlockers[0] || "Approval requirements are incomplete.", blockers: evaluation.approvalBlockers }, { status: 400 });
      }
      const data = parseOnboardingData(provider);
      const services = data.services?.subcategoryNames || [];
      const slug = provider.slug || (await uniqueProviderSlug(provider.companyName, provider.id));
      const updated = await db.serviceProvider.update({
        where: { id },
        data: {
          onboardingStatus: "APPROVED",
          kycStatus: "APPROVED",
          accountStatus: "ACTIVE",
          isVerified: true,
          isDraft: false,
          loginEnabled: true,
          slug,
          approvedAt: new Date(),
          approvedById: admin.id,
          approvalComments: String(body.comments || ""),
          approvedServicesJson: services as InputJsonValue,
          servicesJson: services as InputJsonValue,
          primaryCategory: services.join(", "),
          approvalWelcomeSeenAt: null,
        },
      });
      await notifyPartner({
        userId: provider.userId,
        email: provider.user.email,
        title: "Partner application approved",
        body: "Your Adpinz Partner account is approved. You can now access the operational dashboard.",
        href: "/onboarding/approved",
        emailSubject: "Your Adpinz Partner account is approved",
      });
      await logOnboardingAudit({
        actorId: admin.id,
        partnerId: id,
        action: "PARTNER_APPROVED",
        previousStatus: provider.onboardingStatus,
        newStatus: "APPROVED",
        comment: String(body.comments || ""),
      });
      return Response.json({ ok: true, partner: updated });
    }

    if (action === "reject") {
      if (!String(body.reason || "").trim()) return Response.json({ error: "Enter a rejection reason." }, { status: 400 });
      await db.serviceProvider.update({
        where: { id },
        data: {
          onboardingStatus: "REJECTED",
          kycStatus: "REJECTED",
          accountStatus: "INACTIVE",
          rejectedAt: new Date(),
          rejectedById: admin.id,
          rejectionReason: String(body.reason),
          rejectionNotes: String(body.notes || ""),
          resubmissionAllowed: body.resubmissionAllowed !== false,
        },
      });
      await notifyPartner({
        userId: provider.userId,
        email: provider.user.email,
        title: "Partner application rejected",
        body: String(body.reason),
        href: "/onboarding/status",
        emailSubject: "Adpinz Partner application update",
      });
      await logOnboardingAudit({
        actorId: admin.id,
        partnerId: id,
        action: "PARTNER_REJECTED",
        previousStatus: provider.onboardingStatus,
        newStatus: "REJECTED",
        comment: String(body.reason),
      });
      return Response.json({ ok: true });
    }

    if (action === "change-request") {
      const change = await db.partnerChangeRequest.findFirst({ where: { id: String(body.requestId), providerId: id } });
      if (!change) return Response.json({ error: "Change request not found." }, { status: 404 });
      const status = String(body.status || "");
      if (!["APPROVED", "REJECTED", "CHANGES_REQUIRED"].includes(status)) {
        return Response.json({ error: "Select a valid change request decision." }, { status: 400 });
      }
      await db.partnerChangeRequest.update({
        where: { id: change.id },
        data: {
          status,
          reviewedById: admin.id,
          reviewedAt: new Date(),
          reviewerComments: String(body.comments || ""),
        },
      });
      if (status === "APPROVED" && change.requestType === "ADDITIONAL_SERVICES") {
        const payload = (change.payloadJson && typeof change.payloadJson === "object" ? change.payloadJson : {}) as {
          subcategoryNames?: string[];
        };
        const current = Array.isArray(provider.approvedServicesJson) ? provider.approvedServicesJson.map(String) : [];
        const next = [...new Set([...current, ...(payload.subcategoryNames || [])])];
        await db.serviceProvider.update({
          where: { id },
          data: {
            approvedServicesJson: next as InputJsonValue,
            servicesJson: next as InputJsonValue,
            primaryCategory: next.join(", "),
          },
        });
      }
      if (status === "APPROVED" && change.requestType === "SENSITIVE_PROFILE_CHANGE") {
        const payload = (change.payloadJson && typeof change.payloadJson === "object" ? change.payloadJson : {}) as Record<string, string>;
        await db.serviceProvider.update({
          where: { id },
          data: {
            ...(payload.companyName ? { companyName: payload.companyName } : {}),
            ...(payload.panNumber ? { panNumber: payload.panNumber } : {}),
            ...(payload.gstNumber ? { gstNumber: payload.gstNumber } : {}),
            ...(payload.address ? { address: payload.address } : {}),
            ...(payload.bankAccount ? { bankAccount: payload.bankAccount } : {}),
          },
        });
      }
      await notifyPartner({
        userId: provider.userId,
        email: provider.user.email,
        title: "Change request updated",
        body: `Your ${change.requestType.replace(/_/g, " ").toLowerCase()} request was ${status.toLowerCase().replace(/_/g, " ")}.`,
        href: `/${provider.slug}/business-profile`,
      });
      await logOnboardingAudit({
        actorId: admin.id,
        partnerId: id,
        action: "CHANGE_REQUEST_REVIEWED",
        comment: `${change.requestType} ${status}`,
        entityType: "PartnerChangeRequest",
        entityId: change.id,
      });
      return Response.json({ ok: true });
    }

    return Response.json({ error: "Unknown review action." }, { status: 400 });
  } catch (error) {
    return jsonError(error);
  }
}
