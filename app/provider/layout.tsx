import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { resolvePostAuthPath } from "@/lib/auth-routing";

export default async function ProviderLayout({ children }: LayoutProps<"/provider">) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/provider/dashboard");
  if (session.user.status !== "ACTIVE") redirect("/account/status");
  if (session.user.onboardingStatus !== "COMPLETE") redirect(await resolvePostAuthPath(session.user.id));
  if (session.user.roleSlug !== "provider") redirect(await resolvePostAuthPath(session.user.id));
  return children;
}
