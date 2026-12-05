import { isDynamicRecord } from "../runtime-values";

export const BSIBOT_CREDITS_EVENTS_CAPABILITY = "bsibot-credits-events-v1";

export type BsiBotCreditsEvent = { type: "bsibot-credits-changed" };

export function bsibotCreditsEvent(value: unknown): BsiBotCreditsEvent | null {
  if (!isDynamicRecord(value) || value.type !== "bsibot-credits-changed") return null;
  return { type: "bsibot-credits-changed" };
}
