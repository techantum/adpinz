import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { jsonError, requireRole } from "@/lib/guards";
import { serializeCommission } from "@/lib/partner-admin";
import { logAudit } from "@/lib/audit";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireRole(["superadmin"]);
    const { id } = await context.params;
    const body = await request.json();
    const existing = await prisma.partnerCommissionRule.findUnique({ where: { id } });
    if (!existing) return Response.json({ error: "Commission rule not found." }, { status: 404 });
    const rule = await prisma.partnerCommissionRule.update({
      where: { id },
      data: {
        locationScope: body.locationScope ?? existing.locationScope,
        state: body.state ?? existing.state,
        city: body.city ?? existing.city,
        mediumType: body.mediumType ?? existing.mediumType,
        mediaType: body.mediaType ?? existing.mediaType,
        partnerScope: body.partnerScope ?? existing.partnerScope,
        partnerIdsJson: Array.isArray(body.partnerIds) ? body.partnerIds : existing.partnerIdsJson,
        commissionType: body.commissionType ?? existing.commissionType,
        commissionRate: typeof body.commissionRate === "number" ? new Prisma.Decimal(body.commissionRate) : existing.commissionRate,
        validFrom: body.validFrom === undefined ? existing.validFrom : body.validFrom ? new Date(body.validFrom) : null,
        validTo: body.validTo === undefined ? existing.validTo : body.validTo ? new Date(body.validTo) : null,
        isActive: typeof body.isActive === "boolean" ? body.isActive : existing.isActive,
      },
    });
    await logAudit({
      actorId: admin.id,
      action: "COMMISSION_RULE_UPDATED",
      entityType: "PartnerCommissionRule",
      entityId: id,
    });
    return Response.json({ commission: serializeCommission(rule) });
  } catch (error) {
    return jsonError(error);
  }
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireRole(["superadmin"]);
    const { id } = await context.params;
    await prisma.partnerCommissionRule.delete({ where: { id } });
    await logAudit({
      actorId: admin.id,
      action: "COMMISSION_RULE_DELETED",
      entityType: "PartnerCommissionRule",
      entityId: id,
    });
    return Response.json({ deleted: true });
  } catch (error) {
    return jsonError(error);
  }
}
