import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { hasAssignedRole } from "@/lib/guards";
import { ensurePartnerApplication, isPartnerAuthorized } from "@/lib/partner-onboarding";
import { PartnerApprovalSuccess } from "@/components/onboarding/PartnerApprovalSuccess";

export default async function Page() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/onboarding/approved");
  if (!(await hasAssignedRole(session.user.id, ["provider"]))) redirect("/onboarding/role");
  const provider = await ensurePartnerApplication(session.user.id);
  if (!isPartnerAuthorized(provider)) redirect("/onboarding");
  if (provider.approvalWelcomeSeenAt) redirect(`/${provider.slug}/dashboard`);
  return <PartnerApprovalSuccess companyName={provider.companyName} slug={provider.slug} />;
}
