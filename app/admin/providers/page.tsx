import { ScreenPage } from "@/components/stitch/ScreenPage";
import { AdminProvidersScreen } from "@/components/screens/admin-providers";
import { AdminHydrator } from "@/components/admin/AdminHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <AdminProvidersScreen />
      <AdminHydrator />
    </ScreenPage>
  );
}
