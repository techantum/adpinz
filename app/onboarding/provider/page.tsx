import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { resolvePostAuthPath } from "@/lib/auth-routing";

export default async function Page() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  redirect(await resolvePostAuthPath(session.user.id, "/onboarding"));
}
