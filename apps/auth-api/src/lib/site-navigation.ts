import { COMMERCIAL_OFFERS_ENABLED } from "@bsibot/contracts/commercial-offers";
import type { LandingIconName } from "../components/landing/LandingIcon";
import { BRAND_ROUTE } from "./brand-page";
import { CHANGELOG_ROUTE } from "./changelog";
import { HEADER_COLLECTIONS } from "./content";
import type { CollectionArticle, ContentCollection } from "./content-collection";
import { BSIBOT_LINKS } from "./landing-links";
import { MARKETPLACE_APPS_ROUTE } from "./marketplace-routes";
import { SITE_PLUGINS, type SitePlugin } from "./plugins";
import { PRICING_ROUTE } from "./pricing-page";
import { PRODUCT_SURFACES_ENABLED, TEAMS_SURFACES_ENABLED } from "./public-surfaces";
import type { SiteLinkId, SiteResourceId } from "./site-text";
import { TEAMS_ROUTE } from "./teams-page";

const PANEL_ARTICLE_COUNT = 4;
const PANEL_PLUGIN_COUNT = 6;

type HeaderCollectionId = (typeof HEADER_COLLECTIONS)[number]["id"];

export interface ArticleNavigationSection {
  kind: "articles";
  id: HeaderCollectionId;
  indexRoute: ContentCollection["indexRoute"];
  collection: ContentCollection;
  articles: readonly CollectionArticle[];
}

export interface PluginNavigationSection {
  kind: "plugins";
  id: "plugins";
  indexRoute: typeof MARKETPLACE_APPS_ROUTE;
  plugins: readonly SitePlugin[];
  pluginCount: number;
}

export type ResourceLink = {
  id: SiteResourceId;
  seed: string;
  icon: LandingIconName | "logo";
} & ({ to: typeof CHANGELOG_ROUTE | typeof BRAND_ROUTE | "/download" } | { href: string });

export interface ResourceNavigationSection {
  kind: "resources";
  id: "resources";
  footer: { href: string };
  links: readonly ResourceLink[];
}

export type SiteNavigationSection = ArticleNavigationSection | PluginNavigationSection | ResourceNavigationSection;

export const SITE_NAVIGATION_SECTIONS: readonly SiteNavigationSection[] = [
  ...HEADER_COLLECTIONS.map(
    (collection): ArticleNavigationSection => ({
      kind: "articles",
      id: collection.id,
      indexRoute: collection.indexRoute,
      collection,
      articles: collection.articles.slice(0, PANEL_ARTICLE_COUNT),
    }),
  ),
  ...(PRODUCT_SURFACES_ENABLED
    ? [
        {
          kind: "plugins",
          id: "plugins",
          indexRoute: MARKETPLACE_APPS_ROUTE,
          plugins: SITE_PLUGINS.toSorted((left, right) => Number(right.featured) - Number(left.featured)).slice(
            0,
            PANEL_PLUGIN_COUNT,
          ),
          pluginCount: SITE_PLUGINS.length,
        } as const,
      ]
    : []),
  {
    kind: "resources",
    id: "resources",
    footer: { href: BSIBOT_LINKS.repository },
    links: [
      ...(PRODUCT_SURFACES_ENABLED
        ? [{ id: "download", seed: "Download", icon: "download", to: "/download" } as const]
        : []),
      { id: "changelog", seed: "Changelog", icon: "refresh", to: CHANGELOG_ROUTE },
      { id: "community", seed: "Community", icon: "contact", href: BSIBOT_LINKS.discord },
      { id: "documentation", seed: "Documentation", icon: "folder", href: BSIBOT_LINKS.documentation },
      { id: "brand", seed: "Brand", icon: "logo", to: BRAND_ROUTE },
      { id: "status", seed: "Status", icon: "cloud", href: BSIBOT_LINKS.status },
    ],
  },
];

export interface SiteNavigationLink {
  id: SiteLinkId;
  to: typeof TEAMS_ROUTE | typeof PRICING_ROUTE;
}

export const SITE_NAVIGATION_LINKS: readonly SiteNavigationLink[] = [
  ...(TEAMS_SURFACES_ENABLED ? [{ id: "teams", to: TEAMS_ROUTE } as const] : []),
  ...(COMMERCIAL_OFFERS_ENABLED ? [{ id: "pricing", to: PRICING_ROUTE } as const] : []),
];
