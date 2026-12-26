import { prisma } from "@/lib/prisma";
import { listingUsesConfig, parseConfig, type CatalogStatus } from "@/lib/catalog-config";

export async function uniqueCategorySlug(base: string, ignoreId?: string) {
  const root = base || "category";
  let slug = root;
  let n = 2;
  while (true) {
    const found = await prisma.serviceCategory.findUnique({ where: { slug } });
    if (!found || found.id === ignoreId) return slug;
    slug = `${root}-${n++}`;
  }
}

export async function uniqueSubcategorySlug(base: string, ignoreId?: string) {
  const root = base || "subcategory";
  let slug = root;
  let n = 2;
  while (true) {
    const found = await prisma.subcategory.findUnique({ where: { slug } });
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
    prisma.subcategory.count({ where: { categoryId, status: { not: "ARCHIVED" } } }),
    prisma.mediaListing.findMany({ where: { categoryId }, select: { id: true } }),
  ]);
  const listingIds = listings.map((item) => item.id);
  const bookings = listingIds.length
    ? await prisma.booking.count({ where: { listingId: { in: listingIds } } })
    : 0;
  return { subcategories, listings: listings.length, bookings, campaigns: bookings };
}

export async function subcategoryUsage(subcategoryId: string) {
  const listings = await prisma.mediaListing.findMany({ where: { subcategoryId }, select: { id: true } });
  const listingIds = listings.map((item) => item.id);
  const bookings = listingIds.length
    ? await prisma.booking.count({ where: { listingId: { in: listingIds } } })
    : 0;
  return { listings: listings.length, bookings, inventory: listings.length };
}

export async function configItemInUse(subcategoryId: string, itemId: string) {
  const listings = await prisma.mediaListing.findMany({
    where: { subcategoryId },
    select: { attributesJson: true },
  });
  return listings.some((listing) => listingUsesConfig(listing.attributesJson, [itemId]));
}

export async function serializeSubcategory(id: string) {
  const subcategory = await prisma.subcategory.findUnique({
    where: { id },
    include: { category: true, listings: { select: { id: true } } },
  });
  if (!subcategory) return null;
  const [materials, inclusions] = await Promise.all([
    prisma.catalogMaterial.findMany({ orderBy: { name: "asc" } }),
    prisma.catalogInclusion.findMany({ orderBy: { displayOrder: "asc" } }),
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
  const category = await prisma.serviceCategory.findUnique({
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
