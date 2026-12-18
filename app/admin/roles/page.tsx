import { ScreenPage } from "@/components/stitch/ScreenPage";
import { AdminRolesScreen } from "@/components/screens/admin-roles";
import { AdminHydrator } from "@/components/admin/AdminHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <AdminRolesScreen />
      <AdminHydrator />
    </ScreenPage>
  );
}
