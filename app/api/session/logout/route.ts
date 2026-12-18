import { auth, signOut } from "@/auth";
import { clearStepUp } from "@/lib/step-up";

export async function POST() {
  const session = await auth();
  if (session?.user?.id) await clearStepUp(session.user.id);
  await signOut({ redirect: false });
  return Response.json({ ok: true, href: "/login" });
}
