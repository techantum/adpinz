ALTER TABLE "Agent" ADD COLUMN "slug" TEXT;
ALTER TABLE "Agent" ADD COLUMN "previousSlug" TEXT;
ALTER TABLE "PartnerAgentRelationship" ADD COLUMN "loginEnabled" BOOLEAN NOT NULL DEFAULT true;

UPDATE "Agent"
SET "slug" = TRIM(BOTH '-' FROM LOWER(REGEXP_REPLACE("name", '[^a-zA-Z0-9]+', '-', 'g')))
WHERE "slug" IS NULL;

UPDATE "Agent"
SET "slug" = 'agent-' || SUBSTRING("id" FROM 1 FOR 8)
WHERE "slug" IS NULL OR "slug" = '';

UPDATE "Agent" AS current
SET "slug" = current."slug" || '-' || SUBSTRING(current."id" FROM 1 FOR 6)
WHERE EXISTS (
  SELECT 1 FROM "Agent" AS other
  WHERE other."slug" = current."slug" AND other."id" <> current."id"
)
OR EXISTS (
  SELECT 1 FROM "ServiceProvider" AS partner
  WHERE partner."slug" = current."slug" OR partner."previousSlug" = current."slug"
);

ALTER TABLE "Agent" ALTER COLUMN "slug" SET NOT NULL;
CREATE UNIQUE INDEX "Agent_slug_key" ON "Agent"("slug");
