import { prisma } from "@/lib/prisma";
import { jsonError, requireProvider } from "@/lib/guards";
import { decimal } from "@/lib/format";
import { getProviderChecklist } from "@/lib/provider-onboarding";
import { integrationStatus } from "@/lib/integrations";

export async function GET() {
  try {
    const { user, providerId } = await requireProvider();

    const [provider, listings, bookings, customers, partners, enquiries, quotations, payments, masters, genres, slots, proofs, checklist] =
      await Promise.all([
        prisma.serviceProvider.findUnique({ where: { id: providerId } }),
        prisma.mediaListing.findMany({
          where: { providerId },
          include: { genre: true, category: true, subcategory: true },
          orderBy: { createdAt: "desc" },
        }),
        prisma.booking.findMany({
          where: { providerId },
          include: { listing: true, customer: true, payments: true, invoice: true, proofs: true, agent: true },
          orderBy: { createdAt: "desc" },
        }),
        prisma.customer.findMany({ where: { providerId }, orderBy: { name: "asc" } }),
        prisma.partner.findMany({ where: { providerId }, orderBy: { name: "asc" } }),
        prisma.enquiry.findMany({
          where: { providerId },
          include: { customer: true },
          orderBy: { createdAt: "desc" },
        }),
        prisma.quotation.findMany({ where: { providerId }, orderBy: { createdAt: "desc" } }),
        prisma.payment.findMany({
          where: { providerId },
          include: { booking: true },
          orderBy: { paidAt: "desc" },
        }),
        prisma.masterDropdown.findMany({ orderBy: [{ groupKey: "asc" }, { label: "asc" }] }),
        prisma.genre.findMany({
          where: { providerEnabled: true },
          include: { category: true },
          orderBy: { name: "asc" },
        }),
        prisma.listingAvailability.findMany({
          where: { listing: { providerId } },
          include: { listing: true },
          orderBy: { startDate: "asc" },
        }),
        prisma.siteProof.findMany({
          where: { booking: { providerId } },
          include: { booking: { include: { listing: true } } },
          orderBy: { uploadedAt: "desc" },
        }),
        getProviderChecklist(providerId, user.id),
      ]);

    if (!provider) return Response.json({ error: "Provider profile missing." }, { status: 400 });

    const paid = payments.filter((payment) => payment.status === "PAID");
    const revenue = paid.reduce((sum, payment) => sum + decimal(payment.amount), 0);
    const bookedListingIds = new Set(
      bookings.filter((booking) => booking.status !== "CANCELLED" && booking.status !== "COMPLETED").map((booking) => booking.listingId)
    );

    return Response.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
      provider: {
        id: provider.id,
        companyName: provider.companyName,
        contactName: provider.contactName,
        gstNumber: provider.gstNumber,
        address: provider.address,
        city: provider.city,
        bankAccount: provider.bankAccount,
        logoPath: provider.logoPath,
        preferences: provider.preferencesJson,
        kycStatus: provider.kycStatus,
        onboardingStatus: provider.onboardingStatus,
        primaryCategory: provider.primaryCategory,
      },
      checklist,
      stats: {
        listings: listings.length,
        activeListings: listings.filter((listing) => listing.status === "ACTIVE").length,
        booked: bookedListingIds.size,
        enquiries: enquiries.filter((enquiry) => enquiry.status !== "CLOSED").length,
        bookings: bookings.length,
        revenue,
        customers: customers.length,
        partners: partners.length,
        agents: await prisma.partnerAgentRelationship.count({ where: { partnerId: providerId, status: { not: "REMOVED" } } }),
        activeAgents: await prisma.partnerAgentRelationship.count({ where: { partnerId: providerId, status: "ACTIVE" } }),
        agentBookings: bookings.filter((booking) => booking.source === "AGENT").length,
        agentBookingValue: bookings
          .filter((booking) => booking.source === "AGENT" && booking.status !== "CANCELLED")
          .reduce((sum, booking) => sum + decimal(booking.totalAmount), 0),
      },
      listings: listings.map((listing) => ({
        id: listing.id,
        title: listing.title,
        slug: listing.slug,
        city: listing.city,
        area: listing.area,
        address: listing.address,
        dimensions: listing.dimensions,
        illumination: listing.illumination,
        price: decimal(listing.pricePerMonth),
        status: listing.status,
        approvalStatus: listing.approvalStatus,
        genreId: listing.genreId,
        genre: listing.genre.name,
        genreSlug: listing.genre.slug,
        category: listing.category.name,
        categorySlug: listing.category.slug,
        service:
          (typeof listing.attributesJson === "object" && listing.attributesJson && "service" in listing.attributesJson
            ? String((listing.attributesJson as { service?: string }).service || "")
            : "") || listing.subcategory?.name || "",
        image: Array.isArray(listing.imagesJson) ? String(listing.imagesJson[0] || "/images/hoarding_necklace_road.jpg") : "/images/hoarding_necklace_road.jpg",
      })),
      bookings: bookings.map((booking) => ({
        id: booking.id,
        campaignName: booking.campaignName,
        status: booking.status,
        startDate: booking.startDate.toISOString(),
        endDate: booking.endDate.toISOString(),
        subtotal: decimal(booking.subtotal),
        gstAmount: decimal(booking.gstAmount),
        totalAmount: decimal(booking.totalAmount),
        listingId: booking.listingId,
        listingTitle: booking.listing.title,
        listingCity: booking.listing.city,
        listingArea: booking.listing.area,
        listingDimensions: booking.listing.dimensions,
        customerName: booking.customer?.name || booking.campaignName,
        source: booking.source,
        channel: booking.channel,
        agentName: booking.agent?.name || "",
        agentCode: booking.agent?.agentCode || "",
        paid: booking.payments.some((payment) => payment.status === "PAID"),
        invoiceNumber: booking.invoice?.invoiceNumber || "",
        proofCount: booking.proofs.length,
      })),
      customers: customers.map((customer) => ({
        id: customer.id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone || "",
        company: customer.company || customer.name,
        city: customer.city || "",
        address: customer.address || "",
      })),
      partners: partners.map((partner) => ({
        id: partner.id,
        name: partner.name,
        email: partner.email,
        phone: partner.phone || "",
        roleTitle: partner.roleTitle,
        status: partner.status,
      })),
      enquiries: enquiries.map((enquiry) => ({
        id: enquiry.id,
        subject: enquiry.subject,
        message: enquiry.message,
        status: enquiry.status,
        createdAt: enquiry.createdAt.toISOString(),
        customerName: enquiry.customer?.name || "Advertiser",
        listingTitle: listings.find((listing) => listing.id === enquiry.listingId)?.title || "",
        listingId: enquiry.listingId,
      })),
      quotations: quotations.map((quotation) => ({
        id: quotation.id,
        title: quotation.title,
        status: quotation.status,
        subtotal: decimal(quotation.subtotal),
        total: decimal(quotation.total),
        createdAt: quotation.createdAt.toISOString(),
        enquiryId: quotation.enquiryId,
      })),
      payments: payments.map((payment) => ({
        id: payment.id,
        bookingId: payment.bookingId,
        transactionId: payment.transactionId,
        paymentMethod: payment.paymentMethod,
        amount: decimal(payment.amount),
        status: payment.status,
        paidAt: payment.paidAt?.toISOString() || null,
        campaignName: payment.booking.campaignName,
        notes: payment.notes || "",
      })),
      masters: masters.map((row) => ({
        id: row.id,
        groupKey: row.groupKey,
        label: row.label,
        value: row.value,
        isActive: row.isActive,
      })),
      genres: genres.map((genre) => ({
        id: genre.id,
        name: genre.name,
        slug: genre.slug,
        category: genre.category.name,
        categorySlug: genre.category.slug,
      })),
      slots: slots.map((slot) => ({
        id: slot.id,
        listingId: slot.listingId,
        listingTitle: slot.listing.title,
        listingArea: slot.listing.area,
        startDate: slot.startDate.toISOString(),
        endDate: slot.endDate.toISOString(),
        status: slot.status,
      })),
      proofs: proofs.map((proof) => ({
        id: proof.id,
        bookingId: proof.bookingId,
        imagePath: proof.imagePath,
        gpsCoords: proof.gpsCoords || "",
        notes: proof.notes || "",
        uploadedAt: proof.uploadedAt.toISOString(),
        campaignName: proof.booking.campaignName,
        listingTitle: proof.booking.listing.title,
      })),
      integrations: integrationStatus(),
    });
  } catch (error) {
    return jsonError(error);
  }
}
