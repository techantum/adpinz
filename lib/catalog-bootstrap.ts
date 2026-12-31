import { db, type InputJsonValue } from "@/lib/db";
import { inferListingService } from "@/lib/service-catalog";
import { emptyConfig, parseConfig, type SpecField, type SubcategoryConfig } from "@/lib/catalog-config";
import {
  DEFAULT_INCLUSIONS,
  DEFAULT_MATERIALS,
  EXISTING_SUBCATEGORIES,
  autoBrandingConfig,
  busBrandingConfig,
} from "@/lib/catalog-defaults";

const CATEGORY_META: Record<string, { code: string; description: string; order: number; icon: string; imagePath: string }> = {
  indoor: {
    code: "IN",
    description: "Indoor advertising opportunities across malls, cinema, retail and offices.",
    order: 1,
    icon: "storefront",
    imagePath: "/images/category_indoor_mall.jpg",
  },
  outdoor: {
    code: "OUT",
    description: "Outdoor advertising opportunities across multiple locations and formats.",
    order: 2,
    icon: "signpost",
    imagePath: "/images/hoarding_necklace_road.jpg",
  },
  digital: {
    code: "DIG",
    description: "Digital advertising opportunities across social, search, video and web.",
    order: 3,
    icon: "tv",
    imagePath: "/images/service_social_media.jpg",
  },
};

export async function ensureCatalogMasters() {
  const categories = await db.serviceCategory.findMany();
  for (const category of categories) {
    const meta = CATEGORY_META[category.slug];
    const code = category.code || meta?.code || category.slug.slice(0, 3).toUpperCase();
    if (
      category.code !== code ||
      (!category.description && meta?.description) ||
      (!category.imagePath && meta?.imagePath) ||
      (!category.icon && meta?.icon)
    ) {
      await db.serviceCategory.update({
        where: { id: category.id },
        data: {
          code,
          description: category.description || meta?.description || "",
          displayOrder: category.displayOrder || meta?.order || 0,
          icon: category.icon || meta?.icon || "category",
          imagePath: category.imagePath || meta?.imagePath || null,
          status: category.status || (category.isActive ? "ACTIVE" : "INACTIVE"),
        },
      });
    }
  }

  for (const material of DEFAULT_MATERIALS) {
    await db.catalogMaterial.upsert({
      where: { code: material.code },
      update: {},
      create: material,
    });
  }
  for (const inclusion of DEFAULT_INCLUSIONS) {
    await db.catalogInclusion.upsert({
      where: { code: inclusion.code },
      update: {},
      create: inclusion,
    });
  }

  const categoryBySlug = Object.fromEntries((await db.serviceCategory.findMany()).map((item) => [item.slug, item]));
  for (const item of EXISTING_SUBCATEGORIES) {
    const category = categoryBySlug[item.category];
    if (!category) continue;
    const existing = await db.subcategory.findFirst({
      where: { OR: [{ slug: item.slug }, { code: item.code }, { name: item.name, categoryId: category.id }] },
    });
    if (existing) {
      if (!existing.coverImagePath || !existing.description || existing.icon === "category") {
        await db.subcategory.update({
          where: { id: existing.id },
          data: {
            coverImagePath: existing.coverImagePath || item.coverImagePath,
            description: existing.description || item.description,
            icon: existing.icon && existing.icon !== "category" ? existing.icon : item.icon,
          },
        });
      }
      continue;
    }
    await db.subcategory.create({
      data: {
        categoryId: category.id,
        name: item.name,
        slug: item.slug,
        code: item.code,
        icon: item.icon,
        coverImagePath: item.coverImagePath,
        description: item.description,
        displayOrder: item.order,
        status: "ACTIVE",
        usesDynamicListingForm: false,
        configJson: emptyConfig(),
      },
    });
  }

  const materials = Object.fromEntries((await db.catalogMaterial.findMany()).map((item) => [item.code, item.id]));
  const inclusions = Object.fromEntries((await db.catalogInclusion.findMany()).map((item) => [item.code, item.id]));
  const outdoor = categoryBySlug.outdoor;
  if (outdoor) {
    await upsertConfiguredSubcategory({
      categoryId: outdoor.id,
      name: "Bus Branding",
      slug: "bus-branding",
      code: "OUT-BUS",
      icon: "directions_bus",
      coverImagePath: "/images/home_transit_bus_shelter.jpg",
      description: "Branding on city and intercity buses for high-visibility mass reach.",
      displayOrder: 7,
      config: busBrandingConfig(materials, inclusions),
    });
    await upsertConfiguredSubcategory({
      categoryId: outdoor.id,
      name: "Auto Branding",
      slug: "auto-branding",
      code: "OUT-AUTO",
      icon: "commute",
      coverImagePath: "/images/service_metro_transit.jpg",
      description: "Branding on auto-rickshaws for high visibility, local reach and cost-effective business promotions.",
      displayOrder: 8,
      config: autoBrandingConfig(materials, inclusions),
    });
  }

  await backfillListingSubcategories();
}

async function upsertConfiguredSubcategory(input: {
  categoryId: string;
  name: string;
  slug: string;
  code: string;
  icon: string;
  coverImagePath: string;
  description: string;
  displayOrder: number;
  config: ReturnType<typeof busBrandingConfig>;
}) {
  const existing = await db.subcategory.findFirst({
    where: { OR: [{ slug: input.slug }, { code: input.code }, { name: input.name, categoryId: input.categoryId }] },
  });
  if (existing) {
    const raw = (existing.configJson || {}) as { specifications?: unknown[]; additionalSpecifications?: unknown[] };
    const rawSpecs = [...(Array.isArray(raw.specifications) ? raw.specifications : []), ...(Array.isArray(raw.additionalSpecifications) ? raw.additionalSpecifications : [])];
    const needsFilterUpgrade = rawSpecs.some((spec) => spec && typeof spec === "object" && !("filterExpanded" in spec));
    const nextConfig = needsFilterUpgrade ? mergePublicFilterDefaults(parseConfig(existing.configJson), parseConfig(input.config)) : null;
    if (!existing.usesDynamicListingForm || nextConfig || !existing.coverImagePath || existing.icon === "category") {
      await db.subcategory.update({
        where: { id: existing.id },
        data: {
          usesDynamicListingForm: true,
          description: existing.description || input.description,
          icon: existing.icon && existing.icon !== "category" ? existing.icon : input.icon,
          coverImagePath: existing.coverImagePath || input.coverImagePath,
          configJson: (nextConfig || (Object.keys((existing.configJson as object) || {}).length ? parseConfig(existing.configJson) : input.config)) as InputJsonValue,
        },
      });
    }
    return existing;
  }
  return db.subcategory.create({
    data: {
      categoryId: input.categoryId,
      name: input.name,
      slug: input.slug,
      code: input.code,
      icon: input.icon,
      coverImagePath: input.coverImagePath,
      description: input.description,
      displayOrder: input.displayOrder,
      status: "ACTIVE",
      usesDynamicListingForm: true,
      configJson: input.config as InputJsonValue,
    },
  });
}

function mergePublicFilterDefaults(current: SubcategoryConfig, fallback: SubcategoryConfig): SubcategoryConfig {
  const fallbackById = new Map(
    [...fallback.specifications, ...fallback.additionalSpecifications].map((spec) => [spec.id, spec])
  );
  const upgrade = (specs: SpecField[]) =>
    specs.map((spec) => {
      const source = fallbackById.get(spec.id);
      if (!source) return { ...spec, availableAsFilter: spec.availableAsFilter !== false, filterExpanded: spec.filterExpanded !== false };
      return {
        ...spec,
        availableAsFilter: source.availableAsFilter,
        filterControlType: spec.filterControlType || source.filterControlType,
        filterDisplayOrder: spec.filterDisplayOrder ?? source.filterDisplayOrder,
        filterExpanded: source.filterExpanded,
        allowMultiple: source.allowMultiple,
        searchWithinOptions: spec.searchWithinOptions || source.searchWithinOptions,
        rangeGroups: spec.rangeGroups.length ? spec.rangeGroups : source.rangeGroups,
      };
    });
  return {
    ...current,
    specifications: upgrade(current.specifications),
    additionalSpecifications: upgrade(current.additionalSpecifications),
  };
}

export async function backfillListingSubcategories() {
  const [listings, subcategories] = await Promise.all([
    db.mediaListing.findMany({
      where: { subcategoryId: null },
      include: { genre: true, category: true },
    }),
    db.subcategory.findMany(),
  ]);
  const byName = new Map(subcategories.map((item) => [item.name.toLowerCase(), item]));
  for (const listing of listings) {
    const attributes = listing.attributesJson as { service?: string; subcategoryName?: string } | null;
    const inferred =
      attributes?.subcategoryName ||
      attributes?.service ||
      inferListingService({
        title: listing.title,
        genre: listing.genre.name,
        category: listing.category.name,
        categorySlug: listing.category.slug,
        dimensions: listing.dimensions,
        area: listing.area,
        illumination: listing.illumination,
      });
    const match = byName.get(String(inferred || "").toLowerCase());
    if (!match) continue;
    await db.mediaListing.update({
      where: { id: listing.id },
      data: { subcategoryId: match.id },
    });
  }
}
