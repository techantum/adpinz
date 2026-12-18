import { ScreenPage } from "@/components/stitch/ScreenPage";
import { ServicesScreen } from "@/components/screens/services";
import { MarketplaceHydrator } from "@/components/marketplace/MarketplaceHydrator";

export const metadata = {
  title: "Explore Services · Adpinz",
};

export default function ServicesPage() {
  return (
    <ScreenPage>
      <ServicesScreen />
      <MarketplaceHydrator />
    </ScreenPage>
  );
}
