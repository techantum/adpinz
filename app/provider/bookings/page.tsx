import { ScreenPage } from "@/components/stitch/ScreenPage";
import { BookingsScreen } from "@/components/screens/bookings";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <BookingsScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
