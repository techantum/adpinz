import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ProviderOnboardingForm } from "@/components/auth/OnboardingForm";
import { prisma } from "@/lib/prisma";

export default async function Page() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const categories = await prisma.serviceCategory.findMany({
    where: { isActive: true },
    orderBy: { displayOrder: "asc" },
    include: {
      genres: {
        where: { isActive: true, providerEnabled: true },
        orderBy: { name: "asc" },
      },
    },
  });
  const options = categories.flatMap((category) => {
    const genres = [...category.genres].sort((left, right) => {
      if (left.name === category.name) return -1;
      if (right.name === category.name) return 1;
      return left.name.localeCompare(right.name);
    });
    if (!genres.length) return [{ value: category.name, group: category.name }];
    return genres.map((genre) => ({ value: genre.name, group: category.name }));
  });
  return <ProviderOnboardingForm email={session.user.email || ""} categories={options} />;
}
