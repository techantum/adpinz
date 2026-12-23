import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/auth";
import { resolvePostAuthPath } from "@/lib/auth-routing";
import { findProviderBySlug } from "@/lib/provider-slug";
import { resolvePartnerAccess } from "@/lib/partner-access";
import { detectPortal, isPartnerStaffOnlyPath, partnerOrigin, usePortalPaths } from "@/lib/portal";
import { listWorkspaces } from "@/lib/workspaces";

export default async function ProviderLayout({ children }: LayoutProps<"/provider">) {
  const session = await auth();
  const headerStore = await headers();
  const host = headerStore.get("host");
  const slug = headerStore.get("x-adpinz-provider-slug");
  const publicPath = headerStore.get("x-adpinz-public-path");
  const proto = headerStore.get("x-forwarded-proto") || (process.env.NODE_ENV === "production" ? "https" : "http");
  const nextPath = publicPath || (slug ? "/dashboard" : "/provider/dashboard");

  if (!session?.user?.id) redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  if (session.user.status !== "ACTIVE") redirect("/account/status");
  if (session.user.onboardingStatus !== "COMPLETE") redirect(await resolvePostAuthPath(session.user.id, null, host));

  if (slug) {
    const provider = await findProviderBySlug(slug);
    if (!provider) redirect("/partner-site/missing");
    if (provider.kycStatus === "SUSPENDED" || provider.onboardingStatus === "SUSPENDED" || !provider.loginEnabled) {
      redirect("/partner-site/unavailable");
    }
    if (provider.previousSlug === slug && provider.slug !== slug) {
      if (usePortalPaths) redirect(`/workspace/${provider.slug}/dashboard`);
      if (detectPortal(host) === "partner") {
        redirect(`${partnerOrigin(provider.slug, host, proto)}${(publicPath || "/dashboard").replace(`/${slug}`, "")}`);
      }
      const rest = (publicPath || `/${slug}/dashboard`).replace(`/${slug}`, `/${provider.slug}`);
      redirect(rest);
    }
    const access = await resolvePartnerAccess(session.user.id, provider.id);
    if (!access) redirect("/access-denied");
    if (access.kind === "agent" && access.relationshipStatus !== "ACTIVE") redirect("/access-denied");
    const pathname = publicPath?.split("?")[0] || "";
    if (access.kind === "agent" && isPartnerStaffOnlyPath(pathname)) redirect("/access-denied");
    return <div className="workspace-width">{children}</div>;
  }

  const providers = (await listWorkspaces(session.user.id, host)).filter(
    (item) => item.roleSlug === "provider" || item.roleSlug === "agent"
  );
  if (!providers.length) redirect("/access-denied");
  if (providers.length > 1) redirect("/select-workspace");
  const destination = new URL(providers[0].href);
  if (publicPath?.startsWith("/provider/")) {
    const requested = new URL(publicPath, destination);
    destination.pathname = destination.pathname.replace(/\/dashboard$/, requested.pathname.slice("/provider".length));
    destination.search = requested.search;
  }
  redirect(destination.href);
}
