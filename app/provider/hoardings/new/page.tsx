import { ScreenPage } from "@/components/stitch/ScreenPage";
import { HoardingNewScreen } from "@/components/screens/hoarding-new";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";
import { DynamicListingForm } from "@/components/provider/DynamicListingForm";
import { prisma } from "@/lib/prisma";
import { ensureCatalogMasters } from "@/lib/catalog-bootstrap";

export default async function Page({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  if (service) {
    await ensureCatalogMasters();
    const subcategory = await prisma.subcategory.findFirst({
      where: { name: service, usesDynamicListingForm: true },
    });
    if (subcategory) return <DynamicListingForm serviceName={service} />;
  }
  return (
    <ScreenPage>
      <HoardingNewScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
