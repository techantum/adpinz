"use client";

import { useParams } from "next/navigation";
import { PartnerForm } from "@/components/admin/partner/PartnerForm";

export default function AdminEditPartnerPage() {
  const params = useParams<{ id: string }>();
  return <PartnerForm partnerId={params.id} />;
}
