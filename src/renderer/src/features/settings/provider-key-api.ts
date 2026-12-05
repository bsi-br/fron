import type { ProviderAdminDesktopApi } from "@bsibot/contracts/ipc";
import type { ProviderKeyApi } from "@bsibot/ui/features/settings/OpenCodeKeyDialog";

export const providerKeyApi: ProviderKeyApi = {
  getProviderApiKeyState: (provider) => window.bsibot.getProviderApiKeyState(provider),
  setProviderApiKey: (input) => window.bsibot.setProviderApiKey(input),
  clearProviderApiKey: (provider) => window.bsibot.clearProviderApiKey(provider),
  openExternal: (destination) => window.bsibot.openExternal(destination),
};

export function hostProviderKeyApi(
  admin: () => ProviderAdminDesktopApi,
  serverId: string,
  openExternal: ProviderKeyApi["openExternal"] = (destination) => window.bsibot.openExternal(destination),
): ProviderKeyApi {
  return {
    onHost: true,
    getProviderApiKeyState: (provider) => admin().getApiKeyState(provider, serverId),
    setProviderApiKey: (input) => admin().setApiKey(input, serverId),
    clearProviderApiKey: (provider) => admin().clearApiKey(provider, serverId),
    openExternal,
  };
}
