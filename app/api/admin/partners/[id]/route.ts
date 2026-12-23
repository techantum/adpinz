import { prisma } from "@/lib/prisma";
import { jsonError, requireRole } from "@/lib/guards";
import { decimal } from "@/lib/format";
import { setAgentRelationshipStatus } from "@/lib/agents";
import { archiveOrDeletePartner, serializePartner, updateManagedPartner } from "@/lib/partner-admin";
import { serializeCommission } from "@/lib/partner-admin";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(["superadmin"]);
    const { id } = await context.params;
    const provider = await prisma.serviceProvider.findUnique({
      where: { id },
      include: {
        user: true,
        listings: { include: { category: true }, orderBy: { createdAt: "desc" } },
        bookings: { include: { listing: true, agent: true, payments: true, invoice: true }, orderBy: { createdAt: "desc" } },
        agentLinks: { include: { agent: { include: { bookings: { where: { providerId: id } } } } }, orderBy: { invitedAt: "desc" } },
        auditEvents: { orderBy: { createdAt: "desc" }, take: 40 },
      },
    });
    if (!provider) return Response.json({ error: "Partner not found." }, { status: 404 });

    const paid = provider.bookings.filter((booking) => booking.payments.some((payment) => payment.status === "PAID"));
    const outstanding = provider.bookings
      .filter((booking) => !booking.payments.some((payment) => payment.status === "PAID") && booking.status !== "CANCELLED")
      .reduce((sum, booking) => sum + decimal(booking.totalAmount), 0);

    const commissions = await prisma.partnerCommissionRule.findMany({ orderBy: { createdAt: "desc" } });
    const applicable = commissions.filter((rule) => {
      const ids = Array.isArray(rule.partnerIdsJson) ? rule.partnerIdsJson.map(String) : [];
      return rule.partnerScope !== "ALL" && ids.includes(provider.id);
    });

    return Response.json({
      partner: {
        ...serializePartner(provider),
        previousSlug: provider.previousSlug,
        description: provider.description,
        logoPath: provider.logoPath,
      },
      stats: {
        listings: provider.listings.length,
        availableListings: provider.listings.filter((listing) => listing.status === "ACTIVE" && listing.approvalStatus === "APPROVED").length,
        bookings: provider.bookings.length,
        activeBookings: provider.bookings.filter((booking) => booking.status !== "CANCELLED" && booking.status !== "COMPLETED").length,
        agents: provider.agentLinks.filter((item) => item.status !== "REMOVED").length,
        activeAgents: provider.agentLinks.filter((item) => item.status === "ACTIVE").length,
        revenue: paid.reduce((sum, booking) => sum + decimal(booking.totalAmount), 0),
        outstanding,
      },
      listings: provider.listings.map((listing) => ({
        id: listing.id,
        title: listing.title,
        city: listing.city,
        category: listing.category.name,
        status: listing.status,
        approvalStatus: listing.approvalStatus,
      })),
      agents: provider.agentLinks
        .filter((item) => item.status !== "REMOVED")
        .map((item) => ({
          id: item.id,
          agentId: item.agentId,
          agentCode: item.agent.agentCode || "",
          name: item.agent.name,
          email: item.agent.email,
          phone: item.agent.phone || "",
          status: item.status,
          invitedAt: item.invitedAt.toISOString(),
          bookings: item.agent.bookings.length,
        })),
      bookings: provider.bookings.map((booking) => ({
        id: booking.id,
        campaignName: booking.campaignName,
        listingTitle: booking.listing.title,
        status: booking.status,
        source: booking.source,
        channel: booking.channel,
        agentName: booking.agent?.name || "",
        agentCode: booking.agent?.agentCode || "",
        totalAmount: decimal(booking.totalAmount),
        paid: booking.payments.some((payment) => payment.status === "PAID"),
        invoiceNumber: booking.invoice?.invoiceNumber || "",
        invoiceAmount: booking.invoice ? decimal(booking.invoice.amount) : 0,
        startDate: booking.startDate.toISOString(),
        payments: booking.payments.map((payment) => ({
          id: payment.id,
          amount: decimal(payment.amount),
          status: payment.status,
          method: payment.paymentMethod,
          paidAt: payment.paidAt?.toISOString() || "",
        })),
      })),
      commissions: applicable.map(serializeCommission),
      activity: provider.auditEvents.map((event) => ({
        id: event.id,
        action: event.action,
        detail: event.detail || "",
        createdAt: event.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireRole(["superadmin"]);
    const { id } = await context.params;
    const body = await request.json();
    if (body.relationshipId && body.status) {
      const updated = await setAgentRelationshipStatus({
        partnerId: id,
        relationshipId: String(body.relationshipId),
        actorId: admin.id,
        status: body.status,
      });
      return Response.json(updated);
    }
    const partner = await updateManagedPartner(admin.id, id, body);
    return Response.json({ partner });
  } catch (error) {
    return jsonError(error);
  }
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireRole(["superadmin"]);
    const { id } = await context.params;
    const result = await archiveOrDeletePartner(admin.id, id);
    return Response.json(result);
  } catch (error) {
    return jsonError(error);
  }
}
