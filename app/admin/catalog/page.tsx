import { ScreenPage } from "@/components/stitch/ScreenPage";
import { AdminCatalogScreen } from "@/components/screens/admin-catalog";
import { AdminHydrator } from "@/components/admin/AdminHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <AdminCatalogScreen />
      <AdminHydrator />
    </ScreenPage>
  );
}
