import { COMMERCIAL_OFFERS_ENABLED } from "@bsibot/contracts/commercial-offers";
import { createFileRoute, redirect } from "@tanstack/solid-router";

export const Route = createFileRoute("/commerciallicense")({
  beforeLoad: () => {
    if (!COMMERCIAL_OFFERS_ENABLED) throw redirect({ to: "/", statusCode: 307 });
  },
  loader: () => {
    throw redirect({ to: "/commercial-license", statusCode: 308 });
  },
});
