import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/auth";
import { resolvePostAuthPath } from "@/lib/auth-routing";
import { detectPortal } from "@/lib/portal";
import { prisma } from "@/lib/prisma";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { AdvertiserCampaignsScreen } from "@/components/screens/advertiser-campaigns";
import { MarketplaceHydrator } from "@/components/marketplace/MarketplaceHydrator";

export const metadata = {
  title: "Your Campaigns · Adpinz",
};

export default async function CampaignsPage() {
  const session = await auth();
  const host = (await headers()).get("host");
  if (!session?.user?.id) redirect(`/login?next=${detectPortal(host) === "customer" ? "/dashboard" : "/campaigns"}`);
  if (session.user.status !== "ACTIVE") redirect("/account/status");
  if (session.user.onboardingStatus !== "COMPLETE") redirect(await resolvePostAuthPath(session.user.id, null, host));
  const customerRole = await prisma.userRole.findFirst({
    where: { userId: session.user.id, role: { slug: { in: ["advertiser", "agency"] } } },
    select: { roleId: true },
  });
  if (!customerRole) redirect("/access-denied");
  return (
    <ScreenPage>
      <AdvertiserCampaignsScreen />
      <MarketplaceHydrator />
    </ScreenPage>
  );
}
