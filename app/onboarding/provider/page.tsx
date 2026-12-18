import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ProviderOnboardingForm } from "@/components/auth/OnboardingForm";
import { prisma } from "@/lib/prisma";

export default async function Page() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const categories = await prisma.serviceCategory.findMany({ where: { isActive: true }, orderBy: { displayOrder: "asc" } });
  return <ProviderOnboardingForm email={session.user.email || ""} categories={categories.map((item) => item.name)} />;
}
