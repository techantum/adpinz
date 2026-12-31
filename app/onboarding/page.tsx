import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { ensurePartnerApplication, isPartnerAuthorized, onboardingDestinationForPartner } from "@/lib/partner-onboarding";
import { PartnerOnboardingWizard } from "@/components/onboarding/PartnerOnboardingWizard";
import { hasAssignedRole } from "@/lib/guards";

export default async function Page() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/onboarding");
  if (!(await hasAssignedRole(session.user.id, ["provider"]))) redirect("/onboarding/role");
  const provider = await ensurePartnerApplication(session.user.id);
  const dest = onboardingDestinationForPartner(provider);
  if (dest.kind === "status") redirect("/onboarding/status");
  if (dest.kind === "approved-welcome") redirect("/onboarding/approved");
  if (dest.kind === "dashboard" && isPartnerAuthorized(provider)) redirect(`/${provider.slug}/dashboard`);
  const user = await db.user.findUnique({ where: { id: session.user.id } });
  if (!user) redirect("/login");
  return <PartnerOnboardingWizard />;
}
