import type { BsiBotDesktopApi } from "@bsibot/contracts/ipc";

export interface AgentDockPort {
  agentDock: BsiBotDesktopApi["agentDock"];
  agent: Pick<BsiBotDesktopApi["agent"], "respondToBrowserSecret">;
}

export function agentDockPort(): AgentDockPort {
  return window.bsibot;
}
