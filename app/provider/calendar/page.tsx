import { ScreenPage } from "@/components/stitch/ScreenPage";
import { CalendarScreen } from "@/components/screens/calendar";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <CalendarScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
