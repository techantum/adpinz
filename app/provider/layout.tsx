import { redirect } from "next/navigation";
import { cookies, headers } from "next/headers";
import { auth } from "@/auth";
import { resolvePostAuthPath } from "@/lib/auth-routing";
import { findProviderBySlug } from "@/lib/provider-slug";
import { findAgentBySlug } from "@/lib/agent-slug";
import { resolvePartnerAccess } from "@/lib/partner-access";
import { isPartnerStaffOnlyPath, partnerOrigin } from "@/lib/portal";
import { listWorkspaces } from "@/lib/workspaces";
import { AGENT_ENTRY_COOKIE, WORKSPACE_COOKIE } from "@/lib/workspace";
import { db } from "@/lib/db";
import { isPartnerAuthorized, isPartnerSuspendedOrInactive, onboardingDestinationForPartner } from "@/lib/partner-onboarding";
import { portalOrigin } from "@/lib/portal";

export default async function ProviderLayout({ children }: LayoutProps<"/provider">) {
  const session = await auth();
  const headerStore = await headers();
  const host = headerStore.get("host");
  const slug = headerStore.get("x-adpinz-provider-slug");
  const publicPath = headerStore.get("x-adpinz-public-path");
  const proto = headerStore.get("x-forwarded-proto") || (process.env.NODE_ENV === "production" ? "https" : "http");
  const nextPath = publicPath || (slug ? `/${slug}/dashboard` : "/provider/dashboard");

  if (!session?.user?.id) {
    if (slug) {
      const agent = await findAgentBySlug(slug);
      if (agent) {
        const entry = (await cookies()).get(AGENT_ENTRY_COOKIE)?.value;
        if (entry) redirect(`/${entry}/login?next=${encodeURIComponent(nextPath)}`);
        redirect("/access-denied?reason=agent-entry");
      }
      redirect(`/${slug}/login?next=${encodeURIComponent(nextPath)}`);
    }
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }
  if (session.user.status !== "ACTIVE") redirect("/account/status");
  if (session.user.onboardingStatus !== "COMPLETE") redirect(await resolvePostAuthPath(session.user.id, publicPath, host));

  if (slug) {
    const agent = await findAgentBySlug(slug);
    if (agent) {
      if (agent.userId !== session.user.id) redirect("/access-denied");
      if (agent.previousSlug === slug && agent.slug !== slug) {
        redirect(`${partnerOrigin(agent.slug, host, proto)}${(publicPath || "/dashboard").replace(`/${slug}`, "")}`);
      }
      const cookieStore = await cookies();
      const selectedId = cookieStore.get(WORKSPACE_COOKIE)?.value;
      const relationships = await db.partnerAgentRelationship.findMany({
        where: { agentId: agent.id, status: "ACTIVE", loginEnabled: true },
        include: { partner: true },
        orderBy: { invitedAt: "asc" },
      });
      const selected = relationships.find((item) => item.partnerId === selectedId) || relationships[0];
      if (!selected) redirect("/access-denied?reason=partner");
      if (!isPartnerAuthorized(selected.partner) || isPartnerSuspendedOrInactive(selected.partner)) {
        redirect("/partner-site/unavailable");
      }
      const pathname = publicPath?.split("?")[0] || "";
      if (isPartnerStaffOnlyPath(pathname)) redirect("/access-denied");
      return <div className="workspace-width">{children}</div>;
    }

    const provider = await findProviderBySlug(slug);
    if (!provider) redirect("/partner-site/missing");
    if (isPartnerSuspendedOrInactive(provider) || provider.kycStatus === "SUSPENDED" || provider.onboardingStatus === "SUSPENDED" || !provider.loginEnabled) {
      redirect("/partner-site/unavailable");
    }
    if (provider.previousSlug === slug && provider.slug !== slug) {
      redirect(`${partnerOrigin(provider.slug, host, proto)}${(publicPath || "/dashboard").replace(`/${slug}`, "")}`);
    }
    const access = await resolvePartnerAccess(session.user.id, provider.id);
    if (!access) redirect("/access-denied?reason=partner");
    if (access.kind === "staff" && !isPartnerAuthorized(provider)) {
      const dest = onboardingDestinationForPartner(provider);
      redirect(`${portalOrigin("partner", host || "localhost:3000", proto)}${dest.path}`);
    }
    if (access.kind === "agent" && !isPartnerAuthorized(provider)) {
      redirect("/partner-site/unavailable");
    }
    if (access.kind === "agent") {
      if (access.relationshipStatus !== "ACTIVE" || !access.loginEnabled || !session.user.id) redirect("/access-denied?reason=partner");
      const agentRecord = await db.agent.findUnique({ where: { userId: session.user.id } });
      if (agentRecord?.slug) redirect(`${partnerOrigin(agentRecord.slug, host, proto)}/dashboard`);
    }
    const pathname = publicPath?.split("?")[0] || "";
    if (access.kind === "agent" && isPartnerStaffOnlyPath(pathname)) redirect("/access-denied");
    return <div className="workspace-width">{children}</div>;
  }

  const providers = (await listWorkspaces(session.user.id, host)).filter(
    (item) => item.roleSlug === "provider" || item.roleSlug === "agent"
  );
  if (!providers.length) redirect("/access-denied");
  if (providers.length > 1) redirect("/select-workspace");
  redirect(providers[0].href);
}
