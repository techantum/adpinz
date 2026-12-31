import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { db, type InputJsonValue, type ServiceProvider, type User } from "@/lib/db";
import {
  AGREEMENT_VERSION,
  computeOnboardingEvaluation,
  isPartnerAuthorized,
  listDocumentRequirements,
  logOnboardingAudit,
  notifyPartner,
  notifySuperAdmins,
  parseOnboardingData,
  validateDocumentFile,
  type PartnerOnboardingData,
  type StepKey,
} from "@/lib/partner-onboarding";
import { getMasterDropdowns } from "@/lib/master-data";
import { getPublicCatalog } from "@/lib/public-catalog";
import { uniqueProviderSlug } from "@/lib/provider-slug";

const EDITABLE_STATUSES = new Set([
  "PROFILE_INCOMPLETE",
  "DRAFT",
  "VERIFICATION_PENDING",
  "CHANGES_REQUIRED",
  "REJECTED",
]);

export function partnerCanEditOnboarding(partner: ServiceProvider) {
  if (isPartnerAuthorized(partner)) return false;
  if (partner.onboardingStatus === "REJECTED" && !partner.resubmissionAllowed) return false;
  return EDITABLE_STATUSES.has(partner.onboardingStatus);
}

export async function loadOnboardingBundle(provider: ServiceProvider, user: User) {
  const [requirements, documents, catalog, masters] = await Promise.all([
    listDocumentRequirements(false),
    db.partnerDocument.findMany({
      where: { providerId: provider.id },
      orderBy: [{ documentCode: "asc" }, { version: "desc" }],
    }),
    getPublicCatalog(),
    getMasterDropdowns({
      groups: [
        "state",
        "city",
        "business_type",
        "gst_registration_status",
        "bank_account_type",
        "advertising_business_nature",
        "inventory_ownership_type",
      ],
    }),
  ]);
  const currentDocuments = documents.filter((doc) => doc.isCurrent);
  const evaluation = computeOnboardingEvaluation(provider, user, requirements, currentDocuments);
  const data = parseOnboardingData(provider);
  return {
    provider: {
      id: provider.id,
      slug: provider.slug,
      partnerCode: provider.partnerCode,
      applicationId: provider.applicationId,
      companyName: provider.companyName,
      onboardingStatus: provider.onboardingStatus,
      accountStatus: provider.accountStatus,
      kycStatus: provider.kycStatus,
      submittedAt: provider.submittedAt,
      submissionVersion: provider.submissionVersion,
      rejectionReason: provider.rejectionReason,
      resubmissionAllowed: provider.resubmissionAllowed,
      approvalWelcomeSeenAt: provider.approvalWelcomeSeenAt,
      approvedServices: provider.approvedServicesJson,
    },
    user: {
      id: user.id,
      email: user.email,
      emailVerified: Boolean(user.emailVerified),
      phone: user.phone,
      phoneCountryCode: user.phoneCountryCode,
      phoneVerified: Boolean(user.phone && user.phoneVerifiedAt),
    },
    data,
    evaluation,
    documents: currentDocuments.map(serializeDocument),
    documentHistory: documents.map(serializeDocument),
    catalog: {
      categories: catalog.categories.map((category) => ({
        id: category.id,
        name: category.name,
        slug: category.slug,
        subcategories: category.subcategories.map((sub) => ({
          id: sub.id,
          name: sub.name,
          slug: sub.slug,
          categoryId: sub.categoryId,
        })),
      })),
    },
    masters: {
      states: (masters.byGroup.state || []).map((item) => item.label),
      citiesByState: masters.citiesByState,
      businessTypes: (masters.byGroup.business_type || []).map((item) => ({ label: item.label, value: item.value })),
      gstStatuses: (masters.byGroup.gst_registration_status || []).map((item) => ({ label: item.label, value: item.value })),
      bankAccountTypes: (masters.byGroup.bank_account_type || []).map((item) => ({ label: item.label, value: item.value })),
      businessNatures: (masters.byGroup.advertising_business_nature || []).map((item) => ({ label: item.label, value: item.value })),
      ownershipTypes: (masters.byGroup.inventory_ownership_type || []).map((item) => ({ label: item.label, value: item.value })),
    },
    canEdit: partnerCanEditOnboarding(provider),
    authorized: isPartnerAuthorized(provider),
  };
}

export function serializeDocument(doc: {
  id: string;
  providerId: string;
  requirementId: string | null;
  documentCode: string;
  documentName: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  documentNumber: string;
  issueDate: Date | null;
  expiryDate: Date | null;
  status: string;
  reviewerComments: string;
  correctionReason: string;
  version: number;
  isCurrent: boolean;
  uploadedAt: Date;
}) {
  return {
    id: doc.id,
    providerId: doc.providerId,
    requirementId: doc.requirementId,
    documentCode: doc.documentCode,
    documentName: doc.documentName,
    fileName: doc.fileName,
    mimeType: doc.mimeType,
    fileSize: doc.fileSize,
    documentNumber: doc.documentNumber,
    issueDate: doc.issueDate?.toISOString() || "",
    expiryDate: doc.expiryDate?.toISOString() || "",
    status: doc.status,
    reviewerComments: doc.reviewerComments,
    correctionReason: doc.correctionReason,
    version: doc.version,
    isCurrent: doc.isCurrent,
    uploadedAt: doc.uploadedAt.toISOString(),
  };
}

function mergeData(current: PartnerOnboardingData, patch: PartnerOnboardingData): PartnerOnboardingData {
  return {
    currentStep: patch.currentStep || current.currentStep,
    contact: { ...current.contact, ...patch.contact },
    business: { ...current.business, ...patch.business },
    address: { ...current.address, ...patch.address },
    services: { ...current.services, ...patch.services },
    bank: { ...current.bank, ...patch.bank },
    agreements: { ...current.agreements, ...patch.agreements },
    review: current.review,
  };
}

export async function saveOnboardingDraft(provider: ServiceProvider, user: User, patch: PartnerOnboardingData) {
  if (!partnerCanEditOnboarding(provider)) {
    throw Object.assign(new Error("This application cannot be edited in its current status."), { status: 403 });
  }
  const current = parseOnboardingData(provider);
  const next = mergeData(current, patch);
  if (next.business?.panNumber) next.business.panNumber = next.business.panNumber.trim().toUpperCase();
  if (next.business?.gstNumber) next.business.gstNumber = next.business.gstNumber.trim().toUpperCase();
  if (next.bank?.ifscCode) next.bank.ifscCode = next.bank.ifscCode.trim().toUpperCase();

  const registeredName = next.business?.registeredName?.trim() || provider.companyName;
  const slug =
    registeredName && registeredName !== provider.companyName
      ? await uniqueProviderSlug(registeredName, provider.id)
      : provider.slug;

  const updated = await db.serviceProvider.update({
    where: { id: provider.id },
    data: {
      companyName: registeredName,
      slug,
      brandName: next.business?.brandName || provider.brandName,
      businessType: next.business?.businessType || provider.businessType,
      contactName: next.contact?.contactName || provider.contactName,
      designation: next.contact?.designation || provider.designation,
      alternatePhone: next.contact?.alternatePhone || provider.alternatePhone,
      description: next.business?.description || provider.description,
      panNumber: next.business?.panNumber || provider.panNumber,
      gstStatus: next.business?.gstStatus || provider.gstStatus,
      gstNumber: next.business?.gstNumber || provider.gstNumber,
      address: next.address?.registeredAddress || provider.address,
      state: next.address?.state || provider.state,
      city: next.address?.city || provider.city,
      pinCode: next.address?.pinCode || provider.pinCode,
      logoPath: next.business?.logoPath || provider.logoPath,
      bankAccount: next.bank?.accountNumber || provider.bankAccount,
      primaryCategory: (next.services?.subcategoryNames || []).join(", ") || provider.primaryCategory,
      servicesJson: (next.services?.subcategoryNames || []) as InputJsonValue,
      onboardingDataJson: next as InputJsonValue,
      onboardingStatus: provider.onboardingStatus === "PROFILE_INCOMPLETE" || provider.onboardingStatus === "VERIFICATION_PENDING" ? "DRAFT" : provider.onboardingStatus,
    },
  });

  await db.user.update({
    where: { id: user.id },
    data: {
      name: next.contact?.contactName || user.name,
      companyName: registeredName,
      city: next.address?.city || user.city,
    },
  });

  await logOnboardingAudit({
    actorId: user.id,
    partnerId: provider.id,
    action: "ONBOARDING_SAVED",
    previousStatus: provider.onboardingStatus,
    newStatus: updated.onboardingStatus,
  });
  return updated;
}

export async function submitOnboardingApplication(provider: ServiceProvider, user: User, agreements: PartnerOnboardingData["agreements"]) {
  if (!partnerCanEditOnboarding(provider)) {
    throw Object.assign(new Error("This application cannot be submitted in its current status."), { status: 403 });
  }
  const saved = await saveOnboardingDraft(provider, user, {
    agreements: {
      ...agreements,
      version: AGREEMENT_VERSION,
      acceptedAt: new Date().toISOString(),
      acceptedByUserId: user.id,
      acceptedByEmail: user.email,
    },
    currentStep: "review",
  });
  const [requirements, documents, freshUser] = await Promise.all([
    listDocumentRequirements(false),
    db.partnerDocument.findMany({ where: { providerId: saved.id, isCurrent: true } }),
    db.user.findUnique({ where: { id: user.id } }),
  ]);
  if (!freshUser) throw Object.assign(new Error("Account not found."), { status: 404 });
  const evaluation = computeOnboardingEvaluation(saved, freshUser, requirements, documents);
  if (!evaluation.canSubmit) {
    throw Object.assign(new Error(evaluation.missingItems[0]?.message || "Complete all mandatory onboarding items before submitting."), {
      status: 400,
    });
  }

  const nextStatus = saved.submittedAt || saved.onboardingStatus === "CHANGES_REQUIRED" || saved.onboardingStatus === "REJECTED" ? "RESUBMITTED" : "UNDER_REVIEW";
  const updated = await db.serviceProvider.update({
    where: { id: saved.id },
    data: {
      onboardingStatus: nextStatus,
      kycStatus: "PENDING",
      submittedAt: new Date(),
      submissionVersion: (saved.submissionVersion || 0) + 1,
      onboardingDataJson: {
        ...parseOnboardingData(saved),
        review: {
          ...parseOnboardingData(saved).review,
          sectionCorrections: (parseOnboardingData(saved).review?.sectionCorrections || []).map((item) => ({ ...item, resolved: true })),
        },
      } as InputJsonValue,
    },
  });

  await db.partnerDocument.updateMany({
    where: { providerId: saved.id, isCurrent: true, status: { in: ["UPLOADED", "CORRECTION_REQUIRED"] } },
    data: { status: "UNDER_REVIEW" },
  });

  await logOnboardingAudit({
    actorId: user.id,
    partnerId: saved.id,
    action: nextStatus === "RESUBMITTED" ? "APPLICATION_RESUBMITTED" : "APPLICATION_SUBMITTED",
    previousStatus: provider.onboardingStatus,
    newStatus: nextStatus,
    comment: updated.applicationId || updated.slug,
  });
  await notifySuperAdmins({
    title: nextStatus === "RESUBMITTED" ? "Partner application resubmitted" : "New Partner application",
    body: `${updated.companyName} submitted application ${updated.applicationId || updated.partnerCode || ""}.`,
    href: `/admin/providers/${updated.id}?tab=Review`,
    emailSubject: "Adpinz Partner application awaiting review",
  });
  await notifyPartner({
    userId: user.id,
    email: user.email,
    title: "Application submitted",
    body: "Your Partner application is under Adpinz review. Operational dashboard access remains locked until approval.",
    href: "/onboarding/status",
    emailSubject: "Adpinz Partner application received",
  });
  return updated;
}

export async function storePartnerDocument(input: {
  provider: ServiceProvider;
  user: User;
  file: File;
  documentCode: string;
  documentNumber?: string;
  issueDate?: string;
  expiryDate?: string;
}) {
  if (!partnerCanEditOnboarding(input.provider) && !isPartnerAuthorized(input.provider)) {
    throw Object.assign(new Error("Documents cannot be changed in the current application status."), { status: 403 });
  }
  const requirements = await listDocumentRequirements(true);
  const requirement = requirements.find((item) => item.code === input.documentCode);
  if (!requirement) throw Object.assign(new Error("Unknown document requirement."), { status: 400 });

  const bytes = Buffer.from(await input.file.arrayBuffer());
  const validated = validateDocumentFile(input.file, bytes, requirement);
  if (!validated.ok) throw Object.assign(new Error(validated.error), { status: 400 });

  const current = await db.partnerDocument.findFirst({
    where: { providerId: input.provider.id, documentCode: input.documentCode, isCurrent: true },
  });
  if (current?.status === "VERIFIED" && isPartnerAuthorized(input.provider) === false && input.provider.onboardingStatus !== "CHANGES_REQUIRED") {
    throw Object.assign(new Error("Verified documents can only be replaced when a correction is requested."), { status: 403 });
  }

  const version = (current?.version || 0) + 1;
  const storageKey = path.join("partner-docs", input.provider.id, `${input.documentCode}-v${version}.${validated.ext}`);
  const absDir = path.join(process.cwd(), "storage", "partner-docs", input.provider.id);
  await mkdir(absDir, { recursive: true });
  await writeFile(path.join(process.cwd(), "storage", storageKey), bytes);

  if (current) {
    await db.partnerDocument.update({
      where: { id: current.id },
      data: { isCurrent: false },
    });
  }

  const created = await db.partnerDocument.create({
    data: {
      providerId: input.provider.id,
      requirementId: requirement.id,
      documentCode: requirement.code,
      documentName: requirement.name,
      fileName: input.file.name,
      storageKey: storageKey.replace(/\\/g, "/"),
      mimeType: validated.mimeType,
      fileSize: bytes.length,
      documentNumber: input.documentNumber || "",
      issueDate: input.issueDate ? new Date(input.issueDate) : null,
      expiryDate: input.expiryDate ? new Date(input.expiryDate) : null,
      status: "UPLOADED",
      version,
      isCurrent: true,
      uploadedById: input.user.id,
    },
  });

  await logOnboardingAudit({
    actorId: input.user.id,
    partnerId: input.provider.id,
    action: current ? "DOCUMENT_REPLACED" : "DOCUMENT_UPLOADED",
    comment: requirement.name,
    entityType: "PartnerDocument",
    entityId: created.id,
  });
  return created;
}

export function partnerDocumentAbsolutePath(storageKey: string) {
  const normalized = storageKey.replace(/\\/g, "/");
  if (normalized.includes("..") || !normalized.startsWith("partner-docs/")) {
    throw Object.assign(new Error("Invalid document path."), { status: 400 });
  }
  return path.join(process.cwd(), "storage", normalized);
}

export type { StepKey };
