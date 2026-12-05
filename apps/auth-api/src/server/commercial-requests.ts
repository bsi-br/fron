import { COMMERCIAL_OFFERS_ENABLED } from "@bsibot/contracts/commercial-offers";

const PURCHASE_PATH = /\/checkout\/?$/;

export function refuseCommercialRequests<Rest extends unknown[], Result>(
  handle: (request: Request, ...rest: Rest) => Result,
  enabled: boolean = COMMERCIAL_OFFERS_ENABLED,
): (request: Request, ...rest: Rest) => Result | Promise<Response> {
  return (request, ...rest) => {
    if (enabled || !PURCHASE_PATH.test(new URL(request.url).pathname)) return handle(request, ...rest);
    return Promise.resolve(Response.json({ error: { code: "purchases_unavailable" } }, { status: 403 }));
  };
}
