-- Partner Onboarding, Business Verification & Authorization Enhancement
-- Extends ProviderOnboardingStatus lifecycle, separates operational accountStatus,
-- adds configurable PartnerDocumentRequirement, private PartnerDocument, and PartnerChangeRequest tables.

ALTER TYPE "ProviderOnboardingStatus" ADD VALUE IF NOT EXISTS 'DRAFT';
ALTER TYPE "ProviderOnboardingStatus" ADD VALUE IF NOT EXISTS 'RESUBMITTED';
ALTER TYPE "ProviderOnboardingStatus" ADD VALUE IF NOT EXISTS 'REJECTED';
ALTER TYPE "ProviderOnboardingStatus" ADD VALUE IF NOT EXISTS 'ARCHIVED';

-- Separate operational account status and structured onboarding fields on ServiceProvider
ALTER TABLE "ServiceProvider"
  ADD COLUMN IF NOT EXISTS "accountStatus" TEXT NOT NULL DEFAULT 'INACTIVE',
  ADD COLUMN IF NOT EXISTS "applicationId" TEXT,
  ADD COLUMN IF NOT EXISTS "businessType" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "brandName" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "designation" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "alternatePhone" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "gstStatus" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "onboardingDataJson" JSONB NOT NULL DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS "approvedServicesJson" JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS "submittedAt" TIMESTAMP(3),
  ADD COLUMN IF NOT EXISTS "submissionVersion" INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS "approvedAt" TIMESTAMP(3),
  ADD COLUMN IF NOT EXISTS "approvedById" TEXT,
  ADD COLUMN IF NOT EXISTS "approvalComments" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "rejectedAt" TIMESTAMP(3),
  ADD COLUMN IF NOT EXISTS "rejectedById" TEXT,
  ADD COLUMN IF NOT EXISTS "rejectionReason" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "rejectionNotes" TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS "resubmissionAllowed" BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS "approvalWelcomeSeenAt" TIMESTAMP(3);

CREATE UNIQUE INDEX IF NOT EXISTS "ServiceProvider_applicationId_key" ON "ServiceProvider"("applicationId");

-- Existing Partner Data Compatibility (Module 41):
-- Preserve existing approved and active partners without disrupting operations.
UPDATE "ServiceProvider"
SET
  "accountStatus" = CASE
    WHEN "kycStatus" = 'SUSPENDED' OR "onboardingStatus" = 'SUSPENDED' THEN 'SUSPENDED'
    WHEN "onboardingStatus" = 'INACTIVE' OR "loginEnabled" = false THEN 'INACTIVE'
    WHEN "kycStatus" = 'APPROVED' AND "onboardingStatus" = 'APPROVED' AND "loginEnabled" = true AND "isDraft" = false THEN 'ACTIVE'
    ELSE 'INACTIVE'
  END,
  "approvedAt" = CASE
    WHEN "kycStatus" = 'APPROVED' AND "onboardingStatus" = 'APPROVED' AND "approvedAt" IS NULL THEN CURRENT_TIMESTAMP
    ELSE "approvedAt"
  END,
  "approvalWelcomeSeenAt" = CASE
    WHEN "kycStatus" = 'APPROVED' AND "onboardingStatus" = 'APPROVED' AND "approvalWelcomeSeenAt" IS NULL THEN CURRENT_TIMESTAMP
    ELSE "approvalWelcomeSeenAt"
  END,
  "approvedServicesJson" = CASE
    WHEN "kycStatus" = 'APPROVED' AND "onboardingStatus" = 'APPROVED' AND "approvedServicesJson" = '[]'::jsonb THEN
      CASE
        WHEN "servicesJson" IS NOT NULL AND "servicesJson" <> '[]'::jsonb THEN "servicesJson"
        WHEN "primaryCategory" <> '' THEN to_jsonb(ARRAY(
          SELECT trim(value)
          FROM unnest(string_to_array("primaryCategory", ',')) AS value
          WHERE trim(value) <> ''
        ))
        ELSE '[]'::jsonb
      END
    ELSE "approvedServicesJson"
  END,
  "applicationId" = COALESCE(
    "applicationId",
    'APP-' || COALESCE(NULLIF("partnerCode", ''), UPPER(SUBSTRING("id" FROM 1 FOR 8)))
  );

-- Configurable Partner Document Requirements (Module 9 & 10)
CREATE TABLE IF NOT EXISTS "PartnerDocumentRequirement" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "code" TEXT NOT NULL,
  "description" TEXT NOT NULL DEFAULT '',
  "businessTypesJson" JSONB NOT NULL DEFAULT '[]'::jsonb,
  "categoriesJson" JSONB NOT NULL DEFAULT '[]'::jsonb,
  "subcategoriesJson" JSONB NOT NULL DEFAULT '[]'::jsonb,
  "gstRequiredOnly" BOOLEAN NOT NULL DEFAULT false,
  "isMandatory" BOOLEAN NOT NULL DEFAULT true,
  "acceptedFormatsJson" JSONB NOT NULL DEFAULT '["pdf","jpg","jpeg","png"]'::jsonb,
  "maxFileSizeMb" INTEGER NOT NULL DEFAULT 10,
  "expiryDateRequired" BOOLEAN NOT NULL DEFAULT false,
  "documentNumberRequired" BOOLEAN NOT NULL DEFAULT false,
  "acceptedAlternatives" TEXT NOT NULL DEFAULT '',
  "displayOrder" INTEGER NOT NULL DEFAULT 0,
  "isActive" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "PartnerDocumentRequirement_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "PartnerDocumentRequirement_code_key" ON "PartnerDocumentRequirement"("code");

-- Partner Uploaded Verification Documents with Version History (Modules 11, 12, 24, 38, 45)
CREATE TABLE IF NOT EXISTS "PartnerDocument" (
  "id" TEXT NOT NULL,
  "providerId" TEXT NOT NULL,
  "requirementId" TEXT,
  "documentCode" TEXT NOT NULL,
  "documentName" TEXT NOT NULL,
  "fileName" TEXT NOT NULL,
  "storageKey" TEXT NOT NULL,
  "mimeType" TEXT NOT NULL,
  "fileSize" INTEGER NOT NULL DEFAULT 0,
  "documentNumber" TEXT NOT NULL DEFAULT '',
  "issueDate" TIMESTAMP(3),
  "expiryDate" TIMESTAMP(3),
  "status" TEXT NOT NULL DEFAULT 'UPLOADED',
  "reviewerId" TEXT,
  "reviewedAt" TIMESTAMP(3),
  "reviewerComments" TEXT NOT NULL DEFAULT '',
  "correctionReason" TEXT NOT NULL DEFAULT '',
  "version" INTEGER NOT NULL DEFAULT 1,
  "isCurrent" BOOLEAN NOT NULL DEFAULT true,
  "uploadedById" TEXT,
  "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "PartnerDocument_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "PartnerDocument_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "ServiceProvider"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "PartnerDocument_requirementId_fkey" FOREIGN KEY ("requirementId") REFERENCES "PartnerDocumentRequirement"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "PartnerDocument_providerId_idx" ON "PartnerDocument"("providerId");
CREATE INDEX IF NOT EXISTS "PartnerDocument_documentCode_idx" ON "PartnerDocument"("providerId", "documentCode");

-- Partner Additional Advertising Services & Post-Approval Sensitive Change Requests (Modules 33, 37, 38)
CREATE TABLE IF NOT EXISTS "PartnerChangeRequest" (
  "id" TEXT NOT NULL,
  "providerId" TEXT NOT NULL,
  "requestType" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'PENDING',
  "payloadJson" JSONB NOT NULL DEFAULT '{}'::jsonb,
  "supportingDocsJson" JSONB NOT NULL DEFAULT '[]'::jsonb,
  "requestedById" TEXT NOT NULL,
  "reviewedById" TEXT,
  "reviewerComments" TEXT NOT NULL DEFAULT '',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "reviewedAt" TIMESTAMP(3),

  CONSTRAINT "PartnerChangeRequest_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "PartnerChangeRequest_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "ServiceProvider"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "PartnerChangeRequest_providerId_idx" ON "PartnerChangeRequest"("providerId");

-- Enforce service_role-only RLS matching existing Adpinz security policy
DO $$
DECLARE
  t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['PartnerDocumentRequirement', 'PartnerDocument', 'PartnerChangeRequest'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('REVOKE ALL ON TABLE public.%I FROM anon, authenticated', t);
    EXECUTE format('GRANT ALL ON TABLE public.%I TO service_role', t);
  END LOOP;
END $$;
