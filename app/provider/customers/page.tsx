import { ScreenPage } from "@/components/stitch/ScreenPage";
import { CustomersScreen } from "@/components/screens/customers";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <CustomersScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
