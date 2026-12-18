import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { CustomerOnboardingForm } from "@/components/auth/OnboardingForm";

export default async function Page() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  return <CustomerOnboardingForm email={session.user.email || ""} />;
}
