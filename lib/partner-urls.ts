import { partnerOrigin } from "@/lib/portal";

export function partnerPortalUrls(slug: string, host?: string | null, proto = "http") {
  const origin = partnerOrigin(slug, host || "localhost:3001", proto);
  return {
    portal: origin,
    login: `${origin}/login`,
    publicPortal: `https://${slug}.adpinz.com`,
    publicLogin: `https://${slug}.adpinz.com/login`,
  };
}
