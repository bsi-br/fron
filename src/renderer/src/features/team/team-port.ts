import type { BsiBotDesktopApi } from "@bsibot/contracts/ipc";

export interface TeamPort {
  servers: Pick<BsiBotDesktopApi["servers"], "onPresence" | "setTyping">;
}

export function teamPort(): TeamPort {
  return window.bsibot;
}
