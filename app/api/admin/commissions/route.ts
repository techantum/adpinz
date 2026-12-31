import { db, Decimal } from "@/lib/db";
import { jsonError, requireRole } from "@/lib/guards";
import { serializeCommission } from "@/lib/partner-admin";
import { logAudit } from "@/lib/audit";
import { getMasterDropdowns } from "@/lib/master-data";
import { getPublicCatalog } from "@/lib/public-catalog";

export async function GET(request: Request) {
  try {
    await requireRole(["superadmin"]);
    const url = new URL(request.url);
    const location = url.searchParams.get("location") || "";
    const mediumType = url.searchParams.get("mediumType") || "";
    const mediaType = url.searchParams.get("mediaType") || "";
    const partnerId = url.searchParams.get("partnerId") || "";
    const assignedOnly = url.searchParams.get("assigned") === "1";
    const page = Math.max(1, Number(url.searchParams.get("page") || 1));
    const pageSize = Math.min(50, Math.max(1, Number(url.searchParams.get("pageSize") || 10)));

    const [rules, partners, masters, catalog] = await Promise.all([
      db.partnerCommissionRule.findMany({ orderBy: { createdAt: "desc" } }),
      db.serviceProvider.findMany({ select: { id: true, companyName: true, partnerCode: true }, orderBy: { companyName: "asc" } }),
      getMasterDropdowns({ groups: ["state", "city", "commission_type"] }),
      getPublicCatalog(),
    ]);

    const filtered = rules.filter((rule) => {
      const ids = Array.isArray(rule.partnerIdsJson) ? rule.partnerIdsJson.map(String) : [];
      if (location && location !== "All Locations") {
        const label = rule.locationScope === "ALL" ? "All Locations" : rule.city || rule.state;
        if (label !== location && rule.city !== location && rule.state !== location) return false;
      }
      if (mediumType && mediumType !== "All Medium Types" && rule.mediumType !== mediumType) return false;
      if (mediaType && mediaType !== "All Media Types" && rule.mediaType !== mediaType) return false;
      if (partnerId && partnerId !== "All Partners") {
        if (assignedOnly) return rule.partnerScope !== "ALL" && ids.includes(partnerId);
        if (rule.partnerScope !== "ALL" && !ids.includes(partnerId)) return false;
      }
      return true;
    });

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    return Response.json({
      commissions: filtered.slice(start, start + pageSize).map((rule, index) => ({
        ...serializeCommission(rule),
        serial: start + index + 1,
      })),
      total,
      page,
      pageSize,
      partners,
      options: {
        states: Array.from(new Set((masters.byGroup.state || []).map((item) => item.value).filter(Boolean))),
        cities: Array.from(new Set((masters.byGroup.city || []).map((item) => item.value).filter(Boolean))),
        citiesByState: masters.citiesByState,
        commissionTypes: (masters.byGroup.commission_type || []).map((item) => ({ value: item.value, label: item.label })),
        mediumTypes: Array.from(new Set(catalog.categories.map((cat) => cat.name).filter(Boolean))),
        mediaTypes: Array.from(new Set(catalog.subcategories.map((sub) => sub.name).filter(Boolean))),
        mediaTypesByMedium: catalog.categories.reduce<Record<string, string[]>>((acc, cat) => {
          acc[cat.name] = Array.from(
            new Set(catalog.subcategories.filter((sub) => sub.categoryName === cat.name).map((sub) => sub.name).filter(Boolean))
          );
          return acc;
        }, {}),
      },
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    const admin = await requireRole(["superadmin"]);
    const body = await request.json();
    const rate = Number(body.commissionRate);
    if (!Number.isFinite(rate) || rate < 0) {
      return Response.json({ error: "Enter a valid commission rate." }, { status: 400 });
    }
    if (!body.mediumType || !body.mediaType) {
      return Response.json({ error: "Select medium type and media type." }, { status: 400 });
    }
    const locationScope = body.locationScope === "SPECIFIC" ? "SPECIFIC" : "ALL";
    if (locationScope === "SPECIFIC" && !body.city && !body.state) {
      return Response.json({ error: "Select a location." }, { status: 400 });
    }
    const partnerScope = body.partnerScope === "SELECTED" ? "SELECTED" : "ALL";
    const partnerIds = Array.isArray(body.partnerIds) ? body.partnerIds.map(String) : [];
    if (partnerScope === "SELECTED" && !partnerIds.length) {
      return Response.json({ error: "Select at least one Partner." }, { status: 400 });
    }
    const rule = await db.partnerCommissionRule.create({
      data: {
        locationScope,
        state: body.state || "",
        city: body.city || "",
        mediumType: body.mediumType,
        mediaType: body.mediaType,
        partnerScope,
        partnerIdsJson: partnerIds,
        commissionType: body.commissionType || "PERCENTAGE",
        commissionRate: new Decimal(rate),
        validFrom: body.validFrom ? new Date(body.validFrom) : null,
        validTo: body.validTo ? new Date(body.validTo) : null,
        isActive: body.isActive !== false,
      },
    });
    await logAudit({
      actorId: admin.id,
      action: "COMMISSION_RULE_CREATED",
      entityType: "PartnerCommissionRule",
      entityId: rule.id,
      detail: `${rule.mediumType} ${rule.mediaType} ${rate}`,
    });
    return Response.json({ commission: serializeCommission(rule) });
  } catch (error) {
    return jsonError(error);
  }
}
