import { headers } from "next/headers";
import { partnerSlugFromHost } from "@/lib/portal";
import { findProviderBySlug } from "@/lib/provider-slug";
import { partnerIsPubliclyAvailable } from "@/lib/partner-access";

export async function resolveRequestPartner() {
  const headerStore = await headers();
  const slug = headerStore.get("x-adpinz-provider-slug") || partnerSlugFromHost(headerStore.get("host"));
  if (!slug) return null;
  return findProviderBySlug(slug);
}

export async function resolvePublicPartner() {
  const partner = await resolveRequestPartner();
  if (!partner) return { partner: null, state: "missing" as const };
  if (!partnerIsPubliclyAvailable(partner)) return { partner, state: "unavailable" as const };
  return { partner, state: "ready" as const };
}
