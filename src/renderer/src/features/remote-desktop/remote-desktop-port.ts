import type { BsiBotDesktopApi } from "@bsibot/contracts/ipc";

export interface RemoteDesktopPort {
  remoteDesktop: Pick<
    BsiBotDesktopApi["remoteDesktop"],
    "connect" | "disconnect" | "list" | "onEvent" | "selectDisplay"
  >;
}

export function remoteDesktopPort(): RemoteDesktopPort {
  return window.bsibot;
}
