import { ScreenPage } from "@/components/stitch/ScreenPage";
import { CustomerNewScreen } from "@/components/screens/customer-new";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <CustomerNewScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
