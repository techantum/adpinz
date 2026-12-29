import { z } from "zod";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { findProviderBySlug } from "@/lib/provider-slug";
import { resolvePartnerAccess } from "@/lib/partner-access";
import { partnerOrigin } from "@/lib/portal";
import { logAudit } from "@/lib/audit";
import { issueGoogleHandoff } from "@/lib/google-auth";

const schema = z.object({ slug: z.string().min(1) });

function secret() {
  return new TextEncoder().encode(process.env.AUTH_SECRET || "adpinz-dev-auth-secret-change-in-production-32b");
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: "Select a Partner workspace." }, { status: 400 });

  const partner = await findProviderBySlug(parsed.data.slug);
  if (!partner) return Response.json({ error: "Partner workspace not found." }, { status: 404 });
  const access = await resolvePartnerAccess(session.user.id, partner.id);
  if (!access || (access.kind === "agent" && (access.relationshipStatus !== "ACTIVE" || !access.loginEnabled))) {
    return Response.json({ error: "You do not have access to this Partner workspace." }, { status: 403 });
  }

  await logAudit({
    actorId: session.user.id,
    partnerId: partner.id,
    action: "PARTNER_SWITCHED",
    entityType: "ServiceProvider",
    entityId: partner.id,
    detail: partner.slug,
  });

  const { cookies } = await import("next/headers");
  const store = await cookies();
  store.set("adpinz-workspace", partner.id, { path: "/", sameSite: "lax" });
  store.set("adpinz-agent-entry", partner.slug, { path: "/", sameSite: "lax" });
  const agent = await db.agent.findUnique({ where: { userId: session.user.id } });
  const proto = request.headers.get("x-forwarded-proto") || (process.env.NODE_ENV === "production" ? "https" : "http");
  const href = agent?.slug
    ? `${partnerOrigin(agent.slug, request.headers.get("host"), proto)}/dashboard`
    : `${partnerOrigin(partner.slug, request.headers.get("host"), proto)}/dashboard`;
  return Response.json({ href });
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const agent = await db.agent.findUnique({
    where: { userId: session.user.id },
    include: { relationships: { where: { status: "ACTIVE" }, include: { partner: true } } },
  });
  return Response.json({
    partners: (agent?.relationships || []).map((item) => ({
      slug: item.partner.slug,
      companyName: item.partner.companyName,
    })),
  });
}
