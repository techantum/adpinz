import { ScreenPage } from "@/components/stitch/ScreenPage";
import { ServicesScreen } from "@/components/screens/services";
import { MarketplaceHydrator } from "@/components/marketplace/MarketplaceHydrator";
import { SearchResultsMount } from "@/components/marketplace/SearchResultsMount";
import { resolvePublicPartner } from "@/lib/partner-context";
import { PartnerUnavailable } from "@/components/partner/PartnerSiteShell";

export default async function PartnerListingsPage() {
  const scoped = await resolvePublicPartner();
  if (scoped.state === "agent") {
    return <PartnerUnavailable title="Agent workspace" message="Please access your Agent account through your Partner's login page." />;
  }
  if (scoped.state !== "ready") {
    return (
      <PartnerUnavailable
        title={scoped.state === "missing" ? "Partner workspace not found" : "Partner workspace unavailable"}
        message="Listings for this Partner site are not available."
      />
    );
  }
  return (
    <ScreenPage>
      <ServicesScreen />
      <SearchResultsMount />
      <MarketplaceHydrator />
    </ScreenPage>
  );
}
