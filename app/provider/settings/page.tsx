import { ScreenPage } from "@/components/stitch/ScreenPage";
import { SettingsScreen } from "@/components/screens/settings";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <SettingsScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
