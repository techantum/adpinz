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
