import { db } from "@/lib/db";
import { jsonError, requireProvider } from "@/lib/guards";
import { decimal } from "@/lib/format";
import { getProviderChecklist } from "@/lib/provider-onboarding";
import { integrationStatus } from "@/lib/integrations";
import { getMasterDropdowns } from "@/lib/master-data";
import { getPublicCatalog } from "@/lib/public-catalog";
import { getPublicCms } from "@/lib/cms";

export async function GET() {
  try {
    const { user, providerId } = await requireProvider();

    const [
      provider,
      listings,
      bookings,
      customers,
      partners,
      enquiries,
      quotations,
      payments,
      masterData,
      catalog,
      cms,
      genres,
      slots,
      proofs,
      checklist,
    ] = await Promise.all([
      db.serviceProvider.findUnique({ where: { id: providerId } }),
      db.mediaListing.findMany({
        where: { providerId },
        include: { genre: true, category: true, subcategory: true },
        orderBy: { createdAt: "desc" },
      }),
      db.booking.findMany({
        where: { providerId },
        include: { listing: true, customer: true, payments: true, invoice: true, proofs: true, agent: true },
        orderBy: { createdAt: "desc" },
      }),
      db.customer.findMany({ where: { providerId }, orderBy: { name: "asc" } }),
      db.partner.findMany({ where: { providerId }, orderBy: { name: "asc" } }),
      db.enquiry.findMany({
        where: { providerId },
        include: { customer: true },
        orderBy: { createdAt: "desc" },
      }),
      db.quotation.findMany({ where: { providerId }, orderBy: { createdAt: "desc" } }),
      db.payment.findMany({
        where: { providerId },
        include: { booking: true },
        orderBy: { paidAt: "desc" },
      }),
      getMasterDropdowns({ includeInactive: true }),
      getPublicCatalog(),
      getPublicCms(["global"]),
      db.genre.findMany({
        where: { providerEnabled: true },
        include: { category: true },
        orderBy: { name: "asc" },
      }),
      db.listingAvailability.findMany({
        where: { listing: { providerId } },
        include: { listing: true },
        orderBy: { startDate: "asc" },
      }),
      db.siteProof.findMany({
        where: { booking: { providerId } },
        include: { booking: { include: { listing: true } } },
        orderBy: { uploadedAt: "desc" },
      }),
      getProviderChecklist(providerId, user.id),
    ]);

    const masters = masterData.items;
    const defaultListingImage = cms.branding.config.defaultListingImage || "";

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
        agents: await db.partnerAgentRelationship.count({ where: { partnerId: providerId, status: { not: "REMOVED" } } }),
        activeAgents: await db.partnerAgentRelationship.count({ where: { partnerId: providerId, status: "ACTIVE" } }),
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
        image:
          (Array.isArray(listing.imagesJson) && listing.imagesJson[0] ? String(listing.imagesJson[0]) : "") ||
          listing.subcategory?.coverImagePath ||
          listing.category.imagePath ||
          defaultListingImage,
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
        groupLabel: row.groupLabel,
        moduleName: row.moduleName,
        label: row.label,
        value: row.value,
        parentValue: row.parentValue,
        displayOrder: row.displayOrder,
        isActive: row.isActive,
      })),
      masterGroups: masterData.byGroup,
      citiesByState: masterData.citiesByState,
      catalog,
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
