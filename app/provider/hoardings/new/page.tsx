import { ScreenPage } from "@/components/stitch/ScreenPage";
import { HoardingNewScreen } from "@/components/screens/hoarding-new";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <HoardingNewScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
