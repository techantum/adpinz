import { db } from "@/lib/db";
import { jsonError, requireProvider } from "@/lib/guards";
import { decimal } from "@/lib/format";
import { resendAgentInvitation } from "@/lib/agents";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { providerId } = await requireProvider();
    const { id } = await context.params;
    const relationship = await db.partnerAgentRelationship.findFirst({
      where: {
        partnerId: providerId,
        OR: [{ id }, { agentId: id }],
      },
      include: {
        agent: {
          include: {
            user: { select: { activities: { orderBy: { createdAt: "desc" }, take: 1 } } },
            bookings: {
              where: { providerId },
              include: { listing: true },
              orderBy: { createdAt: "desc" },
            },
          },
        },
      },
    });
    if (!relationship) return Response.json({ error: "Agent relationship not found." }, { status: 404 });
    const activity = await db.auditEvent.findMany({
      where: {
        partnerId: providerId,
        OR: [{ entityId: relationship.id }, { detail: { contains: relationship.agent.email } }],
      },
      orderBy: { createdAt: "desc" },
      take: 40,
    });
    const bookings = relationship.agent.bookings;
    return Response.json({
      relationship: {
        id: relationship.id,
        status: relationship.status,
        invitedAt: relationship.invitedAt.toISOString(),
        acceptedAt: relationship.acceptedAt?.toISOString() || null,
        notes: relationship.notes || "",
      },
      agent: {
        id: relationship.agent.id,
        agentCode: relationship.agent.agentCode || "",
        name: relationship.agent.name,
        email: relationship.agent.email,
        phone: relationship.agent.phone || "",
        company: relationship.agent.company || "",
        city: relationship.agent.city || "",
        lastActivity: relationship.agent.user.activities[0]?.createdAt.toISOString() || null,
      },
      stats: {
        bookings: bookings.length,
        upcoming: bookings.filter((booking) => booking.status !== "CANCELLED" && booking.startDate > new Date()).length,
        completed: bookings.filter((booking) => booking.status === "COMPLETED").length,
        value: bookings.filter((booking) => booking.status !== "CANCELLED").reduce((sum, booking) => sum + decimal(booking.totalAmount), 0),
      },
      bookings: bookings.map((booking) => ({
        id: booking.id,
        campaignName: booking.campaignName,
        listingTitle: booking.listing.title,
        status: booking.status,
        totalAmount: decimal(booking.totalAmount),
        startDate: booking.startDate.toISOString(),
        endDate: booking.endDate.toISOString(),
      })),
      activity: activity.map((item) => ({
        id: item.id,
        action: item.action,
        detail: item.detail || "",
        createdAt: item.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { user, providerId } = await requireProvider();
    const { id } = await context.params;
    const relationship = await db.partnerAgentRelationship.findFirst({
      where: { partnerId: providerId, OR: [{ id }, { agentId: id }] },
      select: { id: true },
    });
    if (!relationship) return Response.json({ error: "Agent relationship not found." }, { status: 404 });
    await resendAgentInvitation({
      partnerId: providerId,
      relationshipId: relationship.id,
      actorId: user.id,
      host: request.headers.get("host"),
    });
    return Response.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
