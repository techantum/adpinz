import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { requireWorkspaceProviderId } from "@/lib/workspace";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { HoardingEditScreen } from "@/components/screens/hoarding-edit";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  const providerId = session?.user?.id
    ? await requireWorkspaceProviderId(session.user.id, session.user.providerId)
    : null;
  const record = await prisma.mediaListing.findFirst({
    where: { id, providerId: providerId || "" },
  });
  if (!record) notFound();
  return (
    <ScreenPage>
      <HoardingEditScreen />
      <ProviderHydrator recordId={id} />
    </ScreenPage>
  );
}
