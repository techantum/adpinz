import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { MasterEditScreen } from "@/components/screens/master-edit";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const record = await db.masterDropdown.findUnique({ where: { id } });
  if (!record) notFound();
  return (
    <ScreenPage>
      <MasterEditScreen />
      <ProviderHydrator recordId={id} />
    </ScreenPage>
  );
}
