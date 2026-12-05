import type { BsiBotDesktopApi } from "@bsibot/contracts/ipc";

export interface SettingsPort {
  getAgentDefaults: BsiBotDesktopApi["getAgentDefaults"];
  getAgentMemoryLimitPreference: BsiBotDesktopApi["getAgentMemoryLimitPreference"];
  getAnalyticsPreference: BsiBotDesktopApi["getAnalyticsPreference"];
  getAppBehaviorPreference: BsiBotDesktopApi["getAppBehaviorPreference"];
  getApprovalAutomation: BsiBotDesktopApi["getApprovalAutomation"];
  getBusyMessageModePreference: BsiBotDesktopApi["getBusyMessageModePreference"];
  getExternalLinkPreference: BsiBotDesktopApi["getExternalLinkPreference"];
  listExternalLinkBrowsers: BsiBotDesktopApi["listExternalLinkBrowsers"];
  chooseExternalLinkApp: BsiBotDesktopApi["chooseExternalLinkApp"];
  onExternalLinkFallback: BsiBotDesktopApi["onExternalLinkFallback"];
  getRemoteNetworkRoute: BsiBotDesktopApi["getRemoteNetworkRoute"];
  getRemoteSessionReusePreference: BsiBotDesktopApi["getRemoteSessionReusePreference"];
  onAgentMemoryLimitPreference: BsiBotDesktopApi["onAgentMemoryLimitPreference"];
  onAnalyticsPreference: BsiBotDesktopApi["onAnalyticsPreference"];
  onApprovalAutomation: BsiBotDesktopApi["onApprovalAutomation"];
  onOpenSettings: BsiBotDesktopApi["onOpenSettings"];
  onOpenUpdateSettings: BsiBotDesktopApi["onOpenUpdateSettings"];
  setAnalyticsPreference: BsiBotDesktopApi["setAnalyticsPreference"];
  setAppBehaviorPreference: BsiBotDesktopApi["setAppBehaviorPreference"];
  setExternalLinkPreference: BsiBotDesktopApi["setExternalLinkPreference"];
  setRemoteNetworkRoute: BsiBotDesktopApi["setRemoteNetworkRoute"];
  setRemoteSessionReusePreference: BsiBotDesktopApi["setRemoteSessionReusePreference"];
  agent: Pick<
    BsiBotDesktopApi["agent"],
    | "listAgents"
    | "updateAgent"
    | "listAgentNotificationLevels"
    | "setAgentNotificationLevel"
    | "onScopedEvent"
    | "onSyncChanged"
  >;
  dynamicIsland: Pick<
    BsiBotDesktopApi["dynamicIsland"],
    "getBuiltInDisplayGeometry" | "getPreference" | "onPreference" | "setPreference" | "setXWayland"
  >;
  notifications: Pick<BsiBotDesktopApi["notifications"], "getPreference" | "openSettings" | "setPreference" | "test">;
  update: Pick<BsiBotDesktopApi["update"], "getPreference" | "onPreference" | "setPreference">;
}

export function settingsPort(): SettingsPort {
  return window.bsibot;
}
