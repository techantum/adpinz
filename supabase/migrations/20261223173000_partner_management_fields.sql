-- AlterTable
ALTER TABLE "ServiceProvider" ADD COLUMN "partnerType" TEXT NOT NULL DEFAULT 'Agency';
ALTER TABLE "ServiceProvider" ADD COLUMN "servicesJson" JSONB NOT NULL DEFAULT '[]';
ALTER TABLE "ServiceProvider" ADD COLUMN "panNumber" TEXT NOT NULL DEFAULT '';
ALTER TABLE "ServiceProvider" ADD COLUMN "state" TEXT NOT NULL DEFAULT '';
ALTER TABLE "ServiceProvider" ADD COLUMN "pinCode" TEXT NOT NULL DEFAULT '';
ALTER TABLE "ServiceProvider" ADD COLUMN "loginEnabled" BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE "ServiceProvider" ADD COLUMN "manageOrdersViewOnly" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "ServiceProvider" ADD COLUMN "isDraft" BOOLEAN NOT NULL DEFAULT false;

UPDATE "ServiceProvider"
SET "state" = CASE
  WHEN "city" ILIKE '%Hyderabad%' THEN 'Telangana'
  WHEN "city" ILIKE '%Bengaluru%' OR "city" ILIKE '%Bangalore%' THEN 'Karnataka'
  WHEN "city" ILIKE '%Mumbai%' OR "city" ILIKE '%Pune%' THEN 'Maharashtra'
  WHEN "city" ILIKE '%Chennai%' THEN 'Tamil Nadu'
  WHEN "city" ILIKE '%Delhi%' THEN 'Delhi'
  WHEN "city" ILIKE '%Ahmedabad%' THEN 'Gujarat'
  ELSE "state"
END
WHERE "state" = '';

UPDATE "ServiceProvider"
SET "servicesJson" = to_jsonb(ARRAY(
  SELECT trim(value)
  FROM unnest(string_to_array("primaryCategory", ',')) AS value
  WHERE trim(value) <> ''
))
WHERE "primaryCategory" <> '' AND "servicesJson" = '[]'::jsonb;

-- CreateTable
CREATE TABLE "PartnerCommissionRule" (
    "id" TEXT NOT NULL,
    "locationScope" TEXT NOT NULL DEFAULT 'ALL',
    "state" TEXT NOT NULL DEFAULT '',
    "city" TEXT NOT NULL DEFAULT '',
    "mediumType" TEXT NOT NULL DEFAULT '',
    "mediaType" TEXT NOT NULL DEFAULT '',
    "partnerScope" TEXT NOT NULL DEFAULT 'ALL',
    "partnerIdsJson" JSONB NOT NULL DEFAULT '[]',
    "commissionType" TEXT NOT NULL DEFAULT 'PERCENTAGE',
    "commissionRate" DECIMAL(5,2) NOT NULL,
    "validFrom" TIMESTAMP(3),
    "validTo" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PartnerCommissionRule_pkey" PRIMARY KEY ("id")
);

INSERT INTO "PartnerCommissionRule" (
  "id", "locationScope", "state", "city", "mediumType", "mediaType",
  "partnerScope", "partnerIdsJson", "commissionType", "commissionRate",
  "isActive", "createdAt", "updatedAt"
) VALUES
  ('seed-comm-hyd-hoarding', 'SPECIFIC', 'Telangana', 'Hyderabad', 'Outdoor', 'Hoarding', 'ALL', '[]', 'PERCENTAGE', 10.00, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed-comm-hyd-unipole', 'SPECIFIC', 'Telangana', 'Hyderabad', 'Outdoor', 'Unipole', 'ALL', '[]', 'PERCENTAGE', 12.00, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed-comm-blr-shelter', 'SPECIFIC', 'Karnataka', 'Bengaluru', 'Outdoor', 'Bus Shelter', 'ALL', '[]', 'PERCENTAGE', 8.00, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed-comm-mum-mall', 'SPECIFIC', 'Maharashtra', 'Mumbai', 'Indoor', 'Mall Advertising', 'ALL', '[]', 'PERCENTAGE', 15.00, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('seed-comm-default', 'ALL', '', '', 'Outdoor', 'LED Billboard', 'ALL', '[]', 'PERCENTAGE', 12.00, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
