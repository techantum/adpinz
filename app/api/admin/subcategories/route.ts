import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { jsonError, requireRole } from "@/lib/guards";
import { ensureCatalogMasters } from "@/lib/catalog-bootstrap";
import { CATALOG_STATUSES, emptyConfig, parseConfig, slugify } from "@/lib/catalog-config";
import { serializeSubcategory, uniqueSubcategorySlug } from "@/lib/catalog-admin";

const createSchema = z.object({
  categoryId: z.string().min(1),
  name: z.string().min(2),
  code: z.string().min(2),
  slug: z.string().optional(),
  displayOrder: z.number().int().min(0),
  description: z.string().max(300).optional(),
  icon: z.string().optional(),
  coverImagePath: z.string().optional(),
  status: z.enum(CATALOG_STATUSES).optional(),
  usesDynamicListingForm: z.boolean().optional(),
  config: z.unknown().optional(),
});

export async function GET(request: Request) {
  try {
    await requireRole(["superadmin"]);
    await ensureCatalogMasters();
    const url = new URL(request.url);
    const categoryId = url.searchParams.get("categoryId") || "";
    const items = await prisma.subcategory.findMany({
      where: categoryId ? { categoryId } : undefined,
      include: { category: true, listings: { select: { id: true } } },
      orderBy: { displayOrder: "asc" },
    });
    const [materials, inclusions, categories] = await Promise.all([
      prisma.catalogMaterial.findMany({ orderBy: { name: "asc" } }),
      prisma.catalogInclusion.findMany({ orderBy: { displayOrder: "asc" } }),
      prisma.serviceCategory.findMany({ orderBy: { displayOrder: "asc" } }),
    ]);
    return Response.json({
      subcategories: items.map((item) => ({
        id: item.id,
        name: item.name,
        code: item.code,
        slug: item.slug,
        status: item.status,
        categoryId: item.categoryId,
        categoryName: item.category.name,
        listingCount: item.listings.length,
        usesDynamicListingForm: item.usesDynamicListingForm,
      })),
      materials,
      inclusions,
      categories: categories.map((item) => ({ id: item.id, name: item.name, status: item.status })),
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireRole(["superadmin"]);
    const parsed = createSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Enter subcategory name, code, parent category, and display order." }, { status: 400 });
    const category = await prisma.serviceCategory.findUnique({ where: { id: parsed.data.categoryId } });
    if (!category) return Response.json({ error: "Select a valid parent category." }, { status: 400 });
    const code = parsed.data.code.trim().toUpperCase();
    const slug = await uniqueSubcategorySlug(slugify(parsed.data.slug || parsed.data.name));
    const duplicate = await prisma.subcategory.findFirst({
      where: { OR: [{ code }, { slug }, { name: { equals: parsed.data.name.trim(), mode: "insensitive" }, categoryId: category.id }] },
    });
    if (duplicate) return Response.json({ error: "A subcategory with this name, code, or slug already exists." }, { status: 409 });
    const created = await prisma.subcategory.create({
      data: {
        categoryId: category.id,
        name: parsed.data.name.trim(),
        code,
        slug,
        displayOrder: parsed.data.displayOrder,
        description: (parsed.data.description || "").slice(0, 300),
        icon: parsed.data.icon || "category",
        coverImagePath: parsed.data.coverImagePath || null,
        status: parsed.data.status || "ACTIVE",
        usesDynamicListingForm: parsed.data.usesDynamicListingForm ?? true,
        configJson: parseConfig(parsed.data.config || emptyConfig()),
      },
    });
    return Response.json(await serializeSubcategory(created.id));
  } catch (error) {
    return jsonError(error);
  }
}
