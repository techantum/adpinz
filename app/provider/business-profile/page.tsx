import { ScreenPage } from "@/components/stitch/ScreenPage";
import { BusinessProfileScreen } from "@/components/screens/business-profile";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <BusinessProfileScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
