-- CreateEnum
CREATE TYPE "CatalogStatus" AS ENUM ('DRAFT', 'ACTIVE', 'INACTIVE', 'ARCHIVED');

-- AlterTable
ALTER TABLE "ServiceCategory" ADD COLUMN "code" TEXT NOT NULL DEFAULT '';
ALTER TABLE "ServiceCategory" ADD COLUMN "imagePath" TEXT;
ALTER TABLE "ServiceCategory" ADD COLUMN "description" TEXT NOT NULL DEFAULT '';
ALTER TABLE "ServiceCategory" ADD COLUMN "isFeatured" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "ServiceCategory" ADD COLUMN "status" "CatalogStatus" NOT NULL DEFAULT 'ACTIVE';

UPDATE "ServiceCategory" SET "code" = 'IN', "description" = 'Indoor advertising opportunities across malls, cinema, retail and offices.' WHERE "slug" = 'indoor' AND "code" = '';
UPDATE "ServiceCategory" SET "code" = 'OUT', "description" = 'Outdoor advertising opportunities across multiple locations and formats.' WHERE "slug" = 'outdoor' AND "code" = '';
UPDATE "ServiceCategory" SET "code" = 'DIG', "description" = 'Digital advertising opportunities across social, search, video and web.' WHERE "slug" = 'digital' AND "code" = '';
UPDATE "ServiceCategory" SET "code" = UPPER(SUBSTRING("slug" FROM 1 FOR 3)) WHERE "code" = '';

CREATE UNIQUE INDEX "ServiceCategory_code_key" ON "ServiceCategory"("code");

-- CreateTable
CREATE TABLE "Subcategory" (
    "id" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "icon" TEXT NOT NULL DEFAULT 'category',
    "coverImagePath" TEXT,
    "description" TEXT NOT NULL DEFAULT '',
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "status" "CatalogStatus" NOT NULL DEFAULT 'ACTIVE',
    "usesDynamicListingForm" BOOLEAN NOT NULL DEFAULT false,
    "configJson" JSONB NOT NULL DEFAULT '{}',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Subcategory_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Subcategory_slug_key" ON "Subcategory"("slug");
CREATE UNIQUE INDEX "Subcategory_code_key" ON "Subcategory"("code");

CREATE TABLE "CatalogMaterial" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "imagePath" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "CatalogMaterial_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CatalogMaterial_code_key" ON "CatalogMaterial"("code");

CREATE TABLE "CatalogInclusion" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "CatalogInclusion_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CatalogInclusion_code_key" ON "CatalogInclusion"("code");

ALTER TABLE "MediaListing" ADD COLUMN "subcategoryId" TEXT;

ALTER TABLE "Subcategory" ADD CONSTRAINT "Subcategory_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "ServiceCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "MediaListing" ADD CONSTRAINT "MediaListing_subcategoryId_fkey" FOREIGN KEY ("subcategoryId") REFERENCES "Subcategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;
