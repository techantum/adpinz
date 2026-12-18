import { ScreenPage } from "@/components/stitch/ScreenPage";
import { PaymentsScreen } from "@/components/screens/payments";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <PaymentsScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
