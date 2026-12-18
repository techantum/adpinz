import { ScreenPage } from "@/components/stitch/ScreenPage";
import { EnquiriesScreen } from "@/components/screens/enquiries";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <EnquiriesScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
