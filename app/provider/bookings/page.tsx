import { ScreenPage } from "@/components/stitch/ScreenPage";
import { BookingsScreen } from "@/components/screens/bookings";
import { ProviderHydrator } from "@/components/provider/ProviderHydrator";
import { AgentWorkspace } from "@/components/agent/AgentWorkspace";
import { auth } from "@/auth";
import { resolveWorkspaceAccess } from "@/lib/workspace";

export default async function Page() {
  const session = await auth();
  const access = session?.user?.id ? await resolveWorkspaceAccess(session.user.id, session.user.providerId) : null;
  if (access?.kind === "agent") return <AgentWorkspace view="bookings" />;
  return (
    <ScreenPage>
      <BookingsScreen />
      <ProviderHydrator />
    </ScreenPage>
  );
}
