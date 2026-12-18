import { ScreenPage } from "@/components/stitch/ScreenPage";
import { AdminSettingsScreen } from "@/components/screens/admin-settings";
import { AdminHydrator } from "@/components/admin/AdminHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <AdminSettingsScreen />
      <AdminHydrator />
    </ScreenPage>
  );
}
