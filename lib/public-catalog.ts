import { db } from "@/lib/db";
import { ensureCatalogMasters } from "@/lib/catalog-bootstrap";

export type PublicCategory = {
  id: string;
  name: string;
  slug: string;
  code: string;
  icon: string;
  imagePath: string;
  description: string;
  displayOrder: number;
  isFeatured: boolean;
  subcategoryCount: number;
  subcategories: PublicSubcategory[];
};

export type PublicSubcategory = {
  id: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  name: string;
  slug: string;
  code: string;
  icon: string;
  coverImagePath: string;
  description: string;
  displayOrder: number;
  usesDynamicListingForm: boolean;
};

export type PublicGenre = {
  id: string;
  name: string;
  slug: string;
  icon: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  webNav: boolean;
  providerEnabled: boolean;
};

export async function getPublicCatalog() {
  await ensureCatalogMasters();

  const [categoryRows, subcategoryRows, genreRows] = await Promise.all([
    db.serviceCategory.findMany({
      where: { isActive: true, status: "ACTIVE" },
      orderBy: { displayOrder: "asc" },
    }),
    db.subcategory.findMany({
      where: { status: "ACTIVE" },
      include: { category: true },
      orderBy: { displayOrder: "asc" },
    }),
    db.genre.findMany({
      where: { isActive: true },
      include: { category: true },
      orderBy: { name: "asc" },
    }),
  ]);

  const activeCategoryIds = new Set(categoryRows.map((c) => c.id));

  const subcategories: PublicSubcategory[] = subcategoryRows
    .filter((item) => activeCategoryIds.has(item.categoryId))
    .map((item) => ({
      id: item.id,
      categoryId: item.categoryId,
      categoryName: item.category.name,
      categorySlug: item.category.slug,
      name: item.name,
      slug: item.slug,
      code: item.code,
      icon: item.icon || item.category.icon || "category",
      coverImagePath: item.coverImagePath || item.category.imagePath || "",
      description: item.description || "",
      displayOrder: item.displayOrder,
      usesDynamicListingForm: item.usesDynamicListingForm,
    }));

  const categories: PublicCategory[] = categoryRows.map((cat) => {
    const subs = subcategories.filter((sub) => sub.categoryId === cat.id);
    return {
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      code: cat.code,
      icon: cat.icon || "category",
      imagePath: cat.imagePath || "",
      description: cat.description || "",
      displayOrder: cat.displayOrder,
      isFeatured: cat.isFeatured,
      subcategoryCount: subs.length,
      subcategories: subs,
    };
  });

  const genres: PublicGenre[] = genreRows
    .filter((g) => activeCategoryIds.has(g.categoryId))
    .map((g) => ({
      id: g.id,
      name: g.name,
      slug: g.slug,
      icon: g.icon || g.category.icon || "category",
      categoryId: g.categoryId,
      categorySlug: g.category.slug,
      categoryName: g.category.name,
      webNav: g.webNav,
      providerEnabled: g.providerEnabled,
    }));

  return { categories, subcategories, genres };
}
