import { z } from "zod";
import { db, Decimal } from "@/lib/db";
import { jsonError, requireRole } from "@/lib/guards";
import { isReservedPartnerSlug, normalizeProviderSlug, uniqueProviderSlug } from "@/lib/provider-slug";
import { logAudit } from "@/lib/audit";
import { nextPartnerCode } from "@/lib/codes";

const schema = z.object({
  action: z.string().min(1),
  id: z.string().optional(),
  status: z.string().optional(),
  canView: z.boolean().optional(),
  canCreate: z.boolean().optional(),
  canEdit: z.boolean().optional(),
  canDelete: z.boolean().optional(),
  isActive: z.boolean().optional(),
  webNav: z.boolean().optional(),
  providerEnabled: z.boolean().optional(),
  filterSchemaJson: z.unknown().optional(),
  fieldsSchemaJson: z.unknown().optional(),
  title: z.string().optional(),
  name: z.string().optional(),
  description: z.string().optional(),
  slug: z.string().optional(),
  companyName: z.string().optional(),
  contactName: z.string().optional(),
  gstNumber: z.string().optional(),
  city: z.string().optional(),
  primaryCategory: z.string().optional(),
  commissionRate: z.number().optional(),
  categoryId: z.string().optional(),
  icon: z.string().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  sectionsJson: z.unknown().optional(),
  footerScripts: z.string().nullable().optional(),
  isPublished: z.boolean().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  address: z.string().optional(),
  primaryColor: z.string().optional(),
  secondaryColor: z.string().optional(),
  fontHeading: z.string().optional(),
  fontBody: z.string().optional(),
  logoLightPath: z.string().optional(),
  logoDarkPath: z.string().optional(),
  faviconPath: z.string().optional(),
  socialLinksJson: z.unknown().optional(),
  gstRate: z.number().optional(),
  defaultCommission: z.number().optional(),
  permissions: z
    .array(
      z.object({
        id: z.string(),
        canView: z.boolean().optional(),
        canCreate: z.boolean().optional(),
        canEdit: z.boolean().optional(),
        canDelete: z.boolean().optional(),
      })
    )
    .optional(),
});

export async function POST(request: Request) {
  try {
    const admin = await requireRole(["superadmin"]);
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Invalid admin action." }, { status: 400 });
    const body = parsed.data;

    if (body.action === "create-partner") {
      const companyName = body.companyName?.trim() || "";
      const email = body.email?.trim().toLowerCase() || "";
      if (companyName.length < 2 || !email.includes("@")) {
        return Response.json({ error: "Enter the Partner name and login email." }, { status: 400 });
      }
      const slug = await uniqueProviderSlug(body.slug || companyName);
      if (isReservedPartnerSlug(slug)) {
        return Response.json({ error: "That slug is reserved and cannot be used as a Partner subdomain." }, { status: 400 });
      }
      const providerRole = await db.role.findUnique({ where: { slug: "provider" } });
      const user = await db.user.upsert({
        where: { email },
        update: { name: body.contactName || companyName, companyName, city: body.city || undefined, onboardingStatus: "COMPLETE" },
        create: {
          email,
          name: body.contactName || companyName,
          companyName,
          city: body.city,
          emailVerified: new Date(),
          onboardingStatus: "COMPLETE",
          status: "ACTIVE",
          activeRoleId: providerRole?.id,
        },
      });
      if (providerRole) {
        await db.userRole.upsert({
          where: { userId_roleId: { userId: user.id, roleId: providerRole.id } },
          update: {},
          create: { userId: user.id, roleId: providerRole.id },
        });
      }
      const existing = await db.serviceProvider.findUnique({ where: { userId: user.id } });
      if (existing) return Response.json({ error: "This email already owns a Partner account." }, { status: 409 });
      const settings = await db.platformSetting.findUnique({ where: { id: "default" } });
      const provider = await db.serviceProvider.create({
        data: {
          userId: user.id,
          companyName,
          slug,
          partnerCode: await nextPartnerCode(),
          contactName: body.contactName || companyName,
          primaryCategory: body.primaryCategory || "",
          servicesJson: (body.primaryCategory || "").split(",").map((item) => item.trim()).filter(Boolean),
          gstNumber: body.gstNumber || "",
          address: body.address || "",
          city: body.city || "",
          state: body.city === "Hyderabad" ? "Telangana" : "",
          commissionRate: new Decimal(body.commissionRate ?? Number(settings?.defaultCommission || 12)),
          kycStatus: "APPROVED",
          onboardingStatus: "APPROVED",
          isVerified: true,
        },
      });
      await db.providerMembership.create({
        data: { providerId: provider.id, userId: user.id, roleTitle: "Owner / Admin" },
      });
      await logAudit({
        actorId: admin.id,
        partnerId: provider.id,
        action: "PARTNER_CREATED",
        entityType: "ServiceProvider",
        entityId: provider.id,
        detail: `${provider.partnerCode} ${provider.slug}`,
      });
      return Response.json(provider);
    }

    if (body.action === "kyc") {
      const current = await db.serviceProvider.findUnique({ where: { id: String(body.id) } });
      if (!current) return Response.json({ error: "Partner not found." }, { status: 404 });
      if (body.status === "APPROVED" && current.onboardingStatus !== "APPROVED") {
        return Response.json(
          { error: "Review the Partner application and verify documents before approval." },
          { status: 400 }
        );
      }
      const provider = await db.serviceProvider.update({
        where: { id: String(body.id) },
        data: {
          kycStatus: body.status as "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED",
          isVerified: body.status === "APPROVED",
          onboardingStatus:
            body.status === "APPROVED"
              ? "APPROVED"
              : body.status === "REJECTED"
                ? "REJECTED"
                : body.status === "SUSPENDED"
                  ? "SUSPENDED"
                  : current.onboardingStatus,
          accountStatus:
            body.status === "APPROVED" ? "ACTIVE" : body.status === "SUSPENDED" ? "SUSPENDED" : current.accountStatus,
          loginEnabled: body.status === "SUSPENDED" ? false : body.status === "APPROVED" ? true : current.loginEnabled,
        },
      });
      await logAudit({
        partnerId: provider.id,
        action: body.status === "SUSPENDED" ? "PARTNER_SUSPENDED" : "PARTNER_UPDATED",
        entityType: "ServiceProvider",
        entityId: provider.id,
        detail: String(body.status || ""),
      });
      return Response.json(provider);
    }

    if (body.action === "provider-slug") {
      if (!body.id || !body.slug) return Response.json({ error: "Enter a workspace slug." }, { status: 400 });
      const current = await db.serviceProvider.findUnique({ where: { id: String(body.id) } });
      if (!current) return Response.json({ error: "Provider not found." }, { status: 404 });
      const requested = normalizeProviderSlug(body.slug);
      if (isReservedPartnerSlug(requested)) {
        return Response.json({ error: "That slug is reserved and cannot be used as a Partner subdomain." }, { status: 400 });
      }
      const nextSlug = requested === current.slug ? current.slug : await uniqueProviderSlug(requested, current.id);
      if (nextSlug !== requested) {
        return Response.json({ error: "That workspace slug is already in use." }, { status: 409 });
      }
      const provider = await db.serviceProvider.update({
        where: { id: current.id },
        data: { previousSlug: current.slug, slug: nextSlug },
      });
      await logAudit({
        partnerId: provider.id,
        action: "PARTNER_SLUG_UPDATED",
        entityType: "ServiceProvider",
        entityId: provider.id,
        detail: `${current.slug} → ${provider.slug}`,
      });
      return Response.json(provider);
    }

    if (body.action === "inventory") {
      const nextStatus = body.status as "PENDING" | "APPROVED" | "REJECTED";
      if (!["PENDING", "APPROVED", "REJECTED"].includes(nextStatus)) {
        return Response.json({ error: "Invalid approval status." }, { status: 400 });
      }
      const listing = await db.mediaListing.update({
        where: { id: String(body.id) },
        data: {
          approvalStatus: nextStatus,
          ...(nextStatus === "APPROVED" ? { status: "ACTIVE" } : {}),
        },
      });
      await logAudit({
        partnerId: listing.providerId,
        action: `LISTING_${nextStatus}`,
        entityType: "MediaListing",
        entityId: listing.id,
        detail: `${listing.title} marked ${nextStatus}`,
      });
      return Response.json(listing);
    }

    if (body.action === "permission") {
      const permission = await db.featurePermission.update({
        where: { id: String(body.id) },
        data: {
          canView: Boolean(body.canView),
          canCreate: Boolean(body.canCreate),
          canEdit: Boolean(body.canEdit),
          canDelete: Boolean(body.canDelete),
        },
      });
      return Response.json(permission);
    }

    if (body.action === "genre") {
      const genre = await db.genre.update({
        where: { id: String(body.id) },
        data: {
          name: body.name ?? undefined,
          categoryId: body.categoryId ?? undefined,
          icon: body.icon ?? undefined,
          isActive: body.isActive ?? undefined,
          webNav: body.webNav ?? undefined,
          providerEnabled: body.providerEnabled ?? undefined,
          filterSchemaJson: body.filterSchemaJson ?? undefined,
        },
      });
      return Response.json(genre);
    }

    if (body.action === "cms") {
      const page = await db.cmsPage.update({
        where: { id: String(body.id) },
        data: {
          title: body.title,
          metaTitle: body.metaTitle,
          metaDescription: body.metaDescription,
          sectionsJson: body.sectionsJson as object,
          footerScripts: body.footerScripts,
          isPublished: body.isPublished,
        },
      });
      return Response.json(page);
    }

    if (body.action === "branding") {
      const branding = await db.siteBranding.update({
        where: { id: "default" },
        data: {
          phone: body.phone,
          email: body.email,
          address: body.address,
          primaryColor: body.primaryColor,
          secondaryColor: body.secondaryColor,
          fontHeading: body.fontHeading,
          fontBody: body.fontBody,
          logoLightPath: body.logoLightPath,
          logoDarkPath: body.logoDarkPath,
          faviconPath: body.faviconPath,
          socialLinksJson: body.socialLinksJson as object | undefined,
        },
      });
      return Response.json(branding);
    }

    if (body.action === "settings") {
      const settings = await db.platformSetting.update({
        where: { id: "default" },
        data: {
          gstRate: Number(body.gstRate),
          defaultCommission: Number(body.defaultCommission),
        },
      });
      return Response.json(settings);
    }

    if (body.action === "genre-create") {
      const categoryId =
        body.categoryId ||
        (await db.serviceCategory.findFirst({ where: { isActive: true }, orderBy: { displayOrder: "asc" } }))?.id;
      if (!categoryId || !body.name) return Response.json({ error: "Genre name is required." }, { status: 400 });
      const slug = (body.slug || body.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const genre = await db.genre.create({
        data: {
          name: body.name,
          slug,
          categoryId,
          icon: body.icon || "category",
          filterSchemaJson: { city: true, budget: true, availability: true },
        },
      });
      await db.listingTemplate.create({
        data: {
          genreId: genre.id,
          categoryId,
          name: `${genre.name} Listing Template`,
          fieldsSchemaJson: [
            { key: "dimensions", label: "Dimensions", type: "text", required: true },
            { key: "pricePerMonth", label: "Monthly Rate", type: "number", required: true },
          ],
        },
      });
      return Response.json(genre);
    }

    if (body.action === "template") {
      const template = await db.listingTemplate.update({
        where: { id: String(body.id) },
        data: { fieldsSchemaJson: (body.fieldsSchemaJson as object) ?? undefined, name: body.name },
      });
      return Response.json(template);
    }

    if (body.action === "permissions") {
      const updates = body.permissions || [];
      await Promise.all(
        updates.map((permission) =>
          db.featurePermission.update({
            where: { id: permission.id },
            data: {
              canView: permission.canView,
              canCreate: permission.canCreate,
              canEdit: permission.canEdit,
              canDelete: permission.canDelete,
            },
          })
        )
      );
      return Response.json({ ok: true });
    }

    if (body.action === "role-create") {
      if (!body.name) return Response.json({ error: "Role name is required." }, { status: 400 });
      const slug = (body.slug || body.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const modules = [
        "marketplace",
        "cart_checkout",
        "adv_dashboard",
        "inventory_mgmt",
        "calendar_avail",
        "enquiries_quotes",
        "bookings_proof",
        "partners_team",
        "kyc_moderation",
        "inventory_mod",
        "escrow_payouts",
        "rbac_settings",
      ];
      const role = await db.role.create({
        data: {
          name: body.name,
          slug: `${slug}-${Date.now().toString(36)}`,
          description: body.description || "",
          isSystem: false,
          permissions: {
            create: modules.map((moduleKey) => ({
              moduleKey,
              canView: true,
              canCreate: false,
              canEdit: false,
              canDelete: false,
            })),
          },
        },
      });
      return Response.json(role);
    }

    if (body.action === "payout") {
      const payment = await db.payment.update({
        where: { id: String(body.id) },
        data: { status: "PAID", paidAt: new Date() },
      });
      await db.booking.update({
        where: { id: payment.bookingId },
        data: { status: "CONFIRMED" },
      });
      return Response.json(payment);
    }

    return Response.json({ error: "Unknown action" }, { status: 400 });
  } catch (error) {
    return jsonError(error);
  }
}
