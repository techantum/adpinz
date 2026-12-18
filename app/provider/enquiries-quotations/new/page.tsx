import { ScreenPage } from "@/components/stitch/ScreenPage";
import { QuotationNewScreen } from "@/components/screens/quotation-new";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <QuotationNewScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
