import { ScreenPage } from "@/components/stitch/ScreenPage";
import { MasterNewScreen } from "@/components/screens/master-new";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <MasterNewScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
