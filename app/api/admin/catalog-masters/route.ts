import { z } from "zod";
import { prisma } from "@/lib/prisma";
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
      prisma.catalogMaterial.findMany({ orderBy: { name: "asc" } }),
      prisma.catalogInclusion.findMany({ orderBy: { displayOrder: "asc" } }),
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
      const existing = await prisma.catalogMaterial.findUnique({ where: { code } });
      if (existing) return Response.json(existing);
      const created = await prisma.catalogMaterial.create({
        data: {
          name: parsed.data.name.trim(),
          code,
          description: parsed.data.description || "",
          imagePath: parsed.data.imagePath || null,
        },
      });
      return Response.json(created);
    }
    const existing = await prisma.catalogInclusion.findUnique({ where: { code } });
    if (existing) return Response.json(existing);
    const count = await prisma.catalogInclusion.count();
    const created = await prisma.catalogInclusion.create({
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
