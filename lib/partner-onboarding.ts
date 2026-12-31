import { db, Decimal, type InputJsonValue, type PartnerDocument, type PartnerDocumentRequirement, type ServiceProvider, type User } from "@/lib/db";
import { logAudit, notifyUser } from "@/lib/audit";
import { sendNoticeEmail } from "@/lib/mail";
import { servicesFromValue } from "@/lib/partner-catalog";
import { uniqueProviderSlug } from "@/lib/provider-slug";
import { nextPartnerCode } from "@/lib/codes";

export const AGREEMENT_VERSION = "v1.0-2026";

export type StepKey =
  | "contact"
  | "business"
  | "address"
  | "services"
  | "documents"
  | "bank"
  | "review";

export type StepStatus = "completed" | "in_progress" | "pending" | "requires_correction";

export type SectionCorrection = {
  section: StepKey;
  reason: string;
  requestedAt: string;
  requestedById?: string;
  resolved?: boolean;
};

export type PartnerOnboardingData = {
  currentStep?: StepKey;
  contact?: {
    contactName?: string;
    designation?: string;
    alternatePhone?: string;
  };
  business?: {
    registeredName?: string;
    brandName?: string;
    businessType?: string;
    description?: string;
    yearOfEstablishment?: string;
    panNumber?: string;
    gstStatus?: string;
    gstNumber?: string;
    nonGstDeclaration?: boolean;
    registrationNumber?: string;
    website?: string;
    logoPath?: string;
    authorizedRepresentative?: string;
  };
  address?: {
    registeredAddress?: string;
    country?: string;
    state?: string;
    city?: string;
    area?: string;
    pinCode?: string;
    correspondenceDifferent?: boolean;
    correspondenceAddress?: string;
    operatingStates?: string[];
    operatingCities?: string[];
    serviceLocations?: string[];
    mapCoords?: string;
  };
  services?: {
    categoryIds?: string[];
    categoryNames?: string[];
    subcategoryIds?: string[];
    subcategoryNames?: string[];
    businessNature?: string;
    inventoryOwnership?: string;
    approxCapacity?: string;
    existingSoftware?: string;
    erpIntegrationRequired?: boolean;
    erpDetails?: string;
  };
  bank?: {
    accountHolderName?: string;
    bankName?: string;
    accountNumber?: string;
    confirmAccountNumber?: string;
    ifscCode?: string;
    branchName?: string;
    accountType?: string;
    billingName?: string;
    billingAddress?: string;
    billingEmail?: string;
    bankReviewed?: boolean;
    bankReviewedById?: string;
    bankReviewedAt?: string;
  };
  agreements?: {
    accurateInfo?: boolean;
    validDocuments?: boolean;
    advertisingRights?: boolean;
    partnerTerms?: boolean;
    privacyPolicy?: boolean;
    commercialTerms?: boolean;
    version?: string;
    acceptedAt?: string;
    acceptedByUserId?: string;
    acceptedByEmail?: string;
  };
  review?: {
    sectionCorrections?: SectionCorrection[];
    verifiedSections?: Partial<Record<StepKey, { verifiedAt: string; verifiedById: string }>>;
    lastAdminComments?: string;
    legacyNeedsReverification?: boolean;
  };
};

export type NormalizedDocRequirement = {
  id: string;
  name: string;
  code: string;
  description: string;
  businessTypes: string[];
  categories: string[];
  subcategories: string[];
  gstRequiredOnly: boolean;
  isMandatory: boolean;
  acceptedFormats: string[];
  maxFileSizeMb: number;
  expiryDateRequired: boolean;
  documentNumberRequired: boolean;
  acceptedAlternatives: string;
  displayOrder: number;
  isActive: boolean;
};

const DEFAULT_DOCUMENT_REQUIREMENTS: Array<Omit<NormalizedDocRequirement, "id">> = [
  {
    name: "Business / Proprietor PAN",
    code: "PAN_CARD",
    description: "Valid Permanent Account Number (PAN) card of the business entity or sole proprietor.",
    businessTypes: [],
    categories: [],
    subcategories: [],
    gstRequiredOnly: false,
    isMandatory: true,
    acceptedFormats: ["pdf", "jpg", "jpeg", "png"],
    maxFileSizeMb: 10,
    expiryDateRequired: false,
    documentNumberRequired: true,
    acceptedAlternatives: "Company PAN, LLP/Partnership PAN, or Proprietor Personal PAN",
    displayOrder: 1,
    isActive: true,
  },
  {
    name: "GST Registration Certificate",
    code: "GST_CERT",
    description: "GST REG-06 registration certificate matching the declared GSTIN.",
    businessTypes: [],
    categories: [],
    subcategories: [],
    gstRequiredOnly: true,
    isMandatory: true,
    acceptedFormats: ["pdf", "jpg", "jpeg", "png"],
    maxFileSizeMb: 10,
    expiryDateRequired: false,
    documentNumberRequired: true,
    acceptedAlternatives: "GST REG-06 Certificate or Provisional GST Registration Proof",
    displayOrder: 2,
    isActive: true,
  },
  {
    name: "Certificate of Incorporation",
    code: "COI",
    description: "MCA Certificate of Incorporation for Private or Public Limited Companies.",
    businessTypes: ["Private Limited Company", "Public Limited Company"],
    categories: [],
    subcategories: [],
    gstRequiredOnly: false,
    isMandatory: true,
    acceptedFormats: ["pdf", "jpg", "jpeg", "png"],
    maxFileSizeMb: 10,
    expiryDateRequired: false,
    documentNumberRequired: true,
    acceptedAlternatives: "MCA Certificate of Incorporation (CIN)",
    displayOrder: 3,
    isActive: true,
  },
  {
    name: "Partnership Deed",
    code: "PARTNERSHIP_DEED",
    description: "Signed Partnership Deed and registration certificate where applicable.",
    businessTypes: ["Partnership Firm"],
    categories: [],
    subcategories: [],
    gstRequiredOnly: false,
    isMandatory: true,
    acceptedFormats: ["pdf", "jpg", "jpeg", "png"],
    maxFileSizeMb: 10,
    expiryDateRequired: false,
    documentNumberRequired: false,
    acceptedAlternatives: "Registered Partnership Deed or Notarized Partnership Deed",
    displayOrder: 4,
    isActive: true,
  },
  {
    name: "LLP Registration Certificate",
    code: "LLP_CERT",
    description: "Certificate of Incorporation of Limited Liability Partnership (LLPIN).",
    businessTypes: ["LLP"],
    categories: [],
    subcategories: [],
    gstRequiredOnly: false,
    isMandatory: true,
    acceptedFormats: ["pdf", "jpg", "jpeg", "png"],
    maxFileSizeMb: 10,
    expiryDateRequired: false,
    documentNumberRequired: true,
    acceptedAlternatives: "MCA LLP Certificate of Incorporation / LLP Agreement",
    displayOrder: 5,
    isActive: true,
  },
  {
    name: "Business Registration Certificate",
    code: "BIZ_REG_PROOF",
    description: "Applicable business registration proof for Sole Proprietorships or Other Registered Organizations.",
    businessTypes: ["Individual / Sole Proprietorship", "Other Registered Organization"],
    categories: [],
    subcategories: [],
    gstRequiredOnly: false,
    isMandatory: true,
    acceptedFormats: ["pdf", "jpg", "jpeg", "png"],
    maxFileSizeMb: 10,
    expiryDateRequired: false,
    documentNumberRequired: false,
    acceptedAlternatives: "Shop & Establishment Certificate, Udyam / MSME Registration, Trade License, or Municipal Registration",
    displayOrder: 6,
    isActive: true,
  },
  {
    name: "Registered Business Address Proof",
    code: "ADDRESS_PROOF",
    description: "Official document verifying the registered business address.",
    businessTypes: [],
    categories: [],
    subcategories: [],
    gstRequiredOnly: false,
    isMandatory: true,
    acceptedFormats: ["pdf", "jpg", "jpeg", "png"],
    maxFileSizeMb: 10,
    expiryDateRequired: false,
    documentNumberRequired: false,
    acceptedAlternatives: "Recent Utility Bill (< 3 months), Rent/Lease Agreement, Property Tax Receipt, or Bank Statement",
    displayOrder: 7,
    isActive: true,
  },
  {
    name: "Authorized Representative Identity Proof",
    code: "AUTH_REP_ID",
    description: "Government-issued photo ID of the authorized representative signing on behalf of the business.",
    businessTypes: [],
    categories: [],
    subcategories: [],
    gstRequiredOnly: false,
    isMandatory: true,
    acceptedFormats: ["pdf", "jpg", "jpeg", "png"],
    maxFileSizeMb: 10,
    expiryDateRequired: false,
    documentNumberRequired: false,
    acceptedAlternatives: "Masked Aadhaar, Passport, Driving License, or Voter ID",
    displayOrder: 8,
    isActive: true,
  },
  {
    name: "Authorization Letter / Board Resolution",
    code: "AUTH_LETTER",
    description: "Authorization letter or board resolution empowering the representative to onboard and operate on Adpinz.",
    businessTypes: ["Private Limited Company", "Public Limited Company", "Partnership Firm", "LLP", "Other Registered Organization"],
    categories: [],
    subcategories: [],
    gstRequiredOnly: false,
    isMandatory: true,
    acceptedFormats: ["pdf", "jpg", "jpeg", "png"],
    maxFileSizeMb: 10,
    expiryDateRequired: false,
    documentNumberRequired: false,
    acceptedAlternatives: "Board Resolution, Partner Authorization Letter, or Signatory Mandate on Company Letterhead",
    displayOrder: 9,
    isActive: true,
  },
  {
    name: "Cancelled Cheque / Bank Account Proof",
    code: "BANK_PROOF",
    description: "Cancelled cheque or bank account proof showing account holder name, account number, and IFSC for settlements.",
    businessTypes: [],
    categories: [],
    subcategories: [],
    gstRequiredOnly: false,
    isMandatory: true,
    acceptedFormats: ["pdf", "jpg", "jpeg", "png"],
    maxFileSizeMb: 10,
    expiryDateRequired: false,
    documentNumberRequired: false,
    acceptedAlternatives: "Cancelled Cheque with printed name, or Bank-attested Statement/Passbook first page",
    displayOrder: 10,
    isActive: true,
  },
  {
    name: "Media Ownership / Advertising Rights Proof",
    code: "MEDIA_RIGHTS",
    description: "Proof of ownership, municipal permit, or authorized advertising concession rights for Outdoor media inventory.",
    businessTypes: [],
    categories: ["Outdoor"],
    subcategories: [],
    gstRequiredOnly: false,
    isMandatory: true,
    acceptedFormats: ["pdf", "jpg", "jpeg", "png"],
    maxFileSizeMb: 10,
    expiryDateRequired: true,
    documentNumberRequired: false,
    acceptedAlternatives: "Municipal Hoarding Permit, Concession/Lease Agreement, Media Ownership Proof, or Agency Authorization Mandate",
    displayOrder: 11,
    isActive: true,
  },
  {
    name: "Additional Supporting Documents",
    code: "SUPPORTING_DOCS",
    description: "Optional supporting credentials, agency accreditations, or supplementary permits.",
    businessTypes: [],
    categories: [],
    subcategories: [],
    gstRequiredOnly: false,
    isMandatory: false,
    acceptedFormats: ["pdf", "jpg", "jpeg", "png"],
    maxFileSizeMb: 10,
    expiryDateRequired: false,
    documentNumberRequired: false,
    acceptedAlternatives: "INS Accreditation, Vendor Empanelment Letter, or Supplementary Permits",
    displayOrder: 12,
    isActive: true,
  },
];

let docRequirementsBootstrapped = false;

export async function ensureDefaultDocumentRequirements() {
  if (docRequirementsBootstrapped) return;
  const count = await db.partnerDocumentRequirement.count();
  if (count === 0) {
    await db.partnerDocumentRequirement.createMany({
      data: DEFAULT_DOCUMENT_REQUIREMENTS.map((item) => ({
        name: item.name,
        code: item.code,
        description: item.description,
        businessTypesJson: item.businessTypes as InputJsonValue,
        categoriesJson: item.categories as InputJsonValue,
        subcategoriesJson: item.subcategories as InputJsonValue,
        gstRequiredOnly: item.gstRequiredOnly,
        isMandatory: item.isMandatory,
        acceptedFormatsJson: item.acceptedFormats as InputJsonValue,
        maxFileSizeMb: item.maxFileSizeMb,
        expiryDateRequired: item.expiryDateRequired,
        documentNumberRequired: item.documentNumberRequired,
        acceptedAlternatives: item.acceptedAlternatives,
        displayOrder: item.displayOrder,
        isActive: item.isActive,
      })),
    });
  }
  docRequirementsBootstrapped = true;
}

export function resetDocRequirementsBootstrapCache() {
  docRequirementsBootstrapped = false;
}

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  return [];
}

export function normalizeDocRequirement(row: PartnerDocumentRequirement): NormalizedDocRequirement {
  return {
    id: row.id,
    name: row.name,
    code: row.code,
    description: row.description || "",
    businessTypes: asStringArray(row.businessTypesJson),
    categories: asStringArray(row.categoriesJson),
    subcategories: asStringArray(row.subcategoriesJson),
    gstRequiredOnly: Boolean(row.gstRequiredOnly),
    isMandatory: Boolean(row.isMandatory),
    acceptedFormats: asStringArray(row.acceptedFormatsJson).length
      ? asStringArray(row.acceptedFormatsJson).map((f) => f.toLowerCase())
      : ["pdf", "jpg", "jpeg", "png"],
    maxFileSizeMb: Number(row.maxFileSizeMb) > 0 ? Number(row.maxFileSizeMb) : 10,
    expiryDateRequired: Boolean(row.expiryDateRequired),
    documentNumberRequired: Boolean(row.documentNumberRequired),
    acceptedAlternatives: row.acceptedAlternatives || "",
    displayOrder: Number(row.displayOrder) || 0,
    isActive: Boolean(row.isActive),
  };
}

export async function listDocumentRequirements(includeInactive = false): Promise<NormalizedDocRequirement[]> {
  await ensureDefaultDocumentRequirements();
  const rows = await db.partnerDocumentRequirement.findMany({
    where: includeInactive ? undefined : { isActive: true },
    orderBy: [{ displayOrder: "asc" }, { name: "asc" }],
  });
  return rows.map(normalizeDocRequirement);
}

export function getApplicableDocumentRequirements(
  requirements: NormalizedDocRequirement[],
  context: {
    businessType?: string;
    gstStatus?: string;
    categoryNames?: string[];
    subcategoryNames?: string[];
  }
): NormalizedDocRequirement[] {
  const bType = (context.businessType || "").trim().toLowerCase();
  const gstStatus = (context.gstStatus || "").trim().toUpperCase();
  const isGstRegistered = gstStatus === "REGISTERED" || gstStatus === "COMPOSITION";
  const cats = new Set((context.categoryNames || []).map((c) => c.trim().toLowerCase()));
  const subs = new Set((context.subcategoryNames || []).map((s) => s.trim().toLowerCase()));

  return requirements.filter((req) => {
    if (!req.isActive) return false;
    if (req.gstRequiredOnly && !isGstRegistered) return false;

    if (req.businessTypes.length > 0) {
      if (!bType) return false;
      const matchesType = req.businessTypes.some((t) => t.toLowerCase() === bType);
      if (!matchesType) return false;
    }

    if (req.categories.length > 0) {
      const matchesCat = req.categories.some((c) => cats.has(c.toLowerCase()));
      if (!matchesCat) return false;
    }

    if (req.subcategories.length > 0) {
      const matchesSub = req.subcategories.some((s) => subs.has(s.toLowerCase()));
      if (!matchesSub) return false;
    }

    return true;
  });
}

// ============================================================================
// CORE AUTHORIZATION GATE (MODULE 30, 31, 32, 34, 36)
// ============================================================================

export function isPartnerAuthorized(partner: {
  kycStatus: string;
  onboardingStatus: string;
  accountStatus?: string | null;
  loginEnabled?: boolean;
  isDraft?: boolean;
} | null | undefined): boolean {
  if (!partner) return false;
  const accountActive = partner.accountStatus ? partner.accountStatus === "ACTIVE" : true;
  return (
    partner.onboardingStatus === "APPROVED" &&
    partner.kycStatus === "APPROVED" &&
    accountActive &&
    partner.loginEnabled !== false &&
    !partner.isDraft
  );
}

export function isPartnerSuspendedOrInactive(partner: {
  kycStatus: string;
  onboardingStatus: string;
  accountStatus?: string | null;
  loginEnabled?: boolean;
}): boolean {
  return (
    partner.accountStatus === "SUSPENDED" ||
    partner.accountStatus === "ARCHIVED" ||
    partner.kycStatus === "SUSPENDED" ||
    partner.onboardingStatus === "SUSPENDED" ||
    (partner.onboardingStatus === "APPROVED" && (partner.accountStatus === "INACTIVE" || partner.loginEnabled === false))
  );
}

export function onboardingDestinationForPartner(partner: {
  slug: string;
  kycStatus: string;
  onboardingStatus: string;
  accountStatus?: string | null;
  loginEnabled?: boolean;
  isDraft?: boolean;
  approvalWelcomeSeenAt?: Date | string | null;
}): { kind: "dashboard" | "approved-welcome" | "onboarding" | "corrections" | "status"; path: string } {
  if (isPartnerSuspendedOrInactive(partner)) {
    return { kind: "status", path: "/onboarding/status" };
  }
  if (isPartnerAuthorized(partner)) {
    if (!partner.approvalWelcomeSeenAt) {
      return { kind: "approved-welcome", path: "/onboarding/approved" };
    }
    return { kind: "dashboard", path: `/${partner.slug}/dashboard` };
  }
  if (partner.onboardingStatus === "CHANGES_REQUIRED") {
    return { kind: "corrections", path: "/onboarding?mode=corrections" };
  }
  if (
    partner.onboardingStatus === "UNDER_REVIEW" ||
    partner.onboardingStatus === "SUBMITTED_FOR_APPROVAL" ||
    partner.onboardingStatus === "RESUBMITTED" ||
    partner.onboardingStatus === "REJECTED" ||
    partner.kycStatus === "REJECTED"
  ) {
    return { kind: "status", path: "/onboarding/status" };
  }
  return { kind: "onboarding", path: "/onboarding" };
}

export function getApprovedServiceNames(partner: {
  approvedServicesJson?: unknown;
  servicesJson?: unknown;
  primaryCategory?: string;
}): string[] {
  const approved = servicesFromValue(partner.approvedServicesJson, "");
  if (approved.length > 0) return approved;
  return servicesFromValue(partner.servicesJson, partner.primaryCategory || "");
}

export function isServiceAuthorizedForPartner(
  partner: {
    kycStatus: string;
    onboardingStatus: string;
    accountStatus?: string | null;
    loginEnabled?: boolean;
    isDraft?: boolean;
    approvedServicesJson?: unknown;
    servicesJson?: unknown;
    primaryCategory?: string;
    onboardingDataJson?: unknown;
  },
  requested: {
    categoryId?: string | null;
    categoryName?: string | null;
    categorySlug?: string | null;
    subcategoryId?: string | null;
    subcategoryName?: string | null;
    genreName?: string | null;
  }
): boolean {
  if (!isPartnerAuthorized(partner)) return false;

  const approvedNames = getApprovedServiceNames(partner).map((item) => item.toLowerCase());
  const data = parseOnboardingData(partner);
  const approvedSubIds = new Set((data.services?.subcategoryIds || []).map((id) => id.toLowerCase()));
  const approvedCatIds = new Set((data.services?.categoryIds || []).map((id) => id.toLowerCase()));

  // If no explicit service list was captured on legacy migrated partner, allow existing categories
  if (!approvedNames.length && !approvedSubIds.size && !approvedCatIds.size) {
    return true;
  }

  const reqSubId = requested.subcategoryId?.toLowerCase();
  const reqSubName = requested.subcategoryName?.toLowerCase();
  const reqGenreName = requested.genreName?.toLowerCase();
  const reqCatName = requested.categoryName?.toLowerCase();
  const reqCatSlug = requested.categorySlug?.toLowerCase();

  // Exact subcategory match takes priority when subcategory is provided
  if (reqSubId && approvedSubIds.has(reqSubId)) return true;
  if (reqSubName && approvedNames.some((item) => item === reqSubName || item.includes(reqSubName) || reqSubName.includes(item))) {
    return true;
  }

  // If partner was configured with subcategory-level granularity, do NOT auto-authorize unrelated subcategories in the same broad category
  if (reqSubName || reqGenreName) {
    if (reqGenreName && approvedNames.some((item) => item === reqGenreName || item.includes(reqGenreName) || reqGenreName.includes(item))) {
      return true;
    }
    // Check if the partner's approved list ONLY contains broad category names (legacy partners like "Outdoor, Indoor")
    const broadCategories = new Set(["outdoor", "indoor", "digital", "transit", "print", "events"]);
    const onlyBroadCategories = approvedNames.length > 0 && approvedNames.every((item) => broadCategories.has(item));
    if (onlyBroadCategories && ((reqCatName && approvedNames.includes(reqCatName)) || (reqCatSlug && approvedNames.includes(reqCatSlug)))) {
      return true;
    }
    return false;
  }

  if (reqCatName && approvedNames.includes(reqCatName)) return true;
  if (reqCatSlug && approvedNames.includes(reqCatSlug)) return true;
  if (requested.categoryId && approvedCatIds.has(requested.categoryId.toLowerCase())) return true;
  return false;
}

// ============================================================================
// ONBOARDING DATA PARSING & EVALUATION (MODULES 4–15, 24, 27)
// ============================================================================

export function parseOnboardingData(provider: {
  onboardingDataJson?: unknown;
  companyName?: string;
  contactName?: string;
  brandName?: string;
  businessType?: string;
  designation?: string;
  alternatePhone?: string;
  gstStatus?: string;
  gstNumber?: string;
  panNumber?: string;
  address?: string;
  state?: string;
  city?: string;
  pinCode?: string;
  description?: string;
  logoPath?: string | null;
  bankAccount?: string;
  servicesJson?: unknown;
  primaryCategory?: string;
}): PartnerOnboardingData {
  const raw =
    provider.onboardingDataJson && typeof provider.onboardingDataJson === "object" && !Array.isArray(provider.onboardingDataJson)
      ? (provider.onboardingDataJson as PartnerOnboardingData)
      : {};

  const servicesFallback = servicesFromValue(provider.servicesJson, provider.primaryCategory || "");

  return {
    currentStep: raw.currentStep || "contact",
    contact: {
      contactName: raw.contact?.contactName ?? provider.contactName ?? "",
      designation: raw.contact?.designation ?? provider.designation ?? "",
      alternatePhone: raw.contact?.alternatePhone ?? provider.alternatePhone ?? "",
    },
    business: {
      registeredName: raw.business?.registeredName ?? provider.companyName ?? "",
      brandName: raw.business?.brandName ?? provider.brandName ?? provider.companyName ?? "",
      businessType: raw.business?.businessType ?? provider.businessType ?? "",
      description: raw.business?.description ?? provider.description ?? "",
      yearOfEstablishment: raw.business?.yearOfEstablishment ?? "",
      panNumber: raw.business?.panNumber ?? provider.panNumber ?? "",
      gstStatus: raw.business?.gstStatus ?? provider.gstStatus ?? (provider.gstNumber ? "REGISTERED" : ""),
      gstNumber: raw.business?.gstNumber ?? provider.gstNumber ?? "",
      nonGstDeclaration: Boolean(raw.business?.nonGstDeclaration),
      registrationNumber: raw.business?.registrationNumber ?? "",
      website: raw.business?.website ?? "",
      logoPath: raw.business?.logoPath ?? provider.logoPath ?? "",
      authorizedRepresentative: raw.business?.authorizedRepresentative ?? provider.contactName ?? "",
    },
    address: {
      registeredAddress: raw.address?.registeredAddress ?? provider.address ?? "",
      country: raw.address?.country ?? "India",
      state: raw.address?.state ?? provider.state ?? "",
      city: raw.address?.city ?? provider.city ?? "",
      area: raw.address?.area ?? "",
      pinCode: raw.address?.pinCode ?? provider.pinCode ?? "",
      correspondenceDifferent: Boolean(raw.address?.correspondenceDifferent),
      correspondenceAddress: raw.address?.correspondenceAddress ?? "",
      operatingStates: Array.isArray(raw.address?.operatingStates)
        ? raw.address.operatingStates
        : provider.state
          ? [provider.state]
          : [],
      operatingCities: Array.isArray(raw.address?.operatingCities)
        ? raw.address.operatingCities
        : provider.city
          ? [provider.city]
          : [],
      serviceLocations: Array.isArray(raw.address?.serviceLocations) ? raw.address.serviceLocations : [],
      mapCoords: raw.address?.mapCoords ?? "",
    },
    services: {
      categoryIds: Array.isArray(raw.services?.categoryIds) ? raw.services.categoryIds : [],
      categoryNames: Array.isArray(raw.services?.categoryNames) ? raw.services.categoryNames : [],
      subcategoryIds: Array.isArray(raw.services?.subcategoryIds) ? raw.services.subcategoryIds : [],
      subcategoryNames:
        Array.isArray(raw.services?.subcategoryNames) && raw.services.subcategoryNames.length > 0
          ? raw.services.subcategoryNames
          : servicesFallback,
      businessNature: raw.services?.businessNature ?? "",
      inventoryOwnership: raw.services?.inventoryOwnership ?? "",
      approxCapacity: raw.services?.approxCapacity ?? "",
      existingSoftware: raw.services?.existingSoftware ?? "",
      erpIntegrationRequired: Boolean(raw.services?.erpIntegrationRequired),
      erpDetails: raw.services?.erpDetails ?? "",
    },
    bank: {
      accountHolderName: raw.bank?.accountHolderName ?? "",
      bankName: raw.bank?.bankName ?? "",
      accountNumber: raw.bank?.accountNumber ?? provider.bankAccount ?? "",
      confirmAccountNumber: raw.bank?.confirmAccountNumber ?? raw.bank?.accountNumber ?? provider.bankAccount ?? "",
      ifscCode: raw.bank?.ifscCode ?? "",
      branchName: raw.bank?.branchName ?? "",
      accountType: raw.bank?.accountType ?? "CURRENT",
      billingName: raw.bank?.billingName ?? "",
      billingAddress: raw.bank?.billingAddress ?? "",
      billingEmail: raw.bank?.billingEmail ?? "",
      bankReviewed: Boolean(raw.bank?.bankReviewed),
      bankReviewedById: raw.bank?.bankReviewedById,
      bankReviewedAt: raw.bank?.bankReviewedAt,
    },
    agreements: {
      accurateInfo: Boolean(raw.agreements?.accurateInfo),
      validDocuments: Boolean(raw.agreements?.validDocuments),
      advertisingRights: Boolean(raw.agreements?.advertisingRights),
      partnerTerms: Boolean(raw.agreements?.partnerTerms),
      privacyPolicy: Boolean(raw.agreements?.privacyPolicy),
      commercialTerms: Boolean(raw.agreements?.commercialTerms),
      version: raw.agreements?.version ?? AGREEMENT_VERSION,
      acceptedAt: raw.agreements?.acceptedAt,
      acceptedByUserId: raw.agreements?.acceptedByUserId,
      acceptedByEmail: raw.agreements?.acceptedByEmail,
    },
    review: {
      sectionCorrections: Array.isArray(raw.review?.sectionCorrections) ? raw.review.sectionCorrections : [],
      verifiedSections: raw.review?.verifiedSections || {},
      lastAdminComments: raw.review?.lastAdminComments || "",
      legacyNeedsReverification: Boolean(raw.review?.legacyNeedsReverification),
    },
  };
}

export const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
export const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
export const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;
export const PIN_REGEX = /^[0-9]{6}$/;

export function maskBankAccount(account?: string | null): string {
  const clean = (account || "").replace(/\s+/g, "");
  if (!clean) return "—";
  if (clean.length <= 4) return "XXXX";
  return `${"X".repeat(Math.max(4, clean.length - 4))}${clean.slice(-4)}`;
}

export function maskPan(pan?: string | null): string {
  const clean = (pan || "").trim().toUpperCase();
  if (!clean) return "—";
  if (clean.length !== 10) return clean;
  return `${clean.slice(0, 2)}XXXXX${clean.slice(7)}`;
}

export type EvaluationItem = {
  key: string;
  step: StepKey;
  label: string;
  done: boolean;
  detail?: string;
};

export type OnboardingEvaluation = {
  steps: Record<StepKey, { status: StepStatus; missing: string[]; correctionReason?: string }>;
  checklist: EvaluationItem[];
  percent: number;
  canSubmit: boolean;
  missingItems: { step: StepKey; field: string; message: string }[];
  canApprove: boolean;
  approvalBlockers: string[];
  applicableRequirements: NormalizedDocRequirement[];
  mandatoryDocStats: {
    total: number;
    uploaded: number;
    verified: number;
    correctionRequired: number;
    rejected: number;
    expired: number;
  };
};

export function computeOnboardingEvaluation(
  provider: ServiceProvider,
  user: Pick<User, "id" | "email" | "emailVerified" | "phone" | "phoneVerifiedAt">,
  allRequirements: NormalizedDocRequirement[],
  documents: PartnerDocument[]
): OnboardingEvaluation {
  const data = parseOnboardingData(provider);
  const currentDocs = documents.filter((doc) => doc.isCurrent);
  const docByCode = new Map(currentDocs.map((doc) => [doc.documentCode, doc]));
  const corrections = (data.review?.sectionCorrections || []).filter((item) => !item.resolved);
  const correctionFor = (section: StepKey) => corrections.find((item) => item.section === section);

  const missingItems: { step: StepKey; field: string; message: string }[] = [];
  const addMissing = (step: StepKey, field: string, message: string) => {
    missingItems.push({ step, field, message });
  };

  // Step 1: Contact & Mobile Verification
  const contactMissing: string[] = [];
  if (!user.emailVerified) {
    contactMissing.push("Email verification is required");
    addMissing("contact", "email", "Email address must be verified.");
  }
  if (!data.contact?.contactName?.trim() || data.contact.contactName.trim().length < 2) {
    contactMissing.push("Contact Person Name is required");
    addMissing("contact", "contactName", "Enter the Contact Person Name.");
  }
  if (!data.contact?.designation?.trim()) {
    contactMissing.push("Designation is required");
    addMissing("contact", "designation", "Enter the Contact Person Designation.");
  }
  if (!user.phone || !user.phoneVerifiedAt) {
    contactMissing.push("Mobile OTP verification is pending");
    addMissing("contact", "phone", "Verify your mobile number via Mobile OTP.");
  }

  // Step 2: Business Information
  const businessMissing: string[] = [];
  const b = data.business || {};
  if (!b.registeredName?.trim() || b.registeredName.trim().length < 2) {
    businessMissing.push("Registered Business Name is required");
    addMissing("business", "registeredName", "Enter the Registered Business Name.");
  }
  if (!b.brandName?.trim()) {
    businessMissing.push("Brand / Trading Name is required");
    addMissing("business", "brandName", "Enter the Brand / Trading Name.");
  }
  if (!b.businessType?.trim()) {
    businessMissing.push("Business Type is required");
    addMissing("business", "businessType", "Select your Business Entity Type.");
  }
  if (!b.description?.trim() || b.description.trim().length < 10) {
    businessMissing.push("Business Description is required (min 10 chars)");
    addMissing("business", "description", "Provide a Business Description (at least 10 characters).");
  }
  if (!b.authorizedRepresentative?.trim()) {
    businessMissing.push("Authorized Representative is required");
    addMissing("business", "authorizedRepresentative", "Enter the Authorized Representative name.");
  }
  const panClean = (b.panNumber || "").trim().toUpperCase();
  if (!panClean || !PAN_REGEX.test(panClean)) {
    businessMissing.push("Valid 10-character PAN is required");
    addMissing("business", "panNumber", "Enter a valid 10-character PAN (e.g., AABCA1234M).");
  }
  const gstStatus = (b.gstStatus || "").trim().toUpperCase();
  if (!gstStatus) {
    businessMissing.push("GST Registration Status is required");
    addMissing("business", "gstStatus", "Select your GST Registration Status.");
  } else if (gstStatus === "REGISTERED" || gstStatus === "COMPOSITION") {
    const gstClean = (b.gstNumber || "").trim().toUpperCase();
    if (!gstClean || !GSTIN_REGEX.test(gstClean)) {
      businessMissing.push("Valid 15-character GSTIN is required for GST-registered businesses");
      addMissing("business", "gstNumber", "Enter a valid 15-character GSTIN.");
    }
  } else if (!b.nonGstDeclaration) {
    businessMissing.push("Confirm non-GST declaration");
    addMissing("business", "nonGstDeclaration", "Accept the non-GST applicability declaration.");
  }
  const needsRegNo = ["Private Limited Company", "Public Limited Company", "LLP"].includes(b.businessType || "");
  if (needsRegNo && !b.registrationNumber?.trim()) {
    businessMissing.push("CIN / LLPIN Registration Number is required");
    addMissing("business", "registrationNumber", "Enter your CIN / LLPIN Business Registration Number.");
  }

  // Step 3: Address & Service Locations
  const addressMissing: string[] = [];
  const a = data.address || {};
  if (!a.registeredAddress?.trim() || a.registeredAddress.trim().length < 5) {
    addressMissing.push("Registered Business Address is required");
    addMissing("address", "registeredAddress", "Enter the Registered Business Address.");
  }
  if (!a.state?.trim()) {
    addressMissing.push("State is required");
    addMissing("address", "state", "Select the Registered State.");
  }
  if (!a.city?.trim()) {
    addressMissing.push("City is required");
    addMissing("address", "city", "Select the Registered City.");
  }
  if (!a.area?.trim()) {
    addressMissing.push("Area / Locality is required");
    addMissing("address", "area", "Enter the Area / Locality.");
  }
  if (!a.pinCode?.trim() || !PIN_REGEX.test(a.pinCode.trim())) {
    addressMissing.push("Valid 6-digit PIN Code is required");
    addMissing("address", "pinCode", "Enter a valid 6-digit PIN Code.");
  }
  if (!(a.operatingCities && a.operatingCities.length > 0)) {
    addressMissing.push("Select at least one Operating City");
    addMissing("address", "operatingCities", "Select at least one Operating City.");
  }

  // Step 4: Advertising Services
  const servicesMissing: string[] = [];
  const s = data.services || {};
  const selectedSubcategories = s.subcategoryNames || [];
  if (selectedSubcategories.length === 0) {
    servicesMissing.push("Select at least one advertising subcategory");
    addMissing("services", "subcategoryNames", "Select at least one advertising service subcategory.");
  }
  if (!s.businessNature?.trim()) {
    servicesMissing.push("Select Nature of Advertising Business");
    addMissing("services", "businessNature", "Select the Nature of your Advertising Business.");
  }
  if (!s.inventoryOwnership?.trim()) {
    servicesMissing.push("Select Inventory Ownership / Representation model");
    addMissing("services", "inventoryOwnership", "Select your Inventory Ownership or Authorization model.");
  }

  // Step 5: Mandatory Business Documents
  const applicableRequirements = getApplicableDocumentRequirements(allRequirements, {
    businessType: b.businessType,
    gstStatus: b.gstStatus,
    categoryNames: s.categoryNames,
    subcategoryNames: s.subcategoryNames,
  });
  const mandatoryReqs = applicableRequirements.filter((req) => req.isMandatory);

  const documentsMissing: string[] = [];
  let uploadedCount = 0;
  let verifiedCount = 0;
  let correctionDocCount = 0;
  let rejectedDocCount = 0;
  let expiredDocCount = 0;

  const now = new Date();
  for (const req of mandatoryReqs) {
    const doc = docByCode.get(req.code);
    const isExpired = Boolean(doc?.expiryDate && new Date(doc.expiryDate) < now);
    const effectiveStatus = isExpired && doc?.status !== "NOT_APPLICABLE" ? "EXPIRED" : doc?.status || "NOT_UPLOADED";

    if (!doc || effectiveStatus === "NOT_UPLOADED") {
      documentsMissing.push(`Upload mandatory document: ${req.name}`);
      addMissing("documents", req.code, `Upload required document: ${req.name}.`);
    } else {
      uploadedCount += 1;
      if (effectiveStatus === "VERIFIED" || effectiveStatus === "NOT_APPLICABLE") {
        verifiedCount += 1;
      } else if (effectiveStatus === "CORRECTION_REQUIRED") {
        correctionDocCount += 1;
        documentsMissing.push(`Replace document requiring correction: ${req.name}`);
        addMissing("documents", req.code, `Replace document "${req.name}" (${doc.correctionReason || "correction requested"}).`);
      } else if (effectiveStatus === "REJECTED") {
        rejectedDocCount += 1;
        documentsMissing.push(`Replace rejected document: ${req.name}`);
        addMissing("documents", req.code, `Replace rejected document "${req.name}".`);
      } else if (effectiveStatus === "EXPIRED") {
        expiredDocCount += 1;
        documentsMissing.push(`Renew expired document: ${req.name}`);
        addMissing("documents", req.code, `Upload a valid unexpired document for "${req.name}".`);
      }
      if (req.expiryDateRequired && !doc.expiryDate) {
        documentsMissing.push(`Provide expiry date for ${req.name}`);
        addMissing("documents", `${req.code}_expiry`, `Enter expiry date for ${req.name}.`);
      }
      if (req.documentNumberRequired && !doc.documentNumber?.trim()) {
        documentsMissing.push(`Provide document number for ${req.name}`);
        addMissing("documents", `${req.code}_number`, `Enter document number for ${req.name}.`);
      }
    }
  }

  // Step 6: Bank & Commercial Information
  const bankMissing: string[] = [];
  const bk = data.bank || {};
  if (!bk.accountHolderName?.trim()) {
    bankMissing.push("Account Holder Name is required");
    addMissing("bank", "accountHolderName", "Enter the Bank Account Holder Name.");
  }
  if (!bk.bankName?.trim()) {
    bankMissing.push("Bank Name is required");
    addMissing("bank", "bankName", "Enter or select the Bank Name.");
  }
  const accClean = (bk.accountNumber || "").replace(/\s+/g, "");
  const confirmClean = (bk.confirmAccountNumber || "").replace(/\s+/g, "");
  if (!accClean || accClean.length < 8 || !/^[0-9]{8,20}$/.test(accClean)) {
    bankMissing.push("Valid Account Number (8–20 digits) is required");
    addMissing("bank", "accountNumber", "Enter a valid numeric Bank Account Number (8–20 digits).");
  } else if (confirmClean && confirmClean !== accClean) {
    bankMissing.push("Account Number and Confirm Account Number do not match");
    addMissing("bank", "confirmAccountNumber", "Confirm Account Number must match Account Number.");
  }
  const ifscClean = (bk.ifscCode || "").trim().toUpperCase();
  if (!ifscClean || !IFSC_REGEX.test(ifscClean)) {
    bankMissing.push("Valid 11-character IFSC Code is required");
    addMissing("bank", "ifscCode", "Enter a valid 11-character IFSC Code (e.g., HDFC0000317).");
  }
  if (!bk.branchName?.trim()) {
    bankMissing.push("Branch Name is required");
    addMissing("bank", "branchName", "Enter the Bank Branch Name.");
  }
  if (!bk.accountType?.trim()) {
    bankMissing.push("Account Type is required");
    addMissing("bank", "accountType", "Select the Bank Account Type.");
  }

  // Step 7: Review & Agreements
  const reviewMissing: string[] = [];
  const ag = data.agreements || {};
  if (!ag.accurateInfo) {
    reviewMissing.push("Confirm business information accuracy");
    addMissing("review", "accurateInfo", "Confirm that submitted business information is accurate.");
  }
  if (!ag.validDocuments) {
    reviewMissing.push("Confirm uploaded documents are valid");
    addMissing("review", "validDocuments", "Confirm that all submitted documents are genuine and valid.");
  }
  if (!ag.advertisingRights) {
    reviewMissing.push("Confirm rights to offer selected advertising services");
    addMissing("review", "advertisingRights", "Confirm that you have necessary rights to offer the selected advertising services.");
  }
  if (!ag.partnerTerms) {
    reviewMissing.push("Accept Adpinz Partner Terms & Conditions");
    addMissing("review", "partnerTerms", "Accept the Adpinz Partner Terms & Conditions.");
  }
  if (!ag.privacyPolicy) {
    reviewMissing.push("Accept Adpinz Privacy Policy");
    addMissing("review", "privacyPolicy", "Accept the Adpinz Privacy Policy.");
  }

  function resolveStepStatus(key: StepKey, missing: string[], hasAnyInput: boolean, extraCorrection = false): StepStatus {
    if (correctionFor(key) || extraCorrection) return "requires_correction";
    if (missing.length === 0) return "completed";
    if (hasAnyInput) return "in_progress";
    return "pending";
  }

  const steps: OnboardingEvaluation["steps"] = {
    contact: {
      status: resolveStepStatus("contact", contactMissing, Boolean(data.contact?.contactName || user.phone)),
      missing: contactMissing,
      correctionReason: correctionFor("contact")?.reason,
    },
    business: {
      status: resolveStepStatus("business", businessMissing, Boolean(b.registeredName || b.businessType || b.panNumber)),
      missing: businessMissing,
      correctionReason: correctionFor("business")?.reason,
    },
    address: {
      status: resolveStepStatus("address", addressMissing, Boolean(a.registeredAddress || a.city || a.pinCode)),
      missing: addressMissing,
      correctionReason: correctionFor("address")?.reason,
    },
    services: {
      status: resolveStepStatus("services", servicesMissing, selectedSubcategories.length > 0 || Boolean(s.businessNature)),
      missing: servicesMissing,
      correctionReason: correctionFor("services")?.reason,
    },
    documents: {
      status: resolveStepStatus("documents", documentsMissing, uploadedCount > 0, correctionDocCount > 0 || rejectedDocCount > 0),
      missing: documentsMissing,
      correctionReason: correctionFor("documents")?.reason,
    },
    bank: {
      status: resolveStepStatus("bank", bankMissing, Boolean(bk.accountHolderName || bk.bankName || bk.accountNumber)),
      missing: bankMissing,
      correctionReason: correctionFor("bank")?.reason,
    },
    review: {
      status: resolveStepStatus("review", reviewMissing, Boolean(ag.accurateInfo || ag.partnerTerms || ag.privacyPolicy)),
      missing: reviewMissing,
      correctionReason: correctionFor("review")?.reason,
    },
  };

  const checklist: EvaluationItem[] = [
    { key: "email", step: "contact", label: "Email Verified", done: Boolean(user.emailVerified) },
    { key: "mobile", step: "contact", label: "Mobile Verified", done: Boolean(user.phone && user.phoneVerifiedAt) },
    { key: "business", step: "business", label: "Business Information Completed", done: businessMissing.length === 0 },
    { key: "address", step: "address", label: "Address & Locations Completed", done: addressMissing.length === 0 },
    { key: "services", step: "services", label: "Advertising Services Selected", done: servicesMissing.length === 0 },
    {
      key: "documents",
      step: "documents",
      label: "Mandatory Documents Uploaded",
      done: mandatoryReqs.length > 0 && documentsMissing.length === 0,
      detail: `${uploadedCount}/${mandatoryReqs.length} uploaded`,
    },
    { key: "bank", step: "bank", label: "Bank Information Completed", done: bankMissing.length === 0 },
    { key: "agreements", step: "review", label: "Declarations & Agreements Accepted", done: reviewMissing.length === 0 },
  ];

  const completedChecklist = checklist.filter((item) => item.done).length;
  const percent = Math.round((completedChecklist / checklist.length) * 100);
  const canSubmit = missingItems.length === 0;

  // Super Admin Approval Gate (MODULE 24 & MODULE 27)
  const approvalBlockers: string[] = [];
  if (!user.emailVerified) approvalBlockers.push("Partner email is not verified.");
  if (!user.phone || !user.phoneVerifiedAt) approvalBlockers.push("Partner mobile number is not verified.");
  if (businessMissing.length) approvalBlockers.push(`Incomplete business information: ${businessMissing[0]}`);
  if (addressMissing.length) approvalBlockers.push(`Incomplete address information: ${addressMissing[0]}`);
  if (servicesMissing.length) approvalBlockers.push("At least one advertising service must be selected.");
  if (bankMissing.length) approvalBlockers.push(`Incomplete bank information: ${bankMissing[0]}`);
  if (reviewMissing.length) approvalBlockers.push("Required Partner declarations and agreements are not accepted.");
  if (corrections.length > 0) {
    approvalBlockers.push(`${corrections.length} section correction request(s) remain unresolved.`);
  }
  for (const req of mandatoryReqs) {
    const doc = docByCode.get(req.code);
    if (!doc) {
      approvalBlockers.push(`Mandatory document not uploaded: ${req.name}`);
    } else if (doc.status !== "VERIFIED" && doc.status !== "NOT_APPLICABLE") {
      approvalBlockers.push(`Mandatory document not verified (${doc.status}): ${req.name}`);
    } else if (doc.expiryDate && new Date(doc.expiryDate) < now) {
      approvalBlockers.push(`Mandatory document has expired: ${req.name}`);
    }
  }

  return {
    steps,
    checklist,
    percent,
    canSubmit,
    missingItems,
    canApprove: approvalBlockers.length === 0,
    approvalBlockers,
    applicableRequirements,
    mandatoryDocStats: {
      total: mandatoryReqs.length,
      uploaded: uploadedCount,
      verified: verifiedCount,
      correctionRequired: correctionDocCount,
      rejected: rejectedDocCount,
      expired: expiredDocCount,
    },
  };
}

// ============================================================================
// IDS, FILE VALIDATION, AUDIT & NOTIFICATIONS (MODULES 11, 39, 40, 45)
// ============================================================================

export async function nextApplicationId(): Promise<string> {
  const year = new Date().getFullYear();
  const existing = await db.serviceProvider.findMany({
    select: { applicationId: true },
  });
  let max = 0;
  const regex = new RegExp(`^APP-${year}-(\\d+)$`);
  for (const row of existing) {
    const match = row.applicationId?.match(regex);
    if (match) max = Math.max(max, Number(match[1]));
  }
  return `APP-${year}-${String(max + 1).padStart(4, "0")}`;
}

export function validateDocumentFile(
  file: File,
  bytes: Buffer,
  requirement: Pick<NormalizedDocRequirement, "acceptedFormats" | "maxFileSizeMb">
): { ok: true; ext: string; mimeType: string } | { ok: false; error: string } {
  const maxBytes = (requirement.maxFileSizeMb || 10) * 1024 * 1024;
  if (bytes.length === 0) {
    return { ok: false, error: "Uploaded file is empty." };
  }
  if (bytes.length > maxBytes) {
    return { ok: false, error: `File exceeds the maximum allowed size of ${requirement.maxFileSizeMb} MB.` };
  }

  const ext = (file.name.split(".").pop() || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const allowed = requirement.acceptedFormats.map((f) => f.toLowerCase());
  if (!ext || !allowed.includes(ext)) {
    return { ok: false, error: `Unsupported file format. Accepted formats: ${allowed.map((f) => f.toUpperCase()).join(", ")}.` };
  }

  // Magic bytes verification to block disguised / unsafe payloads
  const isPdf = bytes.length >= 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46; // %PDF
  const isJpg = bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const isPng =
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a;

  if (ext === "pdf") {
    if (!isPdf) return { ok: false, error: "The uploaded file is not a valid PDF document." };
    return { ok: true, ext: "pdf", mimeType: "application/pdf" };
  }
  if (ext === "jpg" || ext === "jpeg") {
    if (!isJpg) return { ok: false, error: "The uploaded file is not a valid JPEG image." };
    return { ok: true, ext, mimeType: "image/jpeg" };
  }
  if (ext === "png") {
    if (!isPng) return { ok: false, error: "The uploaded file is not a valid PNG image." };
    return { ok: true, ext: "png", mimeType: "image/png" };
  }

  return { ok: false, error: "Unsupported document type." };
}

export async function logOnboardingAudit(input: {
  actorId?: string | null;
  partnerId: string;
  action: string;
  previousStatus?: string;
  newStatus?: string;
  comment?: string;
  entityType?: string;
  entityId?: string;
}) {
  const parts: string[] = [];
  if (input.previousStatus || input.newStatus) {
    parts.push(`${input.previousStatus || "NONE"} → ${input.newStatus || "NONE"}`);
  }
  if (input.comment?.trim()) {
    parts.push(input.comment.trim());
  }
  await logAudit({
    actorId: input.actorId || null,
    partnerId: input.partnerId,
    action: input.action,
    entityType: input.entityType || "PartnerOnboarding",
    entityId: input.entityId || input.partnerId,
    detail: parts.join(" · ") || null,
  });
}

export async function notifySuperAdmins(input: {
  title: string;
  body: string;
  href: string;
  emailSubject?: string;
}) {
  const admins = await db.userRole.findMany({
    where: { role: { slug: "superadmin" } },
    include: { user: true },
  });
  await Promise.all(
    admins.map(async (item) => {
      await notifyUser({
        userId: item.userId,
        title: input.title,
        body: input.body,
        href: input.href,
      }).catch(() => undefined);
      if (input.emailSubject && item.user.email) {
        await sendNoticeEmail(item.user.email, input.emailSubject, `${input.body}\n\nReview in Adpinz Admin: ${input.href}`).catch(
          () => undefined
        );
      }
    })
  );
}

export async function notifyPartner(input: {
  userId: string;
  email?: string | null;
  title: string;
  body: string;
  href: string;
  emailSubject?: string;
}) {
  await notifyUser({
    userId: input.userId,
    title: input.title,
    body: input.body,
    href: input.href,
  }).catch(() => undefined);
  if (input.email && input.emailSubject) {
    await sendNoticeEmail(input.email, input.emailSubject, `${input.body}\n\nOpen Adpinz: ${input.href}`).catch(() => undefined);
  }
}

export async function ensurePartnerApplication(userId: string) {
  const user = await db.user.findUnique({ where: { id: userId } });
  if (!user) throw Object.assign(new Error("Account not found."), { status: 404 });

  const existing = await db.serviceProvider.findUnique({ where: { userId } });
  if (existing) {
    if (!existing.applicationId) {
      return db.serviceProvider.update({
        where: { id: existing.id },
        data: { applicationId: await nextApplicationId() },
      });
    }
    return existing;
  }

  const settings = await db.platformSetting.findUnique({ where: { id: "default" } });
  const displayName = user.companyName || user.name || user.email.split("@")[0];
  const slug = await uniqueProviderSlug(displayName);
  const provider = await db.serviceProvider.create({
    data: {
      userId: user.id,
      companyName: displayName,
      slug,
      partnerCode: await nextPartnerCode(),
      contactName: user.name || "",
      gstNumber: "",
      address: "",
      city: user.city || "",
      commissionRate: settings?.defaultCommission || new Decimal(12),
      kycStatus: "PENDING",
      onboardingStatus: "PROFILE_INCOMPLETE",
      accountStatus: "INACTIVE",
      applicationId: await nextApplicationId(),
      loginEnabled: true,
      isDraft: false,
      isVerified: false,
    },
  });
  await db.providerMembership.upsert({
    where: { providerId_userId: { providerId: provider.id, userId: user.id } },
    update: { roleTitle: "Owner / Admin", status: "ACTIVE" },
    create: { providerId: provider.id, userId: user.id, roleTitle: "Owner / Admin" },
  });
  await logOnboardingAudit({
    actorId: user.id,
    partnerId: provider.id,
    action: "ACCOUNT_CREATED",
    newStatus: "PROFILE_INCOMPLETE",
    comment: provider.applicationId || provider.slug,
  });
  return provider;
}

export function partnerOnboardingHref(partner: {
  slug: string;
  kycStatus: string;
  onboardingStatus: string;
  accountStatus?: string | null;
  loginEnabled?: boolean;
  isDraft?: boolean;
  approvalWelcomeSeenAt?: Date | string | null;
}) {
  return onboardingDestinationForPartner(partner).path;
}

export { documentStatusLabel, onboardingStatusLabel } from "@/lib/partner-onboarding-labels";
