import type { BsiBotDesktopApi } from "@bsibot/contracts/ipc";

export interface VoicePort {
  voice: BsiBotDesktopApi["voice"];
}

export function voicePort(): VoicePort {
  return window.bsibot;
}
