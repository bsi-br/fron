import type { AppThemePalette } from "@bsibot/contracts/app-appearance";

function clear(color: string, percent: number): string {
  return `color-mix(in srgb, ${color} ${percent}%, transparent)`;
}

function mix(color: string, other: string, percent: number): string {
  return `color-mix(in srgb, ${color}, ${other} ${percent}%)`;
}

function paletteTokens({ scheme, colors }: AppThemePalette): Record<string, string> {
  const raised = scheme === "light" ? mix(colors.canvas, "#ffffff", 70) : colors.surface;
  const tabsBar = scheme === "light" ? mix(colors.canvas, colors.surface, 30) : colors.surface;
  return {
    "--bsibot-bg-canvas": colors.canvas,
    "--bsibot-bg-canvas-clear": clear(colors.canvas, 0),
    "--bsibot-bg-frame": colors.frame,
    "--bsibot-bg-sidebar": colors.sidebar,
    "--bsibot-bg-native-sidebar": colors.sidebar,
    "--bsibot-bg-sheet": raised,
    "--bsibot-bg-sheet-inset": colors.frame,
    "--bsibot-bg-grouped": raised,
    "--bsibot-bg-surface": raised,
    "--bsibot-bg-surface-raised": mix(raised, colors.text, 3),
    "--bsibot-bg-control": raised,
    "--bsibot-bg-control-hover": mix(raised, colors.text, 4),
    "--bsibot-bg-control-active": mix(raised, colors.text, 8),
    "--bsibot-tabs-bar-bg": tabsBar,
    "--bsibot-tabs-pill-bg": scheme === "light" ? raised : mix(colors.surface, colors.text, 8),
    "--bsibot-marketplace-detail-bg": colors.frame,
    "--bsibot-bg-overlay": clear(colors.canvas, 92),
    "--bsibot-bg-glass": clear(raised, 76),
    "--bsibot-scroll-edge-overlay": clear(colors.canvas, 72),

    "--bsibot-border": clear(colors.border, 35),
    "--bsibot-border-strong": clear(colors.border, 50),
    "--bsibot-border-grouped": colors.border,
    "--bsibot-dialog-ring": clear(colors.border, 70),
    "--bsibot-image-outline": clear(colors.border, 60),
    "--bsibot-hover": clear(colors.text, 5),

    "--bsibot-text-primary": colors.text,
    "--bsibot-text-secondary": mix(colors.text, colors.textMuted, 25),
    "--bsibot-text-muted": colors.textMuted,
    "--bsibot-text-dim": mix(colors.textMuted, colors.canvas, 30),
    "--bsibot-text-placeholder": colors.textMuted,
    "--bsibot-text-readable": colors.textMuted,
    "--bsibot-text-grouped-secondary": colors.textMuted,
    "--bsibot-settings-text-muted": colors.textMuted,

    "--bsibot-surface-light": colors.text,
    "--bsibot-text-on-light": colors.canvas,
    "--bsibot-text-muted-on-light": clear(colors.canvas, 64),
    "--bsibot-text-dim-on-light": clear(colors.canvas, 40),
    "--bsibot-border-on-light": clear(colors.canvas, 16),

    "--bsibot-accent": colors.accent,
    "--bsibot-accent-hover": mix(colors.accent, colors.text, 15),
    "--bsibot-accent-text": colors.accent,
    "--bsibot-accent-soft": clear(colors.accent, 16),
    "--bsibot-accent-strong": clear(colors.accent, 34),
    "--bsibot-text-on-accent": colors.accentForeground,

    "--bsibot-success": colors.success,
    "--bsibot-success-text": colors.success,
    "--bsibot-success-soft": clear(colors.success, 14),
    "--bsibot-success-wash": clear(colors.success, 6),
    "--bsibot-warning": colors.warning,
    "--bsibot-warning-text": colors.warning,
    "--bsibot-warning-soft": clear(colors.warning, 14),
    "--bsibot-danger": colors.danger,
    "--bsibot-danger-hover": mix(colors.danger, colors.text, 15),
    "--bsibot-danger-text": colors.danger,
    "--bsibot-danger-soft": clear(colors.danger, 14),
    "--bsibot-danger-soft-hover": clear(colors.danger, 22),
    "--bsibot-danger-focus": clear(colors.danger, 36),
    "--bsibot-danger-border": clear(colors.danger, 45),
  };
}

let applied: string[] = [];

export function applyThemePalette(palette: AppThemePalette | null): void {
  const style = document.documentElement.style;
  for (const name of applied) style.removeProperty(name);
  applied = [];
  if (palette === null) return;
  for (const [name, value] of Object.entries(paletteTokens(palette))) {
    style.setProperty(name, value);
    applied.push(name);
  }
}
