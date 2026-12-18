import { ScreenPage } from "@/components/stitch/ScreenPage";
import { ProviderDashboardScreen } from "@/components/screens/provider-dashboard";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <ProviderDashboardScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
