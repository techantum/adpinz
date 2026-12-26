import { SubcategoryForm } from "@/components/admin/category/SubcategoryForm";

export default async function Page({ searchParams }: { searchParams: Promise<{ categoryId?: string }> }) {
  const { categoryId } = await searchParams;
  return <SubcategoryForm presetCategoryId={categoryId} />;
}
