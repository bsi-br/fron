import { DEFAULT_APP_LANGUAGE } from "@bsibot/contracts/app-language";
import { loadLocale, resolveLocale } from "@bsibot/i18n";
import { createLazyFileRoute } from "@tanstack/solid-router";
import { createSignal, lazy, onSettled, Show } from "solid-js";

const BsiBotPlayground = lazy(() =>
  Promise.all([
    import("@bsibot/renderer-preview"),
    loadLocale(resolveLocale(DEFAULT_APP_LANGUAGE, navigator.language)).catch(() => undefined),
  ]).then(([module]) => ({ default: module.BsiBotPlayground })),
);

export const Route = createLazyFileRoute("/app-preview")({ component: AppPreviewPage });

export function AppPreviewPage() {
  const [mounted, setMounted] = createSignal(false);
  onSettled(() => {
    setMounted(true);
  });

  return (
    <div id="root" class="bsibot-playground-root" data-preview-variant="landing">
      <Show
        when={mounted()}
        fallback={<div class="bsibot-playground-loading" role="status" aria-label="Loading FronBot preview" />}
      >
        <BsiBotPlayground variant="landing" />
      </Show>
    </div>
  );
}
