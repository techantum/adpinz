import { cookies } from "next/headers";
import { auth } from "@/auth";
import { resolvePostAuthPath } from "@/lib/auth-routing";
import { workspaceSlugFromPath } from "@/lib/portal";
import { findProviderBySlug } from "@/lib/provider-slug";
import { db } from "@/lib/db";
import { AGENT_ENTRY_COOKIE, WORKSPACE_COOKIE, WORKSPACE_SLUG_COOKIE } from "@/lib/workspace";

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const url = new URL(request.url);
  const next = url.searchParams.get("next");
  const referer = request.headers.get("referer");
  let contextualNext = next;
  if (!contextualNext && referer) {
    try {
      contextualNext = new URL(referer).pathname;
    } catch {
      contextualNext = next;
    }
  }
  const href = await resolvePostAuthPath(session.user.id, contextualNext, request.headers.get("host"));
  const slug = workspaceSlugFromPath(contextualNext || "");
  if (slug) {
    const partner = await findProviderBySlug(slug);
    const store = await cookies();
    if (partner) {
      store.set(AGENT_ENTRY_COOKIE, partner.slug, { path: "/", sameSite: "lax" });
      store.set(WORKSPACE_COOKIE, partner.id, { path: "/", sameSite: "lax" });
      const agent = await db.agent.findUnique({ where: { userId: session.user.id } });
      store.set(WORKSPACE_SLUG_COOKIE, agent?.slug || partner.slug, { path: "/", sameSite: "lax" });
    }
  }
  return Response.json({ href });
}
