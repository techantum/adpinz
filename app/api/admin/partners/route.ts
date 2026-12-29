import { db } from "@/lib/db";
import { jsonError, requireRole } from "@/lib/guards";
import { nextPartnerCode } from "@/lib/codes";
import { INDIAN_STATES, PARTNER_SERVICES, PARTNER_TYPES, STATE_CITIES, partnerEnabled, servicesFromValue } from "@/lib/partner-catalog";
import { createManagedPartner, serializePartner } from "@/lib/partner-admin";

export async function GET(request: Request) {
  try {
    await requireRole(["superadmin"]);
    const url = new URL(request.url);
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const state = url.searchParams.get("state") || "";
    const city = url.searchParams.get("city") || url.searchParams.get("location") || "";
    const service = url.searchParams.get("service") || url.searchParams.get("category") || "";
    const partnerType = url.searchParams.get("partnerType") || "";
    const status = url.searchParams.get("status") || "";
    const page = Math.max(1, Number(url.searchParams.get("page") || 1));
    const pageSize = Math.min(50, Math.max(1, Number(url.searchParams.get("pageSize") || 10)));

    const providers = await db.serviceProvider.findMany({
      include: { user: true },
      orderBy: { partnerCode: "asc" },
    });

    const filtered = providers.filter((provider) => {
      const services = servicesFromValue(provider.servicesJson, provider.primaryCategory);
      const haystack = [provider.companyName, provider.partnerCode, provider.user.email, provider.user.phone, provider.contactName]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (q && !haystack.includes(q)) return false;
      if (state && provider.state !== state) return false;
      if (city && provider.city !== city) return false;
      if (service && !services.includes(service) && !provider.primaryCategory.toLowerCase().includes(service.toLowerCase())) return false;
      if (partnerType && provider.partnerType !== partnerType) return false;
      const enabled = partnerEnabled(provider.kycStatus, provider.loginEnabled, provider.isDraft);
      if ((status === "Enabled" || status === "Active") && !enabled) return false;
      if ((status === "Disabled" || status === "Inactive") && enabled) return false;
      if (status === "Draft" && !provider.isDraft) return false;
      return true;
    });

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const rows = filtered.slice(start, start + pageSize).map((provider, index) => ({
      ...serializePartner(provider),
      serial: start + index + 1,
    }));

    const cities = Array.from(new Set(providers.map((provider) => provider.city).filter(Boolean))).sort();
    const states = Array.from(new Set([...INDIAN_STATES, ...providers.map((provider) => provider.state).filter(Boolean)])).sort();

    return Response.json({
      partners: rows,
      total,
      page,
      pageSize,
      nextPartnerCode: await nextPartnerCode(),
      filters: {
        states,
        cities,
        citiesByState: STATE_CITIES,
        services: PARTNER_SERVICES,
        partnerTypes: Array.from(new Set([...PARTNER_TYPES, ...providers.map((provider) => provider.partnerType).filter(Boolean)])),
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
    const partner = await createManagedPartner(admin.id, body);
    return Response.json({ partner, id: partner.id });
  } catch (error) {
    return jsonError(error);
  }
}
