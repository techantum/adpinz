import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/auth";
import { resolvePostAuthPath } from "@/lib/auth-routing";
import { findProviderBySlug } from "@/lib/provider-slug";
import { userCanAccessProvider } from "@/lib/workspace";
import { prisma } from "@/lib/prisma";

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
    if (provider.previousSlug === slug && provider.slug !== slug) {
      const rest = (publicPath || `/${slug}/dashboard`).replace(`/${slug}`, `/${provider.slug}`);
      redirect(rest);
    }
    const allowed = await userCanAccessProvider(session.user.id, provider.id);
    if (!allowed) redirect("/access-denied");
    return children;
  }

  const fallback = await prisma.serviceProvider.findFirst({
    where: {
      OR: [{ userId: session.user.id }, { memberships: { some: { userId: session.user.id, status: "ACTIVE" } } }],
    },
  });
  if (!fallback) redirect("/access-denied");
  redirect(`/${fallback.slug}/dashboard`);
}
