import { z } from "zod";
import { db, type InputJsonValue } from "@/lib/db";
import { jsonError, requireRole } from "@/lib/guards";
import { ensureMasterData, getMasterDropdowns } from "@/lib/master-data";
import { ensureCatalogMasters } from "@/lib/catalog-bootstrap";

const createSchema = z.object({
  groupKey: z.string().min(1),
  groupLabel: z.string().optional(),
  moduleName: z.string().optional(),
  label: z.string().min(1),
  value: z.string().optional(),
  parentValue: z.string().optional(),
  displayOrder: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
  metaJson: z.record(z.string(), z.unknown()).optional(),
});

const patchSchema = z.object({
  id: z.string().min(1),
  groupKey: z.string().min(1).optional(),
  groupLabel: z.string().optional(),
  moduleName: z.string().optional(),
  label: z.string().min(1).optional(),
  value: z.string().min(1).optional(),
  parentValue: z.string().optional(),
  displayOrder: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
  metaJson: z.record(z.string(), z.unknown()).optional(),
});

function normalizeKey(value: string) {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}

export async function GET(request: Request) {
  try {
    await requireRole(["superadmin"]);
    await Promise.all([ensureMasterData(), ensureCatalogMasters()]);
    const url = new URL(request.url);
    const groupKey = url.searchParams.get("groupKey") || "";
    const [{ items, byGroup, citiesByState }, materials, inclusions, genres, categories, templates] = await Promise.all([
      getMasterDropdowns({
        groups: groupKey ? [groupKey] : undefined,
        includeInactive: true,
      }),
      db.catalogMaterial.findMany({ orderBy: { name: "asc" } }),
      db.catalogInclusion.findMany({ orderBy: { displayOrder: "asc" } }),
      db.genre.findMany({
        include: { category: true, listings: true, templates: true },
        orderBy: { name: "asc" },
      }),
      db.serviceCategory.findMany({
        include: { genres: true, listings: true },
        orderBy: { displayOrder: "asc" },
      }),
      db.listingTemplate.findMany({
        include: { genre: true, category: true },
        orderBy: { name: "asc" },
      }),
    ]);

    const groupsMap = new Map<string, { groupKey: string; groupLabel: string; moduleName: string; count: number; activeCount: number }>();
    for (const item of items) {
      const current = groupsMap.get(item.groupKey) || {
        groupKey: item.groupKey,
        groupLabel: item.groupLabel,
        moduleName: item.moduleName,
        count: 0,
        activeCount: 0,
      };
      current.count += 1;
      if (item.isActive) current.activeCount += 1;
      groupsMap.set(item.groupKey, current);
    }

    return Response.json({
      items,
      byGroup,
      citiesByState,
      groups: Array.from(groupsMap.values()).sort((a, b) => a.moduleName.localeCompare(b.moduleName) || a.groupLabel.localeCompare(b.groupLabel)),
      materials,
      inclusions,
      genres: genres.map((genre) => ({
        id: genre.id,
        name: genre.name,
        slug: genre.slug,
        icon: genre.icon,
        category: genre.category.name,
        categoryId: genre.categoryId,
        listings: genre.listings.length,
        webNav: genre.webNav,
        providerEnabled: genre.providerEnabled,
        isActive: genre.isActive,
        templateId: genre.templates[0]?.id || "",
      })),
      categories: categories.map((category) => ({
        id: category.id,
        name: category.name,
        icon: category.icon,
        isActive: category.isActive,
        listings: category.listings.length,
        genres: category.genres.map((genre) => ({
          id: genre.id,
          name: genre.name,
          isActive: genre.isActive,
        })),
      })),
      templates: templates.map((template) => ({
        id: template.id,
        name: template.name,
        genreId: template.genreId,
        genre: template.genre.name,
        category: template.category.name,
        fields: Array.isArray(template.fieldsSchemaJson) ? template.fieldsSchemaJson : [],
      })),
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireRole(["superadmin"]);
    await ensureMasterData();
    const parsed = createSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Enter a group key and option label." }, { status: 400 });

    const groupKey = normalizeKey(parsed.data.groupKey);
    const label = parsed.data.label.trim();
    const value = (parsed.data.value?.trim() || label).trim();
    if (!groupKey || !label || !value) {
      return Response.json({ error: "Group key, label, and value are required." }, { status: 400 });
    }

    const existing = await db.masterDropdown.findUnique({ where: { groupKey_value: { groupKey, value } } });
    if (existing) return Response.json({ error: "An option with this value already exists in this group." }, { status: 409 });

    const siblings = await db.masterDropdown.findMany({ where: { groupKey } });
    const siblingMeta = siblings[0];
    const created = await db.masterDropdown.create({
      data: {
        groupKey,
        groupLabel: parsed.data.groupLabel?.trim() || siblingMeta?.groupLabel || groupKey.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
        moduleName: parsed.data.moduleName?.trim() || siblingMeta?.moduleName || "General",
        label,
        value,
        parentValue: parsed.data.parentValue?.trim() || "",
        displayOrder: parsed.data.displayOrder ?? siblings.length + 1,
        metaJson: (parsed.data.metaJson || {}) as InputJsonValue,
        isActive: parsed.data.isActive !== false,
      },
    });
    return Response.json({ item: created });
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    await requireRole(["superadmin"]);
    const parsed = patchSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Invalid master data update." }, { status: 400 });
    const existing = await db.masterDropdown.findUnique({ where: { id: parsed.data.id } });
    if (!existing) return Response.json({ error: "Master data item not found." }, { status: 404 });

    const nextGroupKey = parsed.data.groupKey ? normalizeKey(parsed.data.groupKey) : existing.groupKey;
    const nextValue = parsed.data.value !== undefined ? parsed.data.value.trim() : existing.value;
    if (nextGroupKey !== existing.groupKey || nextValue !== existing.value) {
      const clash = await db.masterDropdown.findUnique({ where: { groupKey_value: { groupKey: nextGroupKey, value: nextValue } } });
      if (clash && clash.id !== existing.id) {
        return Response.json({ error: "Another option in this group already uses that value." }, { status: 409 });
      }
    }

    const updated = await db.masterDropdown.update({
      where: { id: existing.id },
      data: {
        groupKey: nextGroupKey,
        groupLabel: parsed.data.groupLabel !== undefined ? parsed.data.groupLabel.trim() : existing.groupLabel,
        moduleName: parsed.data.moduleName !== undefined ? parsed.data.moduleName.trim() : existing.moduleName,
        label: parsed.data.label !== undefined ? parsed.data.label.trim() : existing.label,
        value: nextValue,
        parentValue: parsed.data.parentValue !== undefined ? parsed.data.parentValue.trim() : existing.parentValue,
        displayOrder: parsed.data.displayOrder !== undefined ? parsed.data.displayOrder : existing.displayOrder,
        metaJson: (parsed.data.metaJson !== undefined ? parsed.data.metaJson : existing.metaJson) as InputJsonValue,
        isActive: parsed.data.isActive !== undefined ? parsed.data.isActive : existing.isActive,
      },
    });
    return Response.json({ item: updated });
  } catch (error) {
    return jsonError(error);
  }
}

export async function DELETE(request: Request) {
  try {
    await requireRole(["superadmin"]);
    const id = new URL(request.url).searchParams.get("id") || "";
    if (!id) return Response.json({ error: "Missing master data id." }, { status: 400 });
    await db.masterDropdown.delete({ where: { id } });
    return Response.json({ deleted: true });
  } catch (error) {
    return jsonError(error);
  }
}
