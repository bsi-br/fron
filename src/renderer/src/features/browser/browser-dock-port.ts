import type { BsiBotDesktopApi } from "@bsibot/contracts/ipc";

export interface BrowserDockPort {
  agent: Pick<BsiBotDesktopApi["agent"], "respondToBrowserSecret">;
  browserDock: Pick<
    BsiBotDesktopApi["browserDock"],
    "getPresentation" | "onPresentation" | "performAction" | "setFrame"
  >;
}

export function browserDockPort(): BrowserDockPort {
  return window.bsibot;
}
