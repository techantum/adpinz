import { prisma } from "@/lib/prisma";
import { jsonError, requireRole } from "@/lib/guards";
import { decimal } from "@/lib/format";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(["superadmin"]);
    const { id } = await context.params;
    const agent = await prisma.agent.findUnique({
      where: { id },
      include: {
        user: { include: { activities: { orderBy: { createdAt: "desc" }, take: 20 } } },
        relationships: { include: { partner: true }, orderBy: { invitedAt: "desc" } },
        bookings: { include: { listing: true, provider: true }, orderBy: { createdAt: "desc" }, take: 40 },
      },
    });
    if (!agent) return Response.json({ error: "Agent not found." }, { status: 404 });
    const audits = await prisma.auditEvent.findMany({
      where: { OR: [{ entityId: agent.id }, { detail: { contains: agent.email } }] },
      orderBy: { createdAt: "desc" },
      take: 40,
    });
    return Response.json({
      agent: {
        id: agent.id,
        agentCode: agent.agentCode || "",
        name: agent.name,
        email: agent.email,
        phone: agent.phone || "",
        company: agent.company || "",
        city: agent.city || "",
        status: agent.status,
        createdAt: agent.createdAt.toISOString(),
        lastLogin: agent.user.activities[0]?.createdAt.toISOString() || null,
      },
      partners: agent.relationships.map((item) => ({
        partnerId: item.partnerId,
        partner: item.partner.companyName,
        slug: item.partner.slug,
        status: item.status,
        joined: item.invitedAt.toISOString(),
        bookings: agent.bookings.filter((booking) => booking.providerId === item.partnerId).length,
      })),
      bookings: agent.bookings.map((booking) => ({
        id: booking.id,
        campaignName: booking.campaignName,
        listingTitle: booking.listing.title,
        partner: booking.provider.companyName,
        status: booking.status,
        totalAmount: decimal(booking.totalAmount),
        startDate: booking.startDate.toISOString(),
      })),
      activity: [
        ...agent.user.activities.map((item) => ({
          id: item.id,
          action: item.action,
          detail: item.detail || "",
          createdAt: item.createdAt.toISOString(),
        })),
        ...audits.map((item) => ({
          id: item.id,
          action: item.action,
          detail: item.detail || "",
          createdAt: item.createdAt.toISOString(),
        })),
      ],
    });
  } catch (error) {
    return jsonError(error);
  }
}
