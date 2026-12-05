import { faqStructuredData, type LandingQuestion } from "./landing-faq";
import { BSIBOT_ALTERNATE_DOWNLOAD_LINKS, BSIBOT_DOWNLOAD_LINKS, BSIBOT_LINKS } from "./landing-links";

export const BSIBOT_SITE_URL = "https://bot.bsiautomacao.com.br/";
export const BSIBOT_SITE_TITLE = "FronBot: uma equipe de agentes de IA no seu computador";
export const BSIBOT_SITE_DESCRIPTION =
  "A free desktop app that runs AI agents as a team on your own computer, with the ChatGPT, Claude, Gemini or Grok plan you already pay for, or your own model.";
export const BSIBOT_SOCIAL_IMAGE_URL = `${BSIBOT_SITE_URL}bsibot-social.png`;
export const BSIBOT_X_HANDLE = "@FronBot";
const BSIBOT_X_URL = "https://x.com/FronBot";
const BSIBOT_REPOSITORY_URL = "https://github.com/bsi-br/fron";
const BSIBOT_PRODUCT_HUNT_URL = "https://www.producthunt.com/products/bsibot-3";
const BSIBOT_LICENSE_URL = "https://polyformproject.org/licenses/noncommercial/1.0.0/";
const BSIBOT_ORGANIZATION_ID = `${BSIBOT_SITE_URL}#organization`;
const BSIBOT_WEBSITE_ID = `${BSIBOT_SITE_URL}#website`;
const BSIBOT_APPLICATION_ID = `${BSIBOT_SITE_URL}#app`;
export const BSIBOT_LOGO_URL = `${BSIBOT_SITE_URL}icon-512x512.png`;
export const BSIBOT_SOCIAL_IMAGE_ALT = "Conheça o FronBot. Robôs do FronBot lado a lado";

export const BSIBOT_SOCIAL_IMAGE_META = [
  { property: "og:image", content: BSIBOT_SOCIAL_IMAGE_URL },
  { property: "og:image:type", content: "image/png" },
  { property: "og:image:width", content: "1600" },
  { property: "og:image:height", content: "900" },
  { property: "og:image:alt", content: BSIBOT_SOCIAL_IMAGE_ALT },
] as const;

export const BSIBOT_SOCIAL_IMAGE_TAGS = {
  openGraph: BSIBOT_SOCIAL_IMAGE_META,
  twitter: [
    { name: "twitter:image", content: BSIBOT_SOCIAL_IMAGE_URL },
    { name: "twitter:image:alt", content: BSIBOT_SOCIAL_IMAGE_ALT },
  ],
} as const;

export interface PageSocialImage {
  path: string;
  alt: string;
}

export const BSIBOT_LEGAL_SOCIAL_IMAGE: PageSocialImage = {
  path: "/social/legal.jpg",
  alt: "Termos claros. Sem surpresas. Robôs do FronBot lado a lado",
};

export function pageSocialImageMeta(image: PageSocialImage, siteUrl: string) {
  const url = new URL(image.path, siteUrl).toString();
  return {
    openGraph: [
      { property: "og:image", content: url },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1600" },
      { property: "og:image:height", content: "900" },
      { property: "og:image:alt", content: image.alt },
    ],
    twitter: [
      { name: "twitter:image", content: url },
      { name: "twitter:image:alt", content: image.alt },
    ],
  } as const;
}

const BSIBOT_PRODUCTION_HOSTS = new Set(["bot.bsiautomacao.com.br", "api.bsiautomacao.com.br"]);

export function siteUrlForPage(pageUrl: URL): string {
  return BSIBOT_PRODUCTION_HOSTS.has(pageUrl.hostname) ? BSIBOT_SITE_URL : `${pageUrl.origin}/`;
}

export interface FronBotApplicationFacts {
  version: string;
  screenshot: string;
}

export function bsibotSoftwareApplication(facts: FronBotApplicationFacts) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": BSIBOT_APPLICATION_ID,
    name: "FronBot",
    url: BSIBOT_SITE_URL,
    image: BSIBOT_SOCIAL_IMAGE_URL,
    description: BSIBOT_SITE_DESCRIPTION,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "AI agent app",
    operatingSystem: [
      "macOS 13 or later (Apple silicon or Intel)",
      "Windows 10 or later (x64)",
      "Linux (x64 or arm64)",
    ],
    downloadUrl: [
      BSIBOT_DOWNLOAD_LINKS.macos,
      BSIBOT_ALTERNATE_DOWNLOAD_LINKS.macos,
      BSIBOT_DOWNLOAD_LINKS.windows,
      BSIBOT_DOWNLOAD_LINKS.linux,
      BSIBOT_ALTERNATE_DOWNLOAD_LINKS.linux,
    ].map((path) => new URL(path, BSIBOT_SITE_URL).toString()),
    featureList: [
      "Runs Codex, Claude Code, Gemini (Antigravity), Grok and OpenCode agents",
      "Uses your ChatGPT, Claude, Google AI Pro or Ultra, or Grok plan",
      "Any OpenAI-compatible model server, also one on your own computer",
      "Agents that work as a team and keep their workspace and history",
      "Chats, files and workspaces stay on your computer",
      "iPhone and Android apps that connect to your own computer",
      "Free for noncommercial use",
    ],
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    softwareVersion: facts.version,
    screenshot: facts.screenshot,
    license: BSIBOT_LICENSE_URL,
    publisher: { "@id": BSIBOT_ORGANIZATION_ID },
    sameAs: [BSIBOT_REPOSITORY_URL, BSIBOT_PRODUCT_HUNT_URL],
  } as const;
}

export type FronBotSoftwareApplication = ReturnType<typeof bsibotSoftwareApplication>;

const BSIBOT_ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": BSIBOT_ORGANIZATION_ID,
  name: "FronBot",
  url: BSIBOT_SITE_URL,
  logo: BSIBOT_LOGO_URL,
  sameAs: [
    BSIBOT_REPOSITORY_URL,
    BSIBOT_X_URL,
    BSIBOT_LINKS.threads,
    BSIBOT_LINKS.linkedin,
    BSIBOT_LINKS.reddit,
    BSIBOT_LINKS.instagram,
    BSIBOT_LINKS.tiktok,
    BSIBOT_LINKS.facebook,
    BSIBOT_PRODUCT_HUNT_URL,
  ],
} as const;

const BSIBOT_WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": BSIBOT_WEBSITE_ID,
  name: "FronBot",
  url: BSIBOT_SITE_URL,
  publisher: { "@id": BSIBOT_ORGANIZATION_ID },
} as const;

export const BSIBOT_SECURITY_HEADERS = {
  "Permissions-Policy": "camera=(), geolocation=(), microphone=(), payment=(), usb=()",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
} as const;

export function bsibotRootHead(interLatinFont: string) {
  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: BSIBOT_SITE_TITLE },
      { name: "description", content: BSIBOT_SITE_DESCRIPTION },
      { name: "application-name", content: "FronBot" },
      { name: "color-scheme", content: "dark" },
      { name: "theme-color", content: "#1a1a1a" },
    ],
    links: [
      {
        rel: "preload",
        as: "font" as const,
        type: "font/woff2",
        href: interLatinFont,
        crossorigin: "anonymous" as const,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  };
}

const BSIBOT_HOME_SOCIAL_IMAGE: PageSocialImage = {
  path: "/social/home.jpg",
  alt: "Modelos vêm e vão. Sua equipe fica. Robôs do FronBot lado a lado",
};

export interface HomePageHead {
  title: string;
  description: string;
  questions: readonly LandingQuestion[];
  path: string;
  openGraphLocale: string;
  alternates: readonly { hreflang: string; path: string }[];
}

export function bsibotHomeHead(application: FronBotSoftwareApplication, siteUrl: string, page: HomePageHead) {
  const image = pageSocialImageMeta(BSIBOT_HOME_SOCIAL_IMAGE, siteUrl);
  const url = new URL(page.path, BSIBOT_SITE_URL).toString();
  const [fallback] = page.alternates;
  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { "script:ld+json": application },
      { "script:ld+json": BSIBOT_ORGANIZATION },
      { "script:ld+json": BSIBOT_WEBSITE },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "FronBot" },
      { property: "og:locale", content: page.openGraphLocale },
      { property: "og:url", content: url },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      ...image.openGraph,
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: BSIBOT_X_HANDLE },
      { name: "twitter:title", content: page.title },
      { name: "twitter:description", content: page.description },
      ...image.twitter,
      { "script:ld+json": faqStructuredData(page.questions) },
    ],
    links: [
      { rel: "canonical", href: url },
      ...page.alternates.map((alternate) => ({
        rel: "alternate",
        hreflang: alternate.hreflang,
        href: new URL(alternate.path, BSIBOT_SITE_URL).toString(),
      })),
      ...(fallback
        ? [{ rel: "alternate", hreflang: "x-default", href: new URL(fallback.path, BSIBOT_SITE_URL).toString() }]
        : []),
    ],
  };
}
