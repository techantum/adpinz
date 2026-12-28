import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { decimal } from "@/lib/format";
import { ScreenPage } from "@/components/stitch/ScreenPage";
import { CartScreen } from "@/components/screens/cart";
import { MarketplaceHydrator } from "@/components/marketplace/MarketplaceHydrator";

export const metadata = {
  title: "Campaign Cart · Adpinz",
};

export default async function CartPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/cart");
  const settings = await db.platformSetting.findUnique({ where: { id: "default" } });
  return (
    <ScreenPage>
      <CartScreen />
      <MarketplaceHydrator gstRate={decimal(settings?.gstRate || 18)} />
    </ScreenPage>
  );
}
