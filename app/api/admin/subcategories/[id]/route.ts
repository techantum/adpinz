import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { jsonError, requireRole } from "@/lib/guards";
import { CATALOG_STATUSES, parseConfig, slugify } from "@/lib/catalog-config";
import { serializeSubcategory, subcategoryUsage, uniqueSubcategorySlug } from "@/lib/catalog-admin";

const updateSchema = z.object({
  categoryId: z.string().optional(),
  name: z.string().min(2).optional(),
  code: z.string().min(2).optional(),
  slug: z.string().optional(),
  displayOrder: z.number().int().min(0).optional(),
  description: z.string().max(300).optional(),
  icon: z.string().optional(),
  coverImagePath: z.string().nullable().optional(),
  status: z.enum(CATALOG_STATUSES).optional(),
  usesDynamicListingForm: z.boolean().optional(),
  config: z.unknown().optional(),
});

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(["superadmin"]);
    const { id } = await context.params;
    const subcategory = await serializeSubcategory(id);
    if (!subcategory) return Response.json({ error: "Subcategory not found." }, { status: 404 });
    return Response.json(subcategory);
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(["superadmin"]);
    const { id } = await context.params;
    const existing = await prisma.subcategory.findUnique({ where: { id } });
    if (!existing) return Response.json({ error: "Subcategory not found." }, { status: 404 });
    const parsed = updateSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Check the subcategory fields and try again." }, { status: 400 });
    const code = parsed.data.code?.trim().toUpperCase();
    if (code) {
      const clash = await prisma.subcategory.findFirst({ where: { code, id: { not: id } } });
      if (clash) return Response.json({ error: "Subcategory code must be unique." }, { status: 409 });
    }
    const slug = parsed.data.slug ? await uniqueSubcategorySlug(slugify(parsed.data.slug), id) : undefined;
    await prisma.subcategory.update({
      where: { id },
      data: {
        categoryId: parsed.data.categoryId,
        name: parsed.data.name?.trim(),
        code,
        slug,
        displayOrder: parsed.data.displayOrder,
        description: parsed.data.description,
        icon: parsed.data.icon,
        coverImagePath: parsed.data.coverImagePath,
        status: parsed.data.status,
        usesDynamicListingForm: parsed.data.usesDynamicListingForm,
        configJson: parsed.data.config ? parseConfig(parsed.data.config) : undefined,
      },
    });
    return Response.json(await serializeSubcategory(id));
  } catch (error) {
    return jsonError(error);
  }
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(["superadmin"]);
    const { id } = await context.params;
    const existing = await prisma.subcategory.findUnique({ where: { id } });
    if (!existing) return Response.json({ error: "Subcategory not found." }, { status: 404 });
    const usage = await subcategoryUsage(id);
    if (usage.listings || usage.bookings) {
      await prisma.subcategory.update({ where: { id }, data: { status: "ARCHIVED" } });
      return Response.json({ archived: true, usage, message: "Subcategory is in use and was archived." });
    }
    await prisma.subcategory.delete({ where: { id } });
    return Response.json({ deleted: true });
  } catch (error) {
    return jsonError(error);
  }
}
