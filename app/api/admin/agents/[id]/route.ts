import { z } from "zod";
import { db } from "@/lib/db";
import { jsonError, requireRole } from "@/lib/guards";
import { decimal } from "@/lib/format";
import { logAudit, notifyUser } from "@/lib/audit";

const patchSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("edit"),
    name: z.string().min(2),
    phone: z.string().optional(),
    company: z.string().optional(),
    city: z.string().optional(),
  }),
  z.object({
    action: z.literal("relationship_status"),
    relationshipId: z.string().min(1),
    status: z.enum(["ACTIVE", "SUSPENDED", "REMOVED"]),
  }),
  z.object({
    action: z.literal("assign_partner"),
    partnerId: z.string().min(1),
  }),
]);

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(["superadmin"]);
    const { id } = await context.params;
    const [agent, allPartners] = await Promise.all([
      db.agent.findUnique({
        where: { id },
        include: {
          user: { include: { activities: { orderBy: { createdAt: "desc" }, take: 30 } } },
          relationships: { include: { partner: true }, orderBy: { invitedAt: "desc" } },
          bookings: {
            include: { listing: true, provider: true, invoice: true },
            orderBy: { createdAt: "desc" },
            take: 50,
          },
        },
      }),
      db.serviceProvider.findMany({
        where: { loginEnabled: true, isDraft: false },
        select: { id: true, companyName: true, slug: true },
        orderBy: { companyName: "asc" },
      }),
    ]);

    if (!agent) return Response.json({ error: "Agent not found." }, { status: 404 });

    const audits = await db.auditEvent.findMany({
      where: { OR: [{ entityId: agent.id }, { detail: { contains: agent.email } }] },
      orderBy: { createdAt: "desc" },
      take: 40,
    });

    const activity = [
      ...agent.user.activities.map((item) => ({
        id: `auth-${item.id}`,
        source: "auth" as const,
        action: item.action,
        detail: item.detail || "",
        createdAt: item.createdAt.toISOString(),
      })),
      ...audits.map((item) => ({
        id: `audit-${item.id}`,
        source: "audit" as const,
        action: item.action,
        detail: item.detail || "",
        createdAt: item.createdAt.toISOString(),
      })),
    ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return Response.json({
      agent: {
        id: agent.id,
        agentCode: agent.agentCode || "",
        slug: agent.slug,
        dashboardUrl: `https://partner.adpinz.com/${agent.slug}/dashboard`,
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
        id: item.id,
        partnerId: item.partnerId,
        partner: item.partner.companyName,
        slug: item.partner.slug,
        status: item.status,
        joined: item.invitedAt.toISOString(),
        bookings: agent.bookings.filter((booking) => booking.providerId === item.partnerId).length,
      })),
      availablePartners: allPartners,
      bookings: agent.bookings.map((booking) => ({
        id: booking.id,
        campaignName: booking.campaignName,
        listingTitle: booking.listing.title,
        partner: booking.provider.companyName,
        partnerId: booking.providerId,
        status: booking.status,
        totalAmount: decimal(booking.totalAmount),
        startDate: booking.startDate.toISOString(),
        endDate: booking.endDate.toISOString(),
        invoiceNumber: booking.invoice?.invoiceNumber || null,
      })),
      activity,
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireRole(["superadmin"]);
    const { id } = await context.params;
    const agent = await db.agent.findUnique({ where: { id } });
    if (!agent) return Response.json({ error: "Agent not found." }, { status: 404 });

    const parsed = patchSchema.safeParse(await request.json());
    if (!parsed.success) {
      return Response.json({ error: "Invalid update payload." }, { status: 400 });
    }

    if (parsed.data.action === "edit") {
      const name = parsed.data.name.trim();
      const phone = (parsed.data.phone || "").trim() || null;
      const company = (parsed.data.company || "").trim() || null;
      const city = (parsed.data.city || "").trim() || null;

      const updated = await db.agent.update({
        where: { id: agent.id },
        data: { name, phone, company, city },
      });
      await db.user.update({
        where: { id: agent.userId },
        data: { name, phone },
      });
      await logAudit({
        actorId: admin.id,
        action: "AGENT_UPDATED",
        entityType: "Agent",
        entityId: agent.id,
        detail: `${agent.email} (${name})`,
      });
      return Response.json({ agent: updated });
    }

    if (parsed.data.action === "relationship_status") {
      const rel = await db.partnerAgentRelationship.findFirst({
        where: { id: parsed.data.relationshipId, agentId: agent.id },
        include: { partner: true },
      });
      if (!rel) return Response.json({ error: "Partner association not found." }, { status: 404 });

      const updated = await db.partnerAgentRelationship.update({
        where: { id: rel.id },
        data: {
          status: parsed.data.status,
          acceptedAt: parsed.data.status === "ACTIVE" && !rel.acceptedAt ? new Date() : rel.acceptedAt,
        },
      });
      await logAudit({
        actorId: admin.id,
        action: `AGENT_PARTNER_${parsed.data.status}`,
        entityType: "Agent",
        entityId: agent.id,
        detail: `${agent.email} · ${rel.partner.companyName} → ${parsed.data.status}`,
      });
      return Response.json({ relationship: updated });
    }

    // assign_partner
    const partner = await db.serviceProvider.findUnique({ where: { id: parsed.data.partnerId } });
    if (!partner) return Response.json({ error: "Partner not found." }, { status: 404 });

    const relationship = await db.partnerAgentRelationship.upsert({
      where: { partnerId_agentId: { partnerId: partner.id, agentId: agent.id } },
      update: { status: "ACTIVE", acceptedAt: new Date() },
      create: {
        partnerId: partner.id,
        agentId: agent.id,
        status: "ACTIVE",
        acceptedAt: new Date(),
        createdById: admin.id,
      },
    });
    await logAudit({
      actorId: admin.id,
      action: "AGENT_PARTNER_ASSIGNED",
      entityType: "Agent",
      entityId: agent.id,
      detail: `${agent.email} assigned to ${partner.companyName}`,
    });
    await notifyUser({
      userId: agent.userId,
      title: `Assigned to ${partner.companyName}`,
      body: "Adpinz Admin connected your Agent workspace to a new Channel Partner.",
    });
    return Response.json({ relationship });
  } catch (error) {
    return jsonError(error);
  }
}
