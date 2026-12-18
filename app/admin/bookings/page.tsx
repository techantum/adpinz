import { ScreenPage } from "@/components/stitch/ScreenPage";
import { AdminBookingsScreen } from "@/components/screens/admin-bookings";
import { AdminHydrator } from "@/components/admin/AdminHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <AdminBookingsScreen />
      <AdminHydrator />
    </ScreenPage>
  );
}
