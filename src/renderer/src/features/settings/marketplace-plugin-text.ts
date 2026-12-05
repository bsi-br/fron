import type { McpConnectFlow } from "@bsibot/contracts/mcp-connect-flows";
import { type AppTextKey, type AppTranslate, translateFor } from "@bsibot/i18n";
import { MARKETPLACE_PLUGIN_TEXT_KEYS, type PluginTextKeys } from "@bsibot/i18n/marketplace-plugin-text-keys";
import type {
  MarketplacePluginDetail,
  MarketplacePluginServer,
} from "@bsibot/ui/features/settings/marketplace-plugins";

const AUTH_TEXT: Readonly<Record<string, AppTextKey>> = {
  "API key": "marketplace.auth.apiKey",
  "Personal API key": "marketplace.auth.personalApiKey",
  "Get a key": "mcp.connect.getKey",
  "Create a key": "marketplace.auth.createKey",
  "Find it in your Composio account, in Settings > Sessions & API Key.": "marketplace.plugin.composio.hint.apiKey",
  "In the RevenueCat dashboard, open API keys in your project and create a secret API key. A read-only key is enough to view data.":
    "marketplace.plugin.revenuecat.hint.apiKey",
  "In Obsidian, open Settings > Local REST API and copy the API key.": "marketplace.plugin.obsidian.hint.apiKey",
  "Create a key at app.honcho.dev.": "marketplace.plugin.honcho.hint.apiKey",
  "Create a key on the Connect page of Hindsight Cloud.": "marketplace.plugin.hindsight.hint.apiKey",
  "In Omnisend, open Store settings > API keys and create a key.": "marketplace.plugin.omnisend.hint.apiKey",
};

const english = translateFor("en");

function own(keys: Readonly<Record<string, AppTextKey>>, id: string): AppTextKey | undefined {
  return Object.hasOwn(keys, id) ? keys[id] : undefined;
}

function catalogText(t: AppTranslate, key: AppTextKey | undefined, text: string): string {
  return key && english(key) === text ? t(key) : text;
}

function authText(t: AppTranslate, text: string): string {
  return catalogText(t, Object.hasOwn(AUTH_TEXT, text) ? AUTH_TEXT[text] : undefined, text);
}

function localizedFlow(flow: McpConnectFlow, t: AppTranslate): McpConnectFlow {
  const label = authText(t, flow.label);
  if (flow.kind === "link") return { ...flow, label };
  const docs = flow.docsLabel === undefined ? {} : { docsLabel: authText(t, flow.docsLabel) };
  if (flow.kind === "local") return { ...flow, label, ...docs };
  return {
    ...flow,
    label,
    ...docs,
    fields: flow.fields.map((field) => ({
      ...field,
      label: authText(t, field.label),
      ...(field.hint === undefined ? {} : { hint: authText(t, field.hint) }),
    })),
  };
}

function localizedServer(server: MarketplacePluginServer, t: AppTranslate): MarketplacePluginServer {
  return server.auth ? { ...server, auth: server.auth.map((flow) => localizedFlow(flow, t)) } : server;
}

export function localizedPlugin(plugin: MarketplacePluginDetail, t: AppTranslate): MarketplacePluginDetail {
  const table: Readonly<Record<string, PluginTextKeys | undefined>> = MARKETPLACE_PLUGIN_TEXT_KEYS;
  const keys = Object.hasOwn(table, plugin.slug) ? table[plugin.slug] : undefined;
  return {
    ...plugin,
    tagline: catalogText(t, keys?.tagline, plugin.tagline),
    description: catalogText(t, keys?.description, plugin.description),
    apps: plugin.apps.map((app) => ({
      ...app,
      description: catalogText(t, keys && own(keys.apps, app.id), app.description),
      server: localizedServer(app.server, t),
    })),
    prompts: plugin.prompts.map((prompt) => ({
      ...prompt,
      text: catalogText(t, keys && own(keys.prompts, prompt.id), prompt.text),
    })),
  };
}
