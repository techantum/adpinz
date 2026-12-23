import { prisma } from "@/lib/prisma";
import { jsonError, requireRole } from "@/lib/guards";
import { decimal } from "@/lib/format";
import { ga4Overview } from "@/lib/ga4";
import { integrationStatus } from "@/lib/integrations";

function imagesOf(value: unknown) {
  return Array.isArray(value) ? value.map(String) : [];
}

export async function GET() {
  try {
    const user = await requireRole(["superadmin"]);

    const [providers, listings, bookings, genres, categories, templates, roles, pages, branding, settings] =
      await Promise.all([
        prisma.serviceProvider.findMany({
          include: { user: true, listings: true, bookings: true, agentLinks: true },
          orderBy: { companyName: "asc" },
        }),
        prisma.mediaListing.findMany({
          include: { provider: true, genre: true, category: true },
          orderBy: { createdAt: "desc" },
        }),
        prisma.booking.findMany({
          include: { listing: { include: { category: true } }, provider: true, advertiser: true, payments: true, proofs: true, agent: true },
          orderBy: { createdAt: "desc" },
        }),
        prisma.genre.findMany({
          include: { category: true, listings: true, templates: true },
          orderBy: { name: "asc" },
        }),
        prisma.serviceCategory.findMany({
          include: { genres: true, listings: true },
          orderBy: { displayOrder: "asc" },
        }),
        prisma.listingTemplate.findMany({
          include: { genre: true, category: true },
          orderBy: { name: "asc" },
        }),
        prisma.role.findMany({
          include: { permissions: true, users: true },
          orderBy: { name: "asc" },
        }),
        prisma.cmsPage.findMany({ orderBy: { title: "asc" } }),
        prisma.siteBranding.findUnique({ where: { id: "default" } }),
        prisma.platformSetting.findUnique({ where: { id: "default" } }),
      ]);

    const paid = bookings.flatMap((booking) => booking.payments.filter((payment) => payment.status === "PAID"));
    const unpaid = bookings.filter((booking) => !booking.payments.some((payment) => payment.status === "PAID"));
    const gmv = paid.reduce((sum, payment) => sum + decimal(payment.amount), 0);
    const commissionRate = decimal(settings?.defaultCommission || 12);
    const commission = Math.round(gmv * (commissionRate / 100));
    const pendingKyc = providers.filter((provider) => provider.kycStatus === "PENDING").length;
    const pendingListings = listings.filter((listing) => listing.approvalStatus === "PENDING").length;
    const cities = new Set(listings.map((listing) => listing.city).filter(Boolean));
    const categoryTotals = new Map<string, number>();
    for (const booking of bookings) {
      const paidBooking = booking.payments.some((payment) => payment.status === "PAID");
      if (!paidBooking) continue;
      const key = booking.listing.category.name;
      categoryTotals.set(key, (categoryTotals.get(key) || 0) + decimal(booking.totalAmount));
    }
    const categoryGmvTotal = Array.from(categoryTotals.values()).reduce((sum, value) => sum + value, 0) || 1;
    const cityMap = new Map<string, { units: number; agencies: Set<string>; gmv: number }>();
    for (const listing of listings) {
      const current = cityMap.get(listing.city) || { units: 0, agencies: new Set<string>(), gmv: 0 };
      current.units += 1;
      current.agencies.add(listing.providerId);
      cityMap.set(listing.city, current);
    }
    for (const booking of bookings) {
      const current = cityMap.get(booking.listing.city);
      if (!current) continue;
      if (booking.payments.some((payment) => payment.status === "PAID")) {
        current.gmv += decimal(booking.totalAmount);
      }
    }

    return Response.json({
      user: { id: user.id, name: user.name || "Super Admin", email: user.email },
      stats: {
        providers: providers.length,
        pendingKyc,
        verifiedProviders: providers.filter((provider) => provider.kycStatus === "APPROVED").length,
        suspendedProviders: providers.filter((provider) => provider.kycStatus === "SUSPENDED").length,
        listings: listings.length,
        pendingListings,
        liveListings: listings.filter((listing) => listing.approvalStatus === "APPROVED").length,
        rejectedListings: listings.filter((listing) => listing.approvalStatus === "REJECTED").length,
        bookings: bookings.length,
        gmv,
        commission,
        commissionRate,
        payoutsDue: unpaid.reduce((sum, booking) => sum + decimal(booking.totalAmount), 0),
        unpaidBookings: unpaid.length,
        cities: cities.size,
        roles: roles.length,
        genres: genres.length,
        categories: categories.length,
        templates: templates.length,
        pages: pages.length,
        agents: await prisma.agent.count(),
        activeAgents: await prisma.agent.count({ where: { status: "ACTIVE" } }),
        agentBookings: bookings.filter((booking) => booking.source === "AGENT").length,
        b2bBookings: bookings.filter((booking) => booking.channel !== "B2C").length,
        b2cBookings: bookings.filter((booking) => booking.channel === "B2C").length,
      },
      providers: providers.map((provider) => ({
        id: provider.id,
        companyName: provider.companyName,
        partnerCode: provider.partnerCode || "",
        slug: provider.slug,
        contactName: provider.contactName,
        phone: provider.user.phone || "",
        email: provider.user.email,
        gstNumber: provider.gstNumber,
        city: provider.city,
        primaryCategory: provider.primaryCategory,
        kycStatus: provider.kycStatus,
        listings: provider.listings.length,
        bookings: provider.bookings.length,
        agents: provider.agentLinks.filter((item) => item.status !== "REMOVED").length,
        activeAgents: provider.agentLinks.filter((item) => item.status === "ACTIVE").length,
      })),
      listings: listings.map((listing) => ({
        id: listing.id,
        title: listing.title,
        city: listing.city,
        area: listing.area,
        dimensions: listing.dimensions,
        illumination: listing.illumination,
        price: decimal(listing.pricePerMonth),
        approvalStatus: listing.approvalStatus,
        status: listing.status,
        provider: listing.provider.companyName,
        genre: listing.genre.name,
        category: listing.category.name,
        image: imagesOf(listing.imagesJson)[0] || "/images/service_led_dooh.jpg",
      })),
      bookings: bookings.map((booking) => {
        const payment = booking.payments[0];
        const paidOut = payment?.status === "PAID";
        return {
          id: booking.id,
          campaignName: booking.campaignName,
          listingTitle: booking.listing.title,
          advertiser: booking.advertiser.name,
          city: booking.listing.city,
          provider: booking.provider.companyName,
          source: booking.source,
          channel: booking.channel,
          agentName: booking.agent?.name || "",
          agentCode: booking.agent?.agentCode || "",
          totalAmount: decimal(booking.totalAmount),
          subtotal: decimal(booking.subtotal),
          commissionRate: decimal(booking.provider.commissionRate || commissionRate),
          paymentId: payment?.id || "",
          paymentStatus: payment?.status || "UNPAID",
          payoutStatus: paidOut ? "Settled" : payment ? "Ready for Payout" : "In Escrow",
          proofs: booking.proofs.length,
          startDate: booking.startDate.toISOString(),
        };
      }),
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
      roles: roles.map((role) => ({
        id: role.id,
        name: role.name,
        slug: role.slug,
        description: role.description,
        accounts: role.users.length,
        isSystem: role.isSystem,
        permissions: role.permissions.map((permission) => ({
          id: permission.id,
          moduleKey: permission.moduleKey,
          canView: permission.canView,
          canCreate: permission.canCreate,
          canEdit: permission.canEdit,
          canDelete: permission.canDelete,
        })),
      })),
      pages: pages.map((page) => ({
        id: page.id,
        slug: page.slug,
        title: page.title,
        metaTitle: page.metaTitle,
        metaDescription: page.metaDescription,
        footerScripts: page.footerScripts,
        isPublished: page.isPublished,
        sections: page.sectionsJson,
      })),
      branding: branding
        ? {
            phone: branding.phone,
            email: branding.email,
            address: branding.address,
            primaryColor: branding.primaryColor,
            secondaryColor: branding.secondaryColor,
            fontHeading: branding.fontHeading,
            fontBody: branding.fontBody,
            logoLightPath: branding.logoLightPath,
            logoDarkPath: branding.logoDarkPath,
            faviconPath: branding.faviconPath,
            socialLinks: branding.socialLinksJson,
          }
        : null,
      settings: {
        gstRate: decimal(settings?.gstRate || 18),
        defaultCommission: decimal(settings?.defaultCommission || 12),
      },
      categoryGmv: ["Outdoor", "Indoor", "Digital"].map((name) => {
        const amount = categoryTotals.get(name) || 0;
        return { name, amount, percent: Math.round((amount / categoryGmvTotal) * 100) };
      }),
      cityStats: Array.from(cityMap.entries())
        .map(([city, row]) => ({ city, units: row.units, agencies: row.agencies.size, gmv: row.gmv }))
        .sort((a, b) => b.gmv - a.gmv || b.units - a.units)
        .slice(0, 4),
      analytics: await ga4Overview(),
      integrations: integrationStatus(),
    });
  } catch (error) {
    return jsonError(error);
  }
}
