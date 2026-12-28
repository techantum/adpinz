-- AlterTable
ALTER TABLE "ServiceProvider" ADD COLUMN "slug" TEXT;
ALTER TABLE "ServiceProvider" ADD COLUMN "previousSlug" TEXT;

UPDATE "ServiceProvider"
SET "slug" = TRIM(BOTH '-' FROM LOWER(REGEXP_REPLACE("companyName", '[^a-zA-Z0-9]+', '-', 'g')))
WHERE "slug" IS NULL;

UPDATE "ServiceProvider"
SET "slug" = 'provider-' || SUBSTRING("id" FROM 1 FOR 8)
WHERE "slug" IS NULL OR "slug" = '';

UPDATE "ServiceProvider" AS current
SET "slug" = current."slug" || '-' || SUBSTRING(current."id" FROM 1 FOR 6)
WHERE EXISTS (
  SELECT 1
  FROM "ServiceProvider" AS other
  WHERE other."slug" = current."slug" AND other."id" <> current."id"
);

ALTER TABLE "ServiceProvider" ALTER COLUMN "slug" SET NOT NULL;

CREATE UNIQUE INDEX "ServiceProvider_slug_key" ON "ServiceProvider"("slug");
