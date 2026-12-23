import { ScreenPage } from "@/components/stitch/ScreenPage";
import { ProviderDashboardScreen } from "@/components/screens/provider-dashboard";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";
import { AgentWorkspace } from "@/components/agent/AgentWorkspace";
import { auth } from "@/auth";
import { resolveWorkspaceAccess } from "@/lib/workspace";

export default async function Page() {
  const session = await auth();
  const access = session?.user?.id ? await resolveWorkspaceAccess(session.user.id, session.user.providerId) : null;
  if (access?.kind === "agent") {
    return <AgentWorkspace view="dashboard" />;
  }
  return (
    <ScreenPage>
      <ProviderDashboardScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
