import { ScreenPage } from "@/components/stitch/ScreenPage";
import { AdminDashboardScreen } from "@/components/screens/admin-dashboard";
import { AdminHydrator } from "@/components/admin/AdminHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <AdminDashboardScreen />
      <AdminHydrator />
    </ScreenPage>
  );
}
