import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { hasAssignedRole } from "@/lib/guards";
import { ensurePartnerApplication, onboardingDestinationForPartner } from "@/lib/partner-onboarding";
import { PartnerOnboardingStatus } from "@/components/onboarding/PartnerOnboardingStatus";

export default async function Page() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/onboarding/status");
  if (!(await hasAssignedRole(session.user.id, ["provider"]))) redirect("/onboarding/role");
  const provider = await ensurePartnerApplication(session.user.id);
  const dest = onboardingDestinationForPartner(provider);
  if (dest.kind === "onboarding" || dest.kind === "corrections") redirect(dest.path);
  if (dest.kind === "approved-welcome") redirect("/onboarding/approved");
  if (dest.kind === "dashboard") redirect(`/${provider.slug}/dashboard`);
  return <PartnerOnboardingStatus />;
}
