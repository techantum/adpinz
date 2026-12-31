-- Add rich metadata columns to MasterDropdown and SiteBranding for full dynamic CMS and Master Data management
ALTER TABLE "MasterDropdown" ADD COLUMN IF NOT EXISTS "groupLabel" TEXT NOT NULL DEFAULT '';
ALTER TABLE "MasterDropdown" ADD COLUMN IF NOT EXISTS "moduleName" TEXT NOT NULL DEFAULT 'General';
ALTER TABLE "MasterDropdown" ADD COLUMN IF NOT EXISTS "parentValue" TEXT NOT NULL DEFAULT '';
ALTER TABLE "MasterDropdown" ADD COLUMN IF NOT EXISTS "displayOrder" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "MasterDropdown" ADD COLUMN IF NOT EXISTS "metaJson" JSONB NOT NULL DEFAULT '{}'::jsonb;

ALTER TABLE "SiteBranding" ADD COLUMN IF NOT EXISTS "configJson" JSONB NOT NULL DEFAULT '{}'::jsonb;
