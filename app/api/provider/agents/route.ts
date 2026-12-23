import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { jsonError, requireProvider } from "@/lib/guards";
import { findAgentByEmail, inviteAgentToPartner, setAgentRelationshipStatus } from "@/lib/agents";

const inviteSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  confirmExisting: z.boolean().optional(),
});

const statusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["ACTIVE", "INACTIVE", "SUSPENDED", "REMOVED"]),
});

export async function GET(request: Request) {
  try {
    const { providerId } = await requireProvider();
    const email = new URL(request.url).searchParams.get("email")?.trim().toLowerCase();
    if (email) {
      const agent = await findAgentByEmail(email);
      if (!agent) return Response.json({ existing: false });
      return Response.json({
        existing: true,
        agent: {
          id: agent.id,
          name: agent.name,
          email: agent.email,
          phone: agent.phone,
          partners: agent.relationships.map((item) => ({
            partnerId: item.partnerId,
            status: item.status,
            companyName: item.partner.companyName,
          })),
        },
      });
    }

    const relationships = await prisma.partnerAgentRelationship.findMany({
      where: { partnerId: providerId, status: { not: "REMOVED" } },
      include: {
        agent: {
          include: {
            bookings: { where: { providerId }, select: { id: true, createdAt: true, totalAmount: true } },
            user: { select: { activities: { orderBy: { createdAt: "desc" }, take: 1 } } },
          },
        },
      },
      orderBy: { invitedAt: "desc" },
    });

    return Response.json({
      agents: relationships.map((item) => ({
        id: item.id,
        agentId: item.agentId,
        name: item.agent.name,
        email: item.agent.email,
        phone: item.agent.phone || "",
        status: item.status,
        invitedAt: item.invitedAt.toISOString(),
        acceptedAt: item.acceptedAt?.toISOString() || null,
        bookings: item.agent.bookings.length,
        lastActivity: item.agent.user.activities[0]?.createdAt.toISOString() || null,
      })),
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    const { user, providerId } = await requireProvider();
    const parsed = inviteSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Enter the Agent name and email." }, { status: 400 });

    const existing = await findAgentByEmail(parsed.data.email);
    if (existing && !parsed.data.confirmExisting) {
      return Response.json({
        existing: true,
        agent: { id: existing.id, name: existing.name, email: existing.email, phone: existing.phone },
        message: "Existing Adpinz Agent Found",
      });
    }

    const result = await inviteAgentToPartner({
      partnerId: providerId,
      actorId: user.id,
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      host: request.headers.get("host"),
    });
    return Response.json({ ok: true, existing: result.existing, relationshipId: result.relationship.id });
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const { user, providerId } = await requireProvider();
    const parsed = statusSchema.safeParse(await request.json());
    if (!parsed.success) return Response.json({ error: "Invalid Agent status update." }, { status: 400 });
    const updated = await setAgentRelationshipStatus({
      partnerId: providerId,
      relationshipId: parsed.data.id,
      actorId: user.id,
      status: parsed.data.status,
    });
    return Response.json(updated);
  } catch (error) {
    return jsonError(error);
  }
}
