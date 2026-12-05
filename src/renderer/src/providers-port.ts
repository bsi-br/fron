import type { BsiBotDesktopApi } from "@bsibot/contracts/ipc";

export interface ProvidersPort {
  cancelProviderCodeLogin: BsiBotDesktopApi["cancelProviderCodeLogin"];
  connectProvider: BsiBotDesktopApi["connectProvider"];
  connectProviderInMainlandChina: BsiBotDesktopApi["connectProviderInMainlandChina"];
  cancelProviderSignIn: BsiBotDesktopApi["cancelProviderSignIn"];
  refreshAgentProviders: BsiBotDesktopApi["refreshAgentProviders"];
  setProviderOn: BsiBotDesktopApi["setProviderOn"];
  restartProvider: BsiBotDesktopApi["restartProvider"];
  cancelProviderRestart: BsiBotDesktopApi["cancelProviderRestart"];
  chooseInstalledCli: BsiBotDesktopApi["chooseInstalledCli"];
  startProviderCodeLogin: BsiBotDesktopApi["startProviderCodeLogin"];
  providerRuntimes: BsiBotDesktopApi["providerRuntimes"];
  connectProviderAccount: BsiBotDesktopApi["connectProviderAccount"];
  connectProviderAccountKey: BsiBotDesktopApi["connectProviderAccountKey"];
  cancelProviderAccountSignIn: BsiBotDesktopApi["cancelProviderAccountSignIn"];
  renameProviderAccount: BsiBotDesktopApi["renameProviderAccount"];
  removeProviderAccount: BsiBotDesktopApi["removeProviderAccount"];
  setProviderAccountPool: BsiBotDesktopApi["setProviderAccountPool"];
  setLiveVoiceAccount: BsiBotDesktopApi["setLiveVoiceAccount"];
  signOutProvider: BsiBotDesktopApi["signOutProvider"];
  providerUsageResets: BsiBotDesktopApi["providerUsageResets"];
  resetProviderUsage: BsiBotDesktopApi["resetProviderUsage"];
  providerAdmin: BsiBotDesktopApi["providerAdmin"];
}

export function providersPort(): ProvidersPort {
  return window.bsibot;
}
