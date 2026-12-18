import { ScreenPage } from "@/components/stitch/ScreenPage";
import { HoardingsListScreen } from "@/components/screens/hoardings-list";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <HoardingsListScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
