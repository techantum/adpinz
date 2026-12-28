ALTER TABLE "ServiceProvider" ADD COLUMN "partnerCode" TEXT;
ALTER TABLE "Agent" ADD COLUMN "agentCode" TEXT;
ALTER TABLE "PartnerAgentRelationship" ADD COLUMN "notes" TEXT;

CREATE UNIQUE INDEX "ServiceProvider_partnerCode_key" ON "ServiceProvider"("partnerCode");
CREATE UNIQUE INDEX "Agent_agentCode_key" ON "Agent"("agentCode");

WITH numbered AS (
  SELECT "id", ROW_NUMBER() OVER (ORDER BY "companyName") AS n
  FROM "ServiceProvider"
  WHERE "partnerCode" IS NULL
)
UPDATE "ServiceProvider" AS provider
SET "partnerCode" = 'PT-' || LPAD(numbered.n::text, 4, '0')
FROM numbered
WHERE provider."id" = numbered."id";

WITH numbered AS (
  SELECT "id", ROW_NUMBER() OVER (ORDER BY "createdAt") AS n
  FROM "Agent"
  WHERE "agentCode" IS NULL
)
UPDATE "Agent" AS agent
SET "agentCode" = 'AG-' || LPAD(numbered.n::text, 4, '0')
FROM numbered
WHERE agent."id" = numbered."id";
