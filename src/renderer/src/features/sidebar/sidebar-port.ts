import type { BsiBotDesktopApi } from "@bsibot/contracts/ipc";

export interface SidebarPort {
  agent: Pick<
    BsiBotDesktopApi["agent"],
    "getSidebarLayout" | "mutateSidebarLayout" | "getSidebarPins" | "setSidebarPins" | "seedSidebarPins"
  >;
  storage: Pick<BsiBotDesktopApi["storage"], "getDisk" | "getMachineMetrics">;
  hostAdmin: Pick<BsiBotDesktopApi["hostAdmin"], "getMachineAlerts">;
}

export type SidebarCardsPort = Pick<SidebarPort, "storage" | "hostAdmin">;

export function sidebarPort(): SidebarPort {
  return window.bsibot;
}
