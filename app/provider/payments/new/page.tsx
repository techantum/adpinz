import { ScreenPage } from "@/components/stitch/ScreenPage";
import { PaymentNewScreen } from "@/components/screens/payment-new";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <PaymentNewScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
