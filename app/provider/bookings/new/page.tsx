import { ScreenPage } from "@/components/stitch/ScreenPage";
import { BookingNewScreen } from "@/components/screens/booking-new";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <BookingNewScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
