import { createFileRoute } from "@tanstack/solid-router";
import { LicensePage } from "../components/legal/LicensePage";
import { LICENSE_META, LICENSE_ROUTE } from "../lib/license";
import { BSIBOT_LEGAL_SOCIAL_IMAGE, BSIBOT_X_HANDLE, pageSocialImageMeta } from "../lib/site-metadata";

export const Route = createFileRoute("/license")({
  head: ({ match }) => {
    const url = new URL(LICENSE_ROUTE, match.context.siteUrl).toString();
    const { title, description } = LICENSE_META;
    const image = pageSocialImageMeta(BSIBOT_LEGAL_SOCIAL_IMAGE, match.context.siteUrl);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "BsiBot" },
        { property: "og:locale", content: "pt_BR" },
        { property: "og:url", content: url },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...image.openGraph,
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:site", content: BSIBOT_X_HANDLE },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        ...image.twitter,
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: LicensePage,
});
