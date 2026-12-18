import { ScreenPage } from "@/components/stitch/ScreenPage";
import { SiteProofScreen } from "@/components/screens/site-proof";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <SiteProofScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
