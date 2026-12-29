import { db } from "@/lib/db";
import { jsonError, requireRole } from "@/lib/guards";
import { logAudit, notifyUser } from "@/lib/audit";

export async function GET() {
  try {
    await requireRole(["superadmin"]);
    const agents = await db.agent.findMany({
      include: {
        relationships: { include: { partner: true } },
        bookings: { select: { id: true } },
        user: { select: { status: true, activities: { orderBy: { createdAt: "desc" }, take: 1 } } },
      },
      orderBy: { name: "asc" },
    });
    return Response.json({
      agents: agents.map((agent) => ({
        id: agent.id,
        agentCode: agent.agentCode || "",
        slug: agent.slug,
        dashboardUrl: `https://partner.adpinz.com/${agent.slug}/dashboard`,
        name: agent.name,
        email: agent.email,
        phone: agent.phone || "",
        city: agent.city || "",
        status: agent.status,
        createdAt: agent.createdAt.toISOString(),
        bookings: agent.bookings.length,
        lastActivity: agent.user.activities[0]?.createdAt.toISOString() || null,
        partners: agent.relationships.map((item) => ({
          partnerId: item.partnerId,
          partner: item.partner.companyName,
          slug: item.partner.slug,
          status: item.status,
          joined: item.invitedAt.toISOString(),
        })),
        partnerCount: agent.relationships.filter((item) => item.status !== "REMOVED").length,
        activePartners: agent.relationships.filter((item) => item.status === "ACTIVE").length,
      })),
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const admin = await requireRole(["superadmin"]);
    const body = await request.json();
    const agent = await db.agent.update({
      where: { id: String(body.id) },
      data: { status: body.status === "ACTIVE" ? "ACTIVE" : "SUSPENDED" },
    });
    await db.user.update({
      where: { id: agent.userId },
      data: { status: agent.status },
    });
    await logAudit({
      actorId: admin.id,
      action: agent.status === "SUSPENDED" ? "AGENT_SUSPENDED_GLOBAL" : "AGENT_REACTIVATED_GLOBAL",
      entityType: "Agent",
      entityId: agent.id,
      detail: agent.email,
    });
    await notifyUser({
      userId: agent.userId,
      title: agent.status === "SUSPENDED" ? "Agent account suspended" : "Agent account restored",
      body: "Adpinz Admin updated your Agent account status.",
    });
    return Response.json(agent);
  } catch (error) {
    return jsonError(error);
  }
}
