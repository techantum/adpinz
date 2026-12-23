import { prisma } from "@/lib/prisma";
import { jsonError, requireAgentWorkspace } from "@/lib/guards";
import { decimal } from "@/lib/format";
import { listActiveAgentPartners } from "@/lib/partner-access";
import { partnerOrigin } from "@/lib/portal";

export async function GET(request: Request) {
  try {
    const workspace = await requireAgentWorkspace();
    const partner = workspace.partner;
    const [listings, bookings, notifications, partners] = await Promise.all([
      prisma.mediaListing.findMany({
        where: { providerId: partner.id, status: "ACTIVE", approvalStatus: "APPROVED" },
        include: { genre: true, category: true, availability: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.booking.findMany({
        where: { agentId: workspace.agentId },
        include: { listing: true, provider: true, payments: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.notification.findMany({
        where: { userId: workspace.user.id },
        orderBy: { createdAt: "desc" },
        take: 20,
      }),
      listActiveAgentPartners(workspace.user.id),
    ]);

    const proto = request.headers.get("x-forwarded-proto") || (process.env.NODE_ENV === "production" ? "https" : "http");
    const host = request.headers.get("host");
    const now = new Date();
    const partnerBookings = bookings.filter((booking) => booking.providerId === partner.id);

    return Response.json({
      user: {
        id: workspace.user.id,
        name: workspace.user.name,
        email: workspace.user.email,
        phone: workspace.user.phone,
      },
      partner: {
        id: partner.id,
        companyName: partner.companyName,
        slug: partner.slug,
        logoPath: partner.logoPath,
        city: partner.city,
        primaryCategory: partner.primaryCategory,
      },
      stats: {
        partners: partners.length,
        listings: listings.length,
        upcoming: partnerBookings.filter((booking) => booking.startDate > now && booking.status !== "CANCELLED").length,
        active: partnerBookings.filter((booking) => booking.status === "CONFIRMED" || booking.status === "IN_EXECUTION").length,
        completed: partnerBookings.filter((booking) => booking.status === "COMPLETED").length,
      },
      listings: listings.map((listing) => ({
        id: listing.id,
        slug: listing.slug,
        title: listing.title,
        city: listing.city,
        area: listing.area,
        price: decimal(listing.pricePerMonth),
        category: listing.category.slug,
        genre: listing.genre.name,
        image: Array.isArray(listing.imagesJson) ? String(listing.imagesJson[0] || "/images/hoarding_necklace_road.jpg") : "/images/hoarding_necklace_road.jpg",
        available: listing.availability.some((slot) => slot.status === "AVAILABLE"),
      })),
      bookings: bookings.map((booking) => ({
        id: booking.id,
        partner: booking.provider.companyName,
        partnerSlug: booking.provider.slug,
        listingTitle: booking.listing.title,
        listingCity: booking.listing.city,
        startDate: booking.startDate.toISOString(),
        endDate: booking.endDate.toISOString(),
        totalAmount: decimal(booking.totalAmount),
        status: booking.status,
        paymentStatus: booking.payments[0]?.status || "PENDING",
        source: booking.source,
        channel: booking.channel,
        createdAt: booking.createdAt.toISOString(),
      })),
      partners: partners.map((item) => ({
        id: item.id,
        companyName: item.companyName,
        slug: item.slug,
        logoPath: item.logoPath,
        city: item.city,
        primaryCategory: item.primaryCategory,
        href: `${partnerOrigin(item.slug, host, proto)}/dashboard`,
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
