import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/auth";
import { resolvePostAuthPath } from "@/lib/auth-routing";
import { findProviderBySlug } from "@/lib/provider-slug";
import { usePortalPaths } from "@/lib/portal";
import { userCanAccessProvider } from "@/lib/workspace";
import { listWorkspaces } from "@/lib/workspaces";

export default async function ProviderLayout({ children }: LayoutProps<"/provider">) {
  const session = await auth();
  const headerStore = await headers();
  const host = headerStore.get("host");
  const slug = headerStore.get("x-adpinz-provider-slug");
  const publicPath = headerStore.get("x-adpinz-public-path");
  const nextPath = publicPath || (slug ? `/${slug}/dashboard` : "/provider/dashboard");

  if (!session?.user?.id) redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  if (session.user.status !== "ACTIVE") redirect("/account/status");
  if (session.user.onboardingStatus !== "COMPLETE") redirect(await resolvePostAuthPath(session.user.id, null, host));

  if (slug) {
    const provider = await findProviderBySlug(slug);
    if (!provider) redirect("/access-denied");
    const allowed = await userCanAccessProvider(session.user.id, provider.id);
    if (!allowed) redirect("/access-denied");
    if (provider.previousSlug === slug && provider.slug !== slug) {
      if (usePortalPaths) redirect(`/workspace/${provider.slug}/dashboard`);
      const rest = (publicPath || `/${slug}/dashboard`).replace(`/${slug}`, `/${provider.slug}`);
      redirect(rest);
    }
    return <div className="workspace-width">{children}</div>;
  }

  const providers = (await listWorkspaces(session.user.id, host)).filter((item) => item.roleSlug === "provider");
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
