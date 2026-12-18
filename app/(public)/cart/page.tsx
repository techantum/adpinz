import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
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
  const settings = await prisma.platformSetting.findUnique({ where: { id: "default" } });
  return (
    <ScreenPage>
      <CartScreen />
      <MarketplaceHydrator gstRate={decimal(settings?.gstRate || 18)} />
    </ScreenPage>
  );
}
