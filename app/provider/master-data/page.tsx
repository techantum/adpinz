import { ScreenPage } from "@/components/stitch/ScreenPage";
import { MasterDataScreen } from "@/components/screens/master-data";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <MasterDataScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
