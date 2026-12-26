import { ScreenPage } from "@/components/stitch/ScreenPage";
import { ServicesScreen } from "@/components/screens/services";
import { MarketplaceHydrator } from "@/components/marketplace/MarketplaceHydrator";
import { SearchResultsMount } from "@/components/marketplace/SearchResultsMount";

export const metadata = {
  title: "Explore Services · Adpinz",
};

export default function ServicesPage() {
  return (
    <ScreenPage>
      <ServicesScreen />
      <SearchResultsMount />
      <MarketplaceHydrator />
    </ScreenPage>
  );
}
