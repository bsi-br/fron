import { useCSSVariable } from "uniwind";

export function useSignInColors() {
  const surface = useCSSVariable("--bsibot-bg-control-active");
  const brand = useCSSVariable("--bsibot-logo-production");
  const onBrand = useCSSVariable("--bsibot-logo-eye");
  const text = useCSSVariable("--bsibot-text-primary");
  const muted = useCSSVariable("--bsibot-text-muted");
  const danger = useCSSVariable("--bsibot-danger");
  const success = useCSSVariable("--bsibot-success");
  const radius = useCSSVariable("--bsibot-radius-lg");
  return {
    surface: String(surface ?? "#2a2a2a"),
    brand: String(brand ?? "#84adde"),
    onBrand: String(onBrand ?? "#040007"),
    text: String(text ?? "#ffffff"),
    muted: String(muted ?? "#979797"),
    danger: String(danger ?? "#fd2f3b"),
    success: String(success ?? "#31cf76"),
    radius: Number.parseFloat(String(radius ?? "12")),
  };
}

export type SignInColors = ReturnType<typeof useSignInColors>;

export const SIGN_IN_CONTROL_HEIGHT = 52;
