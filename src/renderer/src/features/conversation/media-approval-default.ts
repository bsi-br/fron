import type { CreditMediaGenerationKind } from "@bsibot/contracts/credit-media";
import { mediaApprovalDefaultModelUpdate } from "@bsibot/contracts/ipc";
import { saveMediaApprovalCredits } from "../servers/media-approval-credits-store";

export function desktopMediaApprovalDefault(serverId: () => string) {
  return async (kind: CreditMediaGenerationKind, model: string | null): Promise<void> => {
    await saveMediaApprovalCredits(serverId(), mediaApprovalDefaultModelUpdate(kind, model), window.bsibot.hostAdmin);
  };
}
