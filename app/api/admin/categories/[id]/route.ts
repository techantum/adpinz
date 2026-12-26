import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { jsonError, requireRole } from "@/lib/guards";
import { CATALOG_STATUSES, slugify } from "@/lib/catalog-config";
import { categoryUsage, serializeCategory, statusFlags, uniqueCategorySlug } from "@/lib/catalog-admin";

const updateSchema = z.object({
  name: z.string().min(2).optional(),
  code: z.string().min(2).optional(),
  slug: z.string().optional(),
  displayOrder: z.number().int().min(0).optional(),
  description: z.string().max(300).optional(),
  icon: z.string().optional(),
  imagePath: z.string().nullable().optional(),
  isFeatured: z.boolean().optional(),
  status: z.enum(CATALOG_STATUSES).optional(),
});

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(["superadmin"]);
    const { id } = await context.params;
    const category = await serializeCategory(id);
    if (!category) return Response.json({ error: "Category not found." }, { status: 404 });
    return Response.json(category);
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(["superadmin"]);
    const { id } = await context.params;
    const existing = await prisma.serviceCategory.findUnique({ where: { id } });
    if (!existing) return Response.json({ error: "Category not found." }, { status: 404 });
    const parsed = updateSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Check the category fields and try again." }, { status: 400 });
    const code = parsed.data.code?.trim().toUpperCase();
    if (code) {
      const clash = await prisma.serviceCategory.findFirst({ where: { code, id: { not: id } } });
      if (clash) return Response.json({ error: "Category code must be unique." }, { status: 409 });
    }
    if (parsed.data.name) {
      const clash = await prisma.serviceCategory.findFirst({
        where: { name: { equals: parsed.data.name.trim(), mode: "insensitive" }, id: { not: id } },
      });
      if (clash) return Response.json({ error: "Category name must be unique." }, { status: 409 });
    }
    const slug = parsed.data.slug ? await uniqueCategorySlug(slugify(parsed.data.slug), id) : undefined;
    await prisma.serviceCategory.update({
      where: { id },
      data: {
        name: parsed.data.name?.trim(),
        code,
        slug,
        displayOrder: parsed.data.displayOrder,
        description: parsed.data.description,
        icon: parsed.data.icon,
        imagePath: parsed.data.imagePath,
        isFeatured: parsed.data.isFeatured,
        ...(parsed.data.status ? statusFlags(parsed.data.status) : {}),
      },
    });
    return Response.json(await serializeCategory(id));
  } catch (error) {
    return jsonError(error);
  }
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(["superadmin"]);
    const { id } = await context.params;
    const existing = await prisma.serviceCategory.findUnique({ where: { id } });
    if (!existing) return Response.json({ error: "Category not found." }, { status: 404 });
    const usage = await categoryUsage(id);
    if (usage.subcategories || usage.listings || usage.bookings) {
      await prisma.serviceCategory.update({ where: { id }, data: statusFlags("ARCHIVED") });
      return Response.json({ archived: true, usage, message: "Category is in use and was archived." });
    }
    await prisma.serviceCategory.delete({ where: { id } });
    return Response.json({ deleted: true });
  } catch (error) {
    return jsonError(error);
  }
}
