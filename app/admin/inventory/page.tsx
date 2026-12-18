import { ScreenPage } from "@/components/stitch/ScreenPage";
import { AdminInventoryScreen } from "@/components/screens/admin-inventory";
import { AdminHydrator } from "@/components/admin/AdminHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <AdminInventoryScreen />
      <AdminHydrator />
    </ScreenPage>
  );
}
