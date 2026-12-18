import { ScreenPage } from "@/components/stitch/ScreenPage";
import { PartnerNewScreen } from "@/components/screens/partner-new";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <PartnerNewScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
