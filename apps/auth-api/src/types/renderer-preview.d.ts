declare module "@bsibot/renderer-preview" {
  import type { JSX } from "@solidjs/web";

  export interface BsiBotPlaygroundProps {
    variant?: "default" | "landing";
    theme?: "dark" | "light";
  }

  export function BsiBotPlayground(props: BsiBotPlaygroundProps): JSX.Element;
}
