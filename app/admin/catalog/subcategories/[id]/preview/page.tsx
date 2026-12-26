import { SubcategoryPreview } from "@/components/admin/category/SubcategoryPreview";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SubcategoryPreview subcategoryId={id} />;
}
