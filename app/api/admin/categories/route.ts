import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { jsonError, requireRole } from "@/lib/guards";
import { ensureCatalogMasters } from "@/lib/catalog-bootstrap";
import { CATALOG_STATUSES, slugify } from "@/lib/catalog-config";
import { serializeCategory, statusFlags, uniqueCategorySlug } from "@/lib/catalog-admin";

const createSchema = z.object({
  name: z.string().min(2),
  code: z.string().min(2),
  slug: z.string().optional(),
  displayOrder: z.number().int().min(0),
  description: z.string().max(300).optional(),
  icon: z.string().optional(),
  imagePath: z.string().optional(),
  isFeatured: z.boolean().optional(),
  status: z.enum(CATALOG_STATUSES).optional(),
});

export async function GET(request: Request) {
  try {
    await requireRole(["superadmin"]);
    await ensureCatalogMasters();
    const url = new URL(request.url);
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const status = url.searchParams.get("status") || "";
    const categoryId = url.searchParams.get("categoryId") || "";
    const page = Math.max(1, Number(url.searchParams.get("page") || 1));
    const pageSize = Math.min(50, Math.max(1, Number(url.searchParams.get("pageSize") || 10)));

    const categories = await prisma.serviceCategory.findMany({
      include: {
        listings: { select: { id: true } },
        subcategories: {
          where: { status: { not: "ARCHIVED" } },
          include: { listings: { select: { id: true } } },
          orderBy: { displayOrder: "asc" },
        },
      },
      orderBy: { displayOrder: "asc" },
    });

    const mapped = categories
      .filter((category) => category.status !== "ARCHIVED" || status === "ARCHIVED")
      .filter((category) => {
        if (q && !`${category.name} ${category.code} ${category.slug}`.toLowerCase().includes(q)) return false;
        if (status && category.status !== status) return false;
        if (categoryId && category.id !== categoryId) return false;
        return true;
      })
      .map((category, index) => ({
        id: category.id,
        serial: index + 1,
        name: category.name,
        slug: category.slug,
        code: category.code,
        icon: category.icon,
        imagePath: category.imagePath,
        description: category.description,
        displayOrder: category.displayOrder,
        isFeatured: category.isFeatured,
        status: category.status,
        listingCount: category.listings.length,
        subcategoryCount: category.subcategories.length,
        subcategories: category.subcategories.map((item, subIndex) => ({
          id: item.id,
          serial: subIndex + 1,
          name: item.name,
          slug: item.slug,
          code: item.code,
          status: item.status,
          listingCount: item.listings.length,
        })),
      }));

    const listingCount = categories.reduce((sum, item) => sum + item.listings.length, 0);
    const subcategoryCount = categories.reduce((sum, item) => sum + item.subcategories.length, 0);
    const start = (page - 1) * pageSize;
    return Response.json({
      stats: {
        totalCategories: categories.filter((item) => item.status !== "ARCHIVED").length,
        totalSubcategories: subcategoryCount,
        totalListings: listingCount,
        activeCategories: categories.filter((item) => item.status === "ACTIVE").length,
        inactiveCategories: categories.filter((item) => item.status === "INACTIVE").length,
      },
      categories: mapped.slice(start, start + pageSize).map((item, index) => ({ ...item, serial: start + index + 1 })),
      total: mapped.length,
      page,
      pageSize,
      allCategories: categories.map((item) => ({ id: item.id, name: item.name, status: item.status })),
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireRole(["superadmin"]);
    const parsed = createSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Enter category name, unique code, and display order." }, { status: 400 });
    const name = parsed.data.name.trim();
    const code = parsed.data.code.trim().toUpperCase();
    const slug = await uniqueCategorySlug(slugify(parsed.data.slug || name));
    const duplicate = await prisma.serviceCategory.findFirst({
      where: { OR: [{ code }, { slug }, { name: { equals: name, mode: "insensitive" } }] },
    });
    if (duplicate) return Response.json({ error: "A category with this name, code, or slug already exists." }, { status: 409 });
    const status = parsed.data.status || "ACTIVE";
    const category = await prisma.serviceCategory.create({
      data: {
        name,
        code,
        slug,
        displayOrder: parsed.data.displayOrder,
        description: (parsed.data.description || "").slice(0, 300),
        icon: parsed.data.icon || "category",
        imagePath: parsed.data.imagePath || null,
        isFeatured: Boolean(parsed.data.isFeatured),
        ...statusFlags(status),
      },
    });
    return Response.json(await serializeCategory(category.id));
  } catch (error) {
    return jsonError(error);
  }
}
