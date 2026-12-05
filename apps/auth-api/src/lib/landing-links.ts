import { COMMERCIAL_OFFERS_ENABLED } from "@bsibot/contracts/commercial-offers";
import { PRODUCT_SURFACES_ENABLED, TEAMS_SURFACES_ENABLED } from "./public-surfaces";
import type { FooterColumnId, FooterTextId } from "./site-text";

export const EXTERNAL_LINK_REL = "noopener noreferrer";

export const BSIBOT_DOWNLOAD_LINKS = {
  macos: "/download/macos/latest",
  windows: "/download/windows/latest",
  linux: "/download/linux/latest",
} as const;

export const BSIBOT_ALTERNATE_DOWNLOAD_LINKS = {
  macos: "/download/macos/latest?arch=x64",
  linux: "/download/linux/latest?arch=arm64",
} as const;

export const BSIBOT_ANDROID_APK_LINK = "/download/android/latest";

export const BSIBOT_DOWNLOAD_PAGE_LINKS = {
  hub: "/download",
  macos: "/download/macos",
  windows: "/download/windows",
  linux: "/download/linux",
  ios: "/download/ios",
  android: "/download/android",
} as const;

export const BSIBOT_LINKS = {
  contact: "/contact",
  x: "https://x.com/FronBot",
  threads: "https://www.threads.com/@bsiautomacao.com.br",
  linkedin: "https://www.linkedin.com/company/bsibot-si/",
  reddit: "https://www.reddit.com/r/FronBot_/",
  instagram: "https://www.instagram.com/bsiautomacao.com.br/",
  tiktok: "https://www.tiktok.com/@bsiautomacao.com.br",
  facebook: "https://www.facebook.com/profile.php?id=61595425259628",
  discord: "https://discord.gg/4TD5tVt2s5",
  download: "#download",
  news: "/news",
  guides: "/guides",
  marketplace: "/marketplace",
  changelog: "/changelog",
  releases: "https://github.com/bsi-br/fron/releases",
  repository: "https://github.com/bsi-br/fron",
  license: "/license",
  privacy: "https://github.com/bsi-br/fron/blob/main/PRIVACY.md",
  documentation: "https://github.com/bsi-br/fron#readme",
  troubleshooting: "https://github.com/bsi-br/fron/blob/main/docs/TROUBLESHOOTING.md",
  status: "https://status.bsiautomacao.com.br",
  selfHostedServer: "https://github.com/bsi-br/fron/blob/main/docs/self-hosted-server.md",
  dockerDocumentation: "https://github.com/bsi-br/fron/blob/main/docs/docker.md",
  dockerInstallUbuntu: "https://docs.docker.com/engine/install/ubuntu/",
  architecture: "https://github.com/bsi-br/fron#architecture",
  contributing: "https://github.com/bsi-br/fron/blob/main/CONTRIBUTING.md",
  codex: "https://learn.chatgpt.com/docs/app-server",
  claude: "https://code.claude.com/docs/en/overview",
  anthropicAgents: "https://www.anthropic.com/engineering/building-effective-agents",
} as const;

type FooterLabel = string | { readonly text: FooterTextId };

export type FooterLink =
  | { readonly label: FooterLabel; readonly external: true; readonly href: string }
  | {
      readonly label: FooterLabel;
      readonly external: false;
      readonly to:
        | "/"
        | "/download"
        | "/news"
        | "/guides"
        | "/marketplace"
        | "/changelog"
        | "/compare"
        | "/providers"
        | "/teams"
        | "/pricing"
        | "/brand"
        | "/contact"
        | "/privacy-policy"
        | "/terms"
        | "/commercial-license"
        | "/dpa"
        | "/license";
      readonly hash?: string;
    }
  | {
      readonly label: FooterLabel;
      readonly external: false;
      readonly to: "/compare/$slug" | "/providers/$slug";
      readonly slug: string;
    };

export interface FooterColumn {
  readonly id: FooterColumnId;
  readonly links: readonly FooterLink[];
}

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    id: "product",
    links: [
      ...(PRODUCT_SURFACES_ENABLED ? [{ label: { text: "download" }, external: false, to: "/download" } as const] : []),
      { label: { text: "news" }, external: false, to: "/news" },
      { label: { text: "guides" }, external: false, to: "/guides" },
      ...(PRODUCT_SURFACES_ENABLED
        ? [{ label: { text: "marketplace" }, external: false, to: "/marketplace" } as const]
        : []),
      { label: { text: "changelog" }, external: false, to: "/changelog" },
      ...(TEAMS_SURFACES_ENABLED ? [{ label: { text: "teams" }, external: false, to: "/teams" } as const] : []),
      ...(COMMERCIAL_OFFERS_ENABLED ? [{ label: { text: "pricing" }, external: false, to: "/pricing" } as const] : []),
      { label: { text: "contact" }, external: false, to: "/contact" },
      { label: { text: "brand" }, external: false, to: "/brand" },
      { label: { text: "sourceCode" }, external: true, href: BSIBOT_LINKS.repository },
      { label: { text: "license" }, external: false, to: "/license" },
      { label: { text: "privacy" }, external: false, to: "/privacy-policy" },
      { label: { text: "terms" }, external: false, to: "/terms" },
      ...(COMMERCIAL_OFFERS_ENABLED
        ? [{ label: { text: "commercialLicense" }, external: false, to: "/commercial-license" } as const]
        : []),
      { label: "DPA", external: false, to: "/dpa" },
    ],
  },
  {
    id: "resources",
    links: [
      { label: { text: "documentation" }, external: true, href: BSIBOT_LINKS.documentation },
      { label: { text: "troubleshooting" }, external: true, href: BSIBOT_LINKS.troubleshooting },
      { label: { text: "status" }, external: true, href: BSIBOT_LINKS.status },
      { label: { text: "selfHosted" }, external: true, href: BSIBOT_LINKS.selfHostedServer },
      { label: { text: "architecture" }, external: true, href: BSIBOT_LINKS.architecture },
      { label: { text: "contributing" }, external: true, href: BSIBOT_LINKS.contributing },
      { label: "Codex", external: true, href: BSIBOT_LINKS.codex },
      { label: "Claude Code", external: true, href: BSIBOT_LINKS.claude },
      { label: "Discord", external: true, href: BSIBOT_LINKS.discord },
    ],
  },
  {
    id: "providers",
    links: [
      { label: "Claude Code", external: false, to: "/providers/$slug", slug: "claude-code" },
      { label: "Codex", external: false, to: "/providers/$slug", slug: "codex" },
      { label: "Gemini", external: false, to: "/providers/$slug", slug: "gemini" },
      { label: "Grok", external: false, to: "/providers/$slug", slug: "grok" },
      { label: "Cursor", external: false, to: "/providers/$slug", slug: "cursor" },
      { label: "OpenCode", external: false, to: "/providers/$slug", slug: "opencode" },
      { label: "Cline", external: false, to: "/providers/$slug", slug: "cline" },
      { label: { text: "localModels" }, external: false, to: "/providers/$slug", slug: "local-models" },
      { label: { text: "allProviders" }, external: false, to: "/providers" },
    ],
  },
  {
    id: "compare",
    links: [
      { label: "FronBot vs Grok Bot", external: false, to: "/compare/$slug", slug: "grok-bot" },
      { label: "FronBot vs Hermes Agent", external: false, to: "/compare/$slug", slug: "hermes-agent" },
      { label: "FronBot vs Muse", external: false, to: "/compare/$slug", slug: "muse" },
      { label: "FronBot vs OpenClaw", external: false, to: "/compare/$slug", slug: "openclaw" },
      { label: "FronBot vs Claude Cowork", external: false, to: "/compare/$slug", slug: "claude-cowork" },
      { label: "FronBot vs ChatGPT dots", external: false, to: "/compare/$slug", slug: "chatgpt-dots" },
      { label: "FronBot vs Manus", external: false, to: "/compare/$slug", slug: "manus" },
      { label: "FronBot vs Devin", external: false, to: "/compare/$slug", slug: "devin" },
      { label: "FronBot vs Paperclip", external: false, to: "/compare/$slug", slug: "paperclip" },
      { label: "FronBot vs Viktor", external: false, to: "/compare/$slug", slug: "viktor" },
      { label: "FronBot vs Instinct", external: false, to: "/compare/$slug", slug: "instinct" },
      { label: { text: "bestApps" }, external: false, to: "/compare/$slug", slug: "melhores-apps-de-agentes-de-ia" },
      { label: { text: "allComparisons" }, external: false, to: "/compare" },
    ],
  },
];
