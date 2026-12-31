import { ScreenPage } from "@/components/stitch/ScreenPage";
import { AdminDashboardScreen } from "@/components/screens/admin-dashboard";
import { AdminHydrator } from "@/components/admin/AdminHydrator";
import { AdminOnboardingQueue } from "@/components/admin/AdminOnboardingQueue";

export default function Page() {
  return (
    <ScreenPage>
      <AdminOnboardingQueue />
      <AdminDashboardScreen />
      <AdminHydrator />
    </ScreenPage>
  );
}
