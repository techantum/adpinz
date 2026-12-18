import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { SelectRoleForm } from "@/components/auth/SelectRoleForm";
import { resolvePostAuthPath } from "@/lib/auth-routing";

export default async function Page() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  if (session.user.onboardingStatus === "COMPLETE") redirect(await resolvePostAuthPath(session.user.id));
  return <SelectRoleForm />;
}
