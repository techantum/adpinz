import { db } from "@/lib/db";
import { listingUsesConfig, parseConfig, type CatalogStatus } from "@/lib/catalog-config";

export async function uniqueCategorySlug(base: string, ignoreId?: string) {
  const root = base || "category";
  let slug = root;
  let n = 2;
  while (true) {
    const found = await db.serviceCategory.findUnique({ where: { slug } });
    if (!found || found.id === ignoreId) return slug;
    slug = `${root}-${n++}`;
  }
}

export async function uniqueSubcategorySlug(base: string, ignoreId?: string) {
  const root = base || "subcategory";
  let slug = root;
  let n = 2;
  while (true) {
    const found = await db.subcategory.findUnique({ where: { slug } });
    if (!found || found.id === ignoreId) return slug;
    slug = `${root}-${n++}`;
  }
}

export function statusFlags(status: CatalogStatus) {
  return {
    status,
    isActive: status === "ACTIVE",
  };
}

export async function categoryUsage(categoryId: string) {
  const [subcategories, listings] = await Promise.all([
    db.subcategory.count({ where: { categoryId, status: { not: "ARCHIVED" } } }),
    db.mediaListing.findMany({ where: { categoryId }, select: { id: true } }),
  ]);
  const listingIds = listings.map((item) => item.id);
  const bookings = listingIds.length
    ? await db.booking.count({ where: { listingId: { in: listingIds } } })
    : 0;
  return { subcategories, listings: listings.length, bookings, campaigns: bookings };
}

export async function subcategoryUsage(subcategoryId: string) {
  const listings = await db.mediaListing.findMany({ where: { subcategoryId }, select: { id: true } });
  const listingIds = listings.map((item) => item.id);
  const bookings = listingIds.length
    ? await db.booking.count({ where: { listingId: { in: listingIds } } })
    : 0;
  return { listings: listings.length, bookings, inventory: listings.length };
}

export async function configItemInUse(subcategoryId: string, itemId: string) {
  const listings = await db.mediaListing.findMany({
    where: { subcategoryId },
    select: { attributesJson: true },
  });
  return listings.some((listing) => listingUsesConfig(listing.attributesJson, [itemId]));
}

export async function serializeSubcategory(id: string) {
  const subcategory = await db.subcategory.findUnique({
    where: { id },
    include: { category: true, listings: { select: { id: true } } },
  });
  if (!subcategory) return null;
  const [materials, inclusions] = await Promise.all([
    db.catalogMaterial.findMany({ orderBy: { name: "asc" } }),
    db.catalogInclusion.findMany({ orderBy: { displayOrder: "asc" } }),
  ]);
  return {
    ...subcategory,
    listingCount: subcategory.listings.length,
    config: parseConfig(subcategory.configJson),
    materials,
    inclusions,
    categoryName: subcategory.category.name,
    categoryStatus: subcategory.category.status,
  };
}

export async function serializeCategory(id: string) {
  const category = await db.serviceCategory.findUnique({
    where: { id },
    include: {
      subcategories: { orderBy: { displayOrder: "asc" }, include: { listings: { select: { id: true } } } },
      listings: { select: { id: true } },
    },
  });
  if (!category) return null;
  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    code: category.code,
    icon: category.icon,
    imagePath: category.imagePath,
    description: category.description,
    displayOrder: category.displayOrder,
    isFeatured: category.isFeatured,
    status: category.status,
    isActive: category.isActive,
    listingCount: category.listings.length,
    subcategoryCount: category.subcategories.filter((item) => item.status !== "ARCHIVED").length,
    subcategories: category.subcategories.map((item) => ({
      id: item.id,
      name: item.name,
      slug: item.slug,
      code: item.code,
      status: item.status,
      displayOrder: item.displayOrder,
      listingCount: item.listings.length,
      usesDynamicListingForm: item.usesDynamicListingForm,
    })),
  };
}
