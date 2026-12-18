import { ScreenPage } from "@/components/stitch/ScreenPage";
import { AdminCmsScreen } from "@/components/screens/admin-cms";
import { AdminHydrator } from "@/components/admin/AdminHydrator";

export default function Page() {
  return (
    <ScreenPage>
      <AdminCmsScreen />
      <AdminHydrator />
    </ScreenPage>
  );
}
