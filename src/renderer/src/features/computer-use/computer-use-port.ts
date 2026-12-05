import type { BsiBotDesktopApi } from "@bsibot/contracts/ipc";

export interface ComputerUsePort {
  computerUse: BsiBotDesktopApi["computerUse"];
  remoteDesktop: Pick<BsiBotDesktopApi["remoteDesktop"], "checkSetup">;
  update: Pick<BsiBotDesktopApi["update"], "getStatus" | "restartWhenIdle">;
}

export function computerUsePort(): ComputerUsePort {
  return window.bsibot;
}
