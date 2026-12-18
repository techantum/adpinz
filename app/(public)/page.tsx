import { ScreenPage } from "@/components/stitch/ScreenPage";
import { HomeScreen } from "@/components/screens/home";
import { MarketplaceHydrator } from "@/components/marketplace/MarketplaceHydrator";

export async function generateMetadata() {
  return {
    title: "Adpinz — Indoor, Outdoor & Digital Advertising Marketplace",
    description: "Discover and book verified media inventory across India.",
  };
}

export default function HomePage() {
  return (
    <ScreenPage>
      <HomeScreen />
      <MarketplaceHydrator />
    </ScreenPage>
  );
}
