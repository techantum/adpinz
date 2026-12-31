import { db } from "@/lib/db";
import { jsonError, requireAgentWorkspace } from "@/lib/guards";
import { decimal } from "@/lib/format";
import { listActiveAgentPartners } from "@/lib/partner-access";
import { partnerOrigin } from "@/lib/portal";
import { getPublicCms } from "@/lib/cms";

export async function GET(request: Request) {
  try {
    const workspace = await requireAgentWorkspace();
    const partner = workspace.partner;
    const partners = await listActiveAgentPartners(workspace.user.id);
    const partnerIds = Array.from(new Set([partner.id, ...partners.map((p) => p.id)]));

    const [listings, bookings, notifications, settings, cms, fullUser, authActivities] = await Promise.all([
      db.mediaListing.findMany({
        where: { providerId: { in: partnerIds }, status: "ACTIVE", approvalStatus: "APPROVED" },
        include: {
          provider: true,
          genre: true,
          category: true,
          subcategory: true,
          availability: true,
        },
        orderBy: { createdAt: "desc" },
      }),
      db.booking.findMany({
        where: { agentId: workspace.agentId },
        include: {
          listing: { include: { category: true } },
          provider: true,
          payments: true,
          invoice: true,
          campaign: true,
        },
        orderBy: { createdAt: "desc" },
      }),
      db.notification.findMany({
        where: { userId: workspace.user.id },
        orderBy: { createdAt: "desc" },
        take: 20,
      }),
      db.platformSetting.findUnique({ where: { id: "default" } }),
      getPublicCms(["global"]).catch(() => null),
      db.user.findUnique({ where: { id: workspace.user.id } }),
      db.authActivity.findMany({
        where: { userId: workspace.user.id },
        orderBy: { createdAt: "desc" },
        take: 12,
      }),
    ]);

    const proto = request.headers.get("x-forwarded-proto") || (process.env.NODE_ENV === "production" ? "https" : "http");
    const host = request.headers.get("host");
    const now = new Date();
    const gstRate = decimal(settings?.gstRate ?? 18);

    const listingCountByPartner = new Map<string, number>();
    for (const listing of listings) {
      listingCountByPartner.set(listing.providerId, (listingCountByPartner.get(listing.providerId) || 0) + 1);
    }

    const bookingCountByPartner = new Map<string, number>();
    for (const booking of bookings) {
      bookingCountByPartner.set(booking.providerId, (bookingCountByPartner.get(booking.providerId) || 0) + 1);
    }

    const categoryMap = new Map<string, { slug: string; name: string }>();
    const citySet = new Set<string>();

    const mappedListings = listings.map((listing) => {
      if (listing.category?.slug) {
        categoryMap.set(listing.category.slug, {
          slug: listing.category.slug,
          name: listing.category.name,
        });
      }
      if (listing.city) citySet.add(listing.city);

      const hasBookedOverlapNow = listing.availability.some(
        (slot) => (slot.status === "BOOKED" || slot.status === "BLOCKED") && slot.startDate <= now && slot.endDate >= now
      );
      const explicitlyAvailable = listing.availability.some((slot) => slot.status === "AVAILABLE");

      return {
        id: listing.id,
        slug: listing.slug,
        title: listing.title,
        partnerId: listing.providerId,
        partnerName: listing.provider.companyName,
        partnerCode: listing.provider.partnerCode || "",
        partnerSlug: listing.provider.slug,
        city: listing.city,
        area: listing.area,
        address: listing.address,
        dimensions: listing.dimensions,
        illumination: listing.illumination,
        price: decimal(listing.pricePerMonth),
        category: listing.category.slug,
        categoryName: listing.category.name,
        subcategoryName: listing.subcategory?.name || "",
        genre: listing.genre.name,
        image:
          (Array.isArray(listing.imagesJson) && listing.imagesJson[0] ? String(listing.imagesJson[0]) : "") ||
          listing.subcategory?.coverImagePath ||
          listing.category.imagePath ||
          "",
        available: explicitlyAvailable || !hasBookedOverlapNow,
        bookedRanges: listing.availability
          .filter((slot) => slot.status === "BOOKED" || slot.status === "BLOCKED")
          .map((slot) => ({
            startDate: slot.startDate.toISOString(),
            endDate: slot.endDate.toISOString(),
            status: slot.status,
          })),
      };
    });

    const rawBrandLogo = cms?.branding?.logoDarkPath || cms?.branding?.logoLightPath || "";
    const brandLogo = rawBrandLogo && !rawBrandLogo.startsWith("/images/welcome_skyline") ? rawBrandLogo : "";

    return Response.json({
      branding: {
        logoPath: brandLogo,
        wordmark: cms?.branding?.config?.wordmark || "adpinz",
      },
      user: {
        id: workspace.user.id,
        name: fullUser?.name || workspace.user.name,
        email: fullUser?.email || workspace.user.email,
        phone: fullUser?.phone || workspace.user.phone || null,
        phoneVerified: Boolean(fullUser?.phoneVerifiedAt),
      },
      authActivities: authActivities.map((a) => ({
        id: a.id,
        action: a.action,
        detail: a.detail,
        createdAt: a.createdAt.toISOString(),
      })),
      partner: {
        id: partner.id,
        companyName: partner.companyName,
        slug: partner.slug,
        logoPath: partner.logoPath,
        city: partner.city,
        primaryCategory: partner.primaryCategory,
      },
      gstRate,
      stats: {
        partners: partners.length,
        listings: mappedListings.length,
        upcoming: bookings.filter((booking) => booking.startDate > now && booking.status !== "CANCELLED").length,
        active: bookings.filter((booking) => booking.status === "CONFIRMED" || booking.status === "IN_EXECUTION").length,
        completed: bookings.filter((booking) => booking.status === "COMPLETED").length,
        totalBookings: bookings.length,
      },
      filters: {
        categories: [...categoryMap.values()].sort((a, b) => a.name.localeCompare(b.name)),
        cities: [...citySet].sort((a, b) => a.localeCompare(b)),
      },
      listings: mappedListings,
      bookings: bookings.map((booking) => {
        const latestPayment = booking.payments[0];
        return {
          id: booking.id,
          campaignName: booking.campaignName,
          brandName: booking.campaign?.brandName || "",
          partnerId: booking.providerId,
          partner: booking.provider.companyName,
          partnerCode: booking.provider.partnerCode || "",
          partnerSlug: booking.provider.slug,
          listingId: booking.listingId,
          listingTitle: booking.listing.title,
          listingCity: booking.listing.city,
          listingArea: booking.listing.area,
          listingCategory: booking.listing.category?.name || "",
          startDate: booking.startDate.toISOString(),
          endDate: booking.endDate.toISOString(),
          subtotal: decimal(booking.subtotal),
          gstAmount: decimal(booking.gstAmount),
          totalAmount: decimal(booking.totalAmount),
          invoiceNumber: booking.invoice?.invoiceNumber || `INV-${booking.id.slice(-6).toUpperCase()}`,
          status: booking.status,
          paymentStatus: latestPayment?.status || "PENDING",
          paymentMethod: latestPayment?.paymentMethod || "—",
          transactionId: latestPayment?.transactionId || "",
          source: booking.source,
          channel: booking.channel,
          createdAt: booking.createdAt.toISOString(),
        };
      }),
      partners: partners.map((item) => ({
        id: item.id,
        companyName: item.companyName,
        partnerCode: item.partnerCode || "",
        slug: item.slug,
        logoPath: item.logoPath,
        city: item.city,
        primaryCategory: item.primaryCategory,
        listingCount: listingCountByPartner.get(item.id) || 0,
        bookingCount: bookingCountByPartner.get(item.id) || 0,
        href: `${partnerOrigin(item.slug, host, proto)}`,
      })),
      notifications: notifications.map((item) => ({
        id: item.id,
        title: item.title,
        body: item.body,
        href: item.href,
        readAt: item.readAt?.toISOString() || null,
        createdAt: item.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    return jsonError(error);
  }
}
