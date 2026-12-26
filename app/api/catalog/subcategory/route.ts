import { prisma } from "@/lib/prisma";
import { jsonError, requireUser } from "@/lib/guards";
import { ensureCatalogMasters } from "@/lib/catalog-bootstrap";
import { parseConfig } from "@/lib/catalog-config";

export async function GET(request: Request) {
  try {
    await requireUser();
    await ensureCatalogMasters();
    const url = new URL(request.url);
    const slug = url.searchParams.get("slug") || "";
    const name = url.searchParams.get("name") || "";
    const id = url.searchParams.get("id") || "";
    const subcategory = await prisma.subcategory.findFirst({
      where: id ? { id } : slug ? { slug } : name ? { name } : undefined,
      include: { category: true },
    });
    if (!subcategory) return Response.json({ error: "Subcategory not found." }, { status: 404 });
    const parentLive = subcategory.category.status === "ACTIVE" && subcategory.category.isActive;
    const available = parentLive && subcategory.status === "ACTIVE";
    const [materials, inclusions] = await Promise.all([
      prisma.catalogMaterial.findMany({ where: { isActive: true } }),
      prisma.catalogInclusion.findMany({ where: { isActive: true }, orderBy: { displayOrder: "asc" } }),
    ]);
    return Response.json({
      id: subcategory.id,
      name: subcategory.name,
      slug: subcategory.slug,
      code: subcategory.code,
      description: subcategory.description,
      status: subcategory.status,
      usesDynamicListingForm: subcategory.usesDynamicListingForm,
      availableForListings: available,
      category: {
        id: subcategory.category.id,
        name: subcategory.category.name,
        slug: subcategory.category.slug,
        status: subcategory.category.status,
      },
      config: parseConfig(subcategory.configJson),
      materials,
      inclusions,
    });
  } catch (error) {
    return jsonError(error);
  }
}
