import { ScreenPage } from "@/components/stitch/ScreenPage";
import { PartnersScreen } from "@/components/screens/partners";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <PartnersScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
