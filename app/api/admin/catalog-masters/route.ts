import { z } from "zod";
import { db } from "@/lib/db";
import { jsonError, requireRole } from "@/lib/guards";
import { ensureCatalogMasters } from "@/lib/catalog-bootstrap";
import { slugify } from "@/lib/catalog-config";

const schema = z.object({
  kind: z.enum(["material", "inclusion"]),
  name: z.string().min(2),
  code: z.string().optional(),
  description: z.string().optional(),
  imagePath: z.string().optional(),
});

const patchSchema = z.object({
  kind: z.enum(["material", "inclusion"]),
  id: z.string().min(1),
  name: z.string().min(2).optional(),
  code: z.string().min(1).optional(),
  description: z.string().optional(),
  imagePath: z.string().nullable().optional(),
  displayOrder: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export async function GET() {
  try {
    await requireRole(["superadmin"]);
    await ensureCatalogMasters();
    const [materials, inclusions] = await Promise.all([
      db.catalogMaterial.findMany({ orderBy: { name: "asc" } }),
      db.catalogInclusion.findMany({ orderBy: { displayOrder: "asc" } }),
    ]);
    return Response.json({ materials, inclusions });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireRole(["superadmin"]);
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Enter a master name." }, { status: 400 });
    const code = (parsed.data.code || slugify(parsed.data.name)).toUpperCase();
    if (parsed.data.kind === "material") {
      const existing = await db.catalogMaterial.findUnique({ where: { code } });
      if (existing) return Response.json(existing);
      const created = await db.catalogMaterial.create({
        data: {
          name: parsed.data.name.trim(),
          code,
          description: parsed.data.description || "",
          imagePath: parsed.data.imagePath || null,
        },
      });
      return Response.json(created);
    }
    const existing = await db.catalogInclusion.findUnique({ where: { code } });
    if (existing) return Response.json(existing);
    const count = await db.catalogInclusion.count();
    const created = await db.catalogInclusion.create({
      data: {
        name: parsed.data.name.trim(),
        code,
        description: parsed.data.description || "",
        displayOrder: count + 1,
      },
    });
    return Response.json(created);
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    await requireRole(["superadmin"]);
    const parsed = patchSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Invalid update payload." }, { status: 400 });
    if (parsed.data.kind === "material") {
      const updated = await db.catalogMaterial.update({
        where: { id: parsed.data.id },
        data: {
          name: parsed.data.name?.trim(),
          code: parsed.data.code?.trim().toUpperCase(),
          description: parsed.data.description,
          imagePath: parsed.data.imagePath !== undefined ? parsed.data.imagePath : undefined,
          isActive: parsed.data.isActive,
        },
      });
      return Response.json(updated);
    }
    const updated = await db.catalogInclusion.update({
      where: { id: parsed.data.id },
      data: {
        name: parsed.data.name?.trim(),
        code: parsed.data.code?.trim().toUpperCase(),
        description: parsed.data.description,
        displayOrder: parsed.data.displayOrder,
        isActive: parsed.data.isActive,
      },
    });
    return Response.json(updated);
  } catch (error) {
    return jsonError(error);
  }
}

export async function DELETE(request: Request) {
  try {
    await requireRole(["superadmin"]);
    const url = new URL(request.url);
    const kind = url.searchParams.get("kind");
    const id = url.searchParams.get("id") || "";
    if (!id || (kind !== "material" && kind !== "inclusion")) {
      return Response.json({ error: "Specify kind and id." }, { status: 400 });
    }
    if (kind === "material") {
      await db.catalogMaterial.delete({ where: { id } });
    } else {
      await db.catalogInclusion.delete({ where: { id } });
    }
    return Response.json({ deleted: true });
  } catch (error) {
    return jsonError(error);
  }
}
