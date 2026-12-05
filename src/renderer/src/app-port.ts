import type { BsiBotDesktopApi } from "@bsibot/contracts/ipc";
import type { CompanySignInCalls } from "./features/servers/ServerCompanySignInSection";

export interface AppPort {
  getAppInfo: BsiBotDesktopApi["getAppInfo"];
  getAppAppearancePreference: BsiBotDesktopApi["getAppAppearancePreference"];
  getAppInterfaceSizePreference: BsiBotDesktopApi["getAppInterfaceSizePreference"];
  getAppLanguagePreference: BsiBotDesktopApi["getAppLanguagePreference"];
  getAppLogoColorPreference: BsiBotDesktopApi["getAppLogoColorPreference"];
  listInstalledFonts: BsiBotDesktopApi["listInstalledFonts"];
  onAppAppearancePreference: BsiBotDesktopApi["onAppAppearancePreference"];
  onAppInterfaceSizePreference: BsiBotDesktopApi["onAppInterfaceSizePreference"];
  onAppLanguagePreference: BsiBotDesktopApi["onAppLanguagePreference"];
  onAppLogoColorPreference: BsiBotDesktopApi["onAppLogoColorPreference"];
  openExternal: BsiBotDesktopApi["openExternal"];
  getSentMessageStats: BsiBotDesktopApi["getSentMessageStats"];
  reportRendererTiming: BsiBotDesktopApi["reportRendererTiming"];
  openUrl: BsiBotDesktopApi["openUrl"];
  openChatWindow: BsiBotDesktopApi["openChatWindow"];
  getChatWindows: BsiBotDesktopApi["getChatWindows"];
  onChatWindows: BsiBotDesktopApi["onChatWindows"];
  onQuitShortcutHint: BsiBotDesktopApi["onQuitShortcutHint"];
  setAppAppearancePreference: BsiBotDesktopApi["setAppAppearancePreference"];
  setAppInterfaceSizePreference: BsiBotDesktopApi["setAppInterfaceSizePreference"];
  setAppLanguagePreference: BsiBotDesktopApi["setAppLanguagePreference"];
  setAppLogoColorPreference: BsiBotDesktopApi["setAppLogoColorPreference"];
  agent: Pick<
    BsiBotDesktopApi["agent"],
    | "readConversationPage"
    | "searchConversationMessages"
    | "searchConversationFiles"
    | "listRoutines"
    | "listAgents"
    | "onScopedEvent"
  >;
  agentTemplates: Pick<BsiBotDesktopApi["agentTemplates"], "onOpenLink" | "takePendingLink">;
  acpRegistry: BsiBotDesktopApi["acpRegistry"];
  hostedSites: BsiBotDesktopApi["hostedSites"];
  billing: BsiBotDesktopApi["billing"];
  credits: BsiBotDesktopApi["credits"];
  referral: BsiBotDesktopApi["referral"];
  license: BsiBotDesktopApi["license"];
  auth: CompanySignInCalls &
    Pick<
      BsiBotDesktopApi["auth"],
      "listOwnerTransfers" | "acceptOwnerTransfer" | "declineOwnerTransfer" | "onOwnerTransfersChanged"
    >;
  hostedServers: BsiBotDesktopApi["hostedServers"];
  routineFeed: BsiBotDesktopApi["routineFeed"];
  events: BsiBotDesktopApi["events"];
  plugins: Pick<BsiBotDesktopApi["plugins"], "onOpenListing" | "takePendingListing">;
  marketplace: Pick<BsiBotDesktopApi["marketplace"], "onOpenListing" | "takePendingListing">;
  servers: Pick<
    BsiBotDesktopApi["servers"],
    "onInvite" | "takePendingInvite" | "getOwnerTransfer" | "startOwnerTransfer" | "cancelOwnerTransfer"
  >;
}

export function appPort(): AppPort {
  return window.bsibot;
}
