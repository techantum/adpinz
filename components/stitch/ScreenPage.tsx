import { HydrationGate } from "./HydrationGate";
import { StitchPageScripts } from "./StitchPageScripts";
import { StitchRuntime } from "./StitchRuntime";

export function ScreenPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <HydrationGate />
      <StitchRuntime />
      <StitchPageScripts />
    </>
  );
}
