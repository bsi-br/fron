interface ImportMetaEnv {
  readonly VITE_BSIBOT_API_URL: string;
  readonly VITE_BSIBOT_WEB_URL: string;
  readonly VITE_BSIBOT_X_RULES_URL: string;
  readonly VITE_BSIBOT_ANALYTICS_URL: string;
}

declare const __BSIBOT_X_NOTES__: boolean;

declare var bsibotRefs: Map<string, WeakRef<Element>> | undefined;
