import { z } from "zod";
import { revalidatePath } from "next/cache";
import { db, type InputJsonValue } from "@/lib/db";
import { jsonError, requireRole } from "@/lib/guards";
import { DEFAULT_BRANDING_CONFIG, ensureCmsPages, getPublicCms, serializeBranding } from "@/lib/cms";
import { getMasterDropdowns } from "@/lib/master-data";
import { slugify } from "@/lib/catalog-config";

const CORE_SLUGS = new Set(["global", "home", "services", "service-detail", "contact", "cart", "campaigns", "auth"]);

const createPageSchema = z.object({
  title: z.string().min(2),
  slug: z.string().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  ogImagePath: z.string().optional(),
  sections: z.record(z.string(), z.unknown()).optional(),
  footerScripts: z.string().optional(),
  isPublished: z.boolean().optional(),
});

const patchSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("page"),
    id: z.string().min(1),
    title: z.string().min(1).optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    ogImagePath: z.string().nullable().optional(),
    sections: z.record(z.string(), z.unknown()).optional(),
    footerScripts: z.string().nullable().optional(),
    isPublished: z.boolean().optional(),
  }),
  z.object({
    kind: z.literal("branding"),
    logoLightPath: z.string().optional(),
    logoDarkPath: z.string().optional(),
    faviconPath: z.string().optional(),
    ogImagePath: z.string().optional(),
    primaryColor: z.string().optional(),
    secondaryColor: z.string().optional(),
    fontHeading: z.string().optional(),
    fontBody: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().optional(),
    address: z.string().optional(),
    socialLinks: z.record(z.string(), z.string()).optional(),
    config: z.record(z.string(), z.unknown()).optional(),
  }),
]);

export async function GET() {
  try {
    await requireRole(["superadmin"]);
    const [cms, masters] = await Promise.all([
      getPublicCms(),
      getMasterDropdowns({ groups: ["icon", "font_heading", "font_body", "seo_robots"] }),
    ]);
    return Response.json({
      branding: cms.branding,
      pages: Object.values(cms.pages),
      masters: masters.byGroup,
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireRole(["superadmin"]);
    await ensureCmsPages();
    const parsed = createPageSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Enter a valid page title." }, { status: 400 });
    const slug = slugify(parsed.data.slug || parsed.data.title);
    if (!slug) return Response.json({ error: "Enter a valid page slug." }, { status: 400 });
    const existing = await db.cmsPage.findUnique({ where: { slug } });
    if (existing) return Response.json({ error: "A CMS page with this slug already exists." }, { status: 409 });

    const created = await db.cmsPage.create({
      data: {
        slug,
        title: parsed.data.title.trim(),
        metaTitle: parsed.data.metaTitle?.trim() || `${parsed.data.title.trim()} · Adpinz`,
        metaDescription: parsed.data.metaDescription?.trim() || "",
        ogImagePath: parsed.data.ogImagePath || "",
        sectionsJson: (parsed.data.sections || {}) as InputJsonValue,
        footerScripts: parsed.data.footerScripts || "",
        isPublished: parsed.data.isPublished !== false,
      },
    });
    revalidatePath("/", "layout");
    return Response.json({ page: created });
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    await requireRole(["superadmin"]);
    await ensureCmsPages();
    const parsed = patchSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Invalid CMS update payload." }, { status: 400 });

    if (parsed.data.kind === "page") {
      const existing = await db.cmsPage.findUnique({ where: { id: parsed.data.id } });
      if (!existing) return Response.json({ error: "CMS page not found." }, { status: 404 });
      const updated = await db.cmsPage.update({
        where: { id: parsed.data.id },
        data: {
          title: parsed.data.title ?? existing.title,
          metaTitle: parsed.data.metaTitle ?? existing.metaTitle,
          metaDescription: parsed.data.metaDescription ?? existing.metaDescription,
          ogImagePath: parsed.data.ogImagePath !== undefined ? parsed.data.ogImagePath : existing.ogImagePath,
          sectionsJson: (parsed.data.sections ?? existing.sectionsJson) as InputJsonValue,
          footerScripts: parsed.data.footerScripts !== undefined ? parsed.data.footerScripts : existing.footerScripts,
          isPublished: parsed.data.isPublished ?? existing.isPublished,
        },
      });
      revalidatePath("/", "layout");
      return Response.json({ page: updated });
    }

    const current = await db.siteBranding.findUnique({ where: { id: "default" } });
    const currentConfig =
      current?.configJson && typeof current.configJson === "object" && !Array.isArray(current.configJson)
        ? (current.configJson as Record<string, unknown>)
        : DEFAULT_BRANDING_CONFIG;
    const currentSocials =
      current?.socialLinksJson && typeof current.socialLinksJson === "object" && !Array.isArray(current.socialLinksJson)
        ? (current.socialLinksJson as Record<string, string>)
        : {};

    const nextConfig: Record<string, unknown> = {
      ...currentConfig,
      ...(parsed.data.config || {}),
      ...(parsed.data.ogImagePath !== undefined ? { ogImagePath: parsed.data.ogImagePath } : {}),
    };

    const updated = await db.siteBranding.update({
      where: { id: "default" },
      data: {
        logoLightPath: parsed.data.logoLightPath ?? current?.logoLightPath ?? "",
        logoDarkPath: parsed.data.logoDarkPath ?? current?.logoDarkPath ?? "",
        faviconPath: parsed.data.faviconPath ?? current?.faviconPath ?? "",
        primaryColor: parsed.data.primaryColor ?? current?.primaryColor ?? "#FFC400",
        secondaryColor: parsed.data.secondaryColor ?? current?.secondaryColor ?? "#111317",
        fontHeading: parsed.data.fontHeading ?? current?.fontHeading ?? "Plus Jakarta Sans",
        fontBody: parsed.data.fontBody ?? current?.fontBody ?? "Inter",
        phone: parsed.data.phone ?? current?.phone ?? "",
        email: parsed.data.email ?? current?.email ?? "",
        address: parsed.data.address ?? current?.address ?? "",
        socialLinksJson: (parsed.data.socialLinks ? { ...currentSocials, ...parsed.data.socialLinks } : currentSocials) as InputJsonValue,
        configJson: nextConfig as InputJsonValue,
      },
    });
    revalidatePath("/", "layout");
    return Response.json({ branding: serializeBranding(updated) });
  } catch (error) {
    return jsonError(error);
  }
}

export async function DELETE(request: Request) {
  try {
    await requireRole(["superadmin"]);
    const id = new URL(request.url).searchParams.get("id") || "";
    if (!id) return Response.json({ error: "Missing page id." }, { status: 400 });
    const page = await db.cmsPage.findUnique({ where: { id } });
    if (!page) return Response.json({ error: "CMS page not found." }, { status: 404 });
    if (CORE_SLUGS.has(page.slug)) {
      return Response.json({ error: "Core website pages cannot be deleted." }, { status: 400 });
    }
    await db.cmsPage.delete({ where: { id } });
    revalidatePath("/", "layout");
    return Response.json({ deleted: true });
  } catch (error) {
    return jsonError(error);
  }
}
