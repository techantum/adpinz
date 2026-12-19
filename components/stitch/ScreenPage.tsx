import { HydrationGate } from "./HydrationGate";
import { ProfileMenu } from "./ProfileMenu";
import { StitchPageScripts } from "./StitchPageScripts";
import { StitchRuntime } from "./StitchRuntime";

export function ScreenPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <HydrationGate />
      <StitchRuntime />
      <StitchPageScripts />
      <ProfileMenu />
    </>
  );
}
