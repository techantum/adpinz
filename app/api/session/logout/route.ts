import { cookies, headers } from "next/headers";
import { auth, signOut } from "@/auth";
import { clearStepUp } from "@/lib/step-up";
import { detectPortal, workspaceSlugFromPath } from "@/lib/portal";
import { findAgentBySlug } from "@/lib/agent-slug";
import { findProviderBySlug } from "@/lib/provider-slug";
import { AGENT_ENTRY_COOKIE, WORKSPACE_SLUG_COOKIE } from "@/lib/workspace";

async function partnerLoginHref() {
  const headerStore = await headers();
  const cookieStore = await cookies();
  const entry = cookieStore.get(AGENT_ENTRY_COOKIE)?.value;
  if (entry) {
    const partner = await findProviderBySlug(entry);
    if (partner) return `/${partner.slug}/login`;
  }

  let slug = cookieStore.get(WORKSPACE_SLUG_COOKIE)?.value || null;
  const referer = headerStore.get("referer");
  if (!slug && referer) {
    try {
      slug = workspaceSlugFromPath(new URL(referer).pathname);
    } catch {
      slug = null;
    }
  }
  if (slug) {
    const partner = await findProviderBySlug(slug);
    if (partner) return `/${partner.slug}/login`;
    const agent = await findAgentBySlug(slug);
    if (agent) return "/access-denied?reason=agent-entry";
  }
  return "/access-denied?reason=partner";
}

export async function POST() {
  const session = await auth();
  if (session?.user?.id) await clearStepUp(session.user.id);
  const host = (await headers()).get("host");
  const portal = detectPortal(host);
  let href = "/login";
  if (portal === "partner") href = await partnerLoginHref();
  await signOut({ redirect: false });
  return Response.json({ ok: true, href });
}
