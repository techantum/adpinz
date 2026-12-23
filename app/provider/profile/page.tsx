import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { resolveWorkspaceAccess } from "@/lib/workspace";
import { AgentWorkspace } from "@/components/agent/AgentWorkspace";

export default async function Page() {
  const session = await auth();
  const access = session?.user?.id ? await resolveWorkspaceAccess(session.user.id, session.user.providerId) : null;
  if (access?.kind === "agent") return <AgentWorkspace view="profile" />;
  redirect("/business-profile");
}
