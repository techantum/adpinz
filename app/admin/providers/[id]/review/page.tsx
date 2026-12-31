import { ScreenPage } from "@/components/stitch/ScreenPage";
import { PartnerApplicationReview } from "@/components/admin/partner/PartnerApplicationReview";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <ScreenPage>
      <PartnerApplicationReview partnerId={id} />
    </ScreenPage>
  );
}
