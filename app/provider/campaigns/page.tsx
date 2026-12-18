import { ScreenPage } from "@/components/stitch/ScreenPage";
import { CampaignsProofScreen } from "@/components/screens/campaigns-proof";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <CampaignsProofScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
