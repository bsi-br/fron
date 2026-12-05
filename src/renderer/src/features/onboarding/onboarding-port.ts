import type { BsiBotDesktopApi } from "@bsibot/contracts/ipc";

export interface OnboardingPort {
  getSetupState: BsiBotDesktopApi["getSetupState"];
  saveSetup: BsiBotDesktopApi["saveSetup"];
  onSetupState: BsiBotDesktopApi["onSetupState"];
  servers: Pick<BsiBotDesktopApi["servers"], "previewInvite">;
  openUrl: BsiBotDesktopApi["openUrl"];
  getAnalyticsDefault: BsiBotDesktopApi["getAnalyticsDefault"];
}

export function onboardingPort(): OnboardingPort {
  return window.bsibot;
}
