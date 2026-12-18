import { ScreenPage } from "@/components/stitch/ScreenPage";
import { ReportsScreen } from "@/components/screens/reports";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <ReportsScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
