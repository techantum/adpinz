import { partnerOrigin } from "@/lib/portal";

export function partnerPortalUrls(slug: string, host?: string | null, proto = "http") {
  const origin = partnerOrigin(slug, host || "localhost:3001", proto);
  return {
    portal: origin,
    login: `${origin}/login`,
    dashboard: `${origin}/dashboard`,
    publicPortal: `https://partner.adpinz.com/${slug}`,
    publicLogin: `https://partner.adpinz.com/${slug}/login`,
    publicDashboard: `https://partner.adpinz.com/${slug}/dashboard`,
  };
}
