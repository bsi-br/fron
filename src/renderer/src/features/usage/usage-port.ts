import type { BsiBotDesktopApi } from "@bsibot/contracts/ipc";

export interface UsagePort {
  agent: Pick<BsiBotDesktopApi["agent"], "getHostAnalytics" | "listAgents" | "onScopedEvent">;
  servers: Pick<BsiBotDesktopApi["servers"], "onEvent">;
}

export function usagePort(): UsagePort {
  return window.bsibot;
}
