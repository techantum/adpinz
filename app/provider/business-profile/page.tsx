import { PartnerChrome } from "@/components/portal/PartnerChrome";
import { PartnerBusinessProfileManager } from "@/components/provider/PartnerBusinessProfileManager";

export default function Page() {
  return (
    <PartnerChrome title="Business Profile" subtitle="Update public details, request sensitive changes, and expand authorized services.">
      <PartnerBusinessProfileManager />
    </PartnerChrome>
  );
}
