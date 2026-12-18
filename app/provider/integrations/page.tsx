import { ScreenPage } from "@/components/stitch/ScreenPage";
import { IntegrationsScreen } from "@/components/screens/integrations";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <IntegrationsScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
