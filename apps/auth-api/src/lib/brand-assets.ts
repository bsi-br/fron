import { APP_LOGO_CORNER, APP_LOGO_EYE_COLORS, APP_LOGO_SIZE, appLogoBody } from "@bsibot/brand/app-logo-shape";
import { WORDMARK_PATHS, WORDMARK_WIDTH } from "@bsibot/brand/wordmark-shape";
import { BRAND_ROUTE } from "./brand-page";

export const BRAND_ZIP_FILE = "bsibot-brand.zip";

type IconColor = "blue" | "white" | "black";
type IconShape = "rounded" | "square";
type Ink = "dark" | "light";
export type BrandSpace = "tight" | "safe";

const FILL: Record<IconColor, string> = { blue: "#84adde", white: "#ffffff", black: "#040007" };
const INK: Record<Ink, string> = { dark: "#040007", light: "#ffffff" };
const COLOR_NAME: Record<IconColor, string> = { blue: "azul", white: "branco", black: "preto" };
const INK_NAME: Record<Ink, string> = { dark: "escuro", light: "claro" };

export interface BrandAsset {
  readonly file: string;
  readonly label: string;
  readonly svg: string;
  readonly width: number;
  readonly height: number;
  readonly surface: "dark" | "light";
}

const LOCKUP_GAP = 84;
const LOCKUP_BASELINE = 195;
const CLEAR_SPACE = APP_LOGO_SIZE / 2;

function mark(color: IconColor, shape: IconShape, x: number, y: number): string {
  const body = appLogoBody({
    tile: FILL[color],
    eye: APP_LOGO_EYE_COLORS.production,
    corner: shape === "rounded" ? APP_LOGO_CORNER : 0,
    idPrefix: `mark-${color}-${shape}`,
  });
  return `<g transform="translate(${x} ${y})">${body}</g>`;
}

function wordmark(ink: Ink, x: number, y: number): string {
  return [
    `<g transform="translate(${x} ${y})" fill="${INK[ink]}">`,
    `<path d="${WORDMARK_PATHS.light}"/><path d="${WORDMARK_PATHS.medium}"/>`,
    "</g>",
  ].join("");
}

function svgDocument(width: number, height: number, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`;
}

function iconAsset(color: IconColor, shape: IconShape): BrandAsset {
  return {
    file: shape === "rounded" ? `bsibot-icon-${color}` : `bsibot-icon-square-${color}`,
    label: shape === "rounded" ? `Ícone ${COLOR_NAME[color]}` : `Quadrado ${COLOR_NAME[color]}`,
    svg: svgDocument(APP_LOGO_SIZE, APP_LOGO_SIZE, mark(color, shape, 0, 0)),
    width: APP_LOGO_SIZE,
    height: APP_LOGO_SIZE,
    surface: color === "black" ? "light" : "dark",
  };
}

function lockupAsset(color: IconColor, ink: Ink, space: BrandSpace): BrandAsset {
  const pad = space === "safe" ? CLEAR_SPACE : 0;
  const width = APP_LOGO_SIZE + LOCKUP_GAP + WORDMARK_WIDTH + pad * 2;
  const height = APP_LOGO_SIZE + pad * 2;
  return {
    file: `bsibot-logo-${color}-${ink}${space === "safe" ? "-clear-space" : ""}`,
    label: `Ícone ${COLOR_NAME[color]}, nome ${INK_NAME[ink]}`,
    svg: svgDocument(
      width,
      height,
      mark(color, "rounded", pad, pad) + wordmark(ink, pad + APP_LOGO_SIZE + LOCKUP_GAP, pad + LOCKUP_BASELINE),
    ),
    width,
    height,
    surface: ink === "dark" ? "light" : "dark",
  };
}

export const BRAND_ROBOTS = Array.from({ length: 12 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return { file: `robot-${number}`, label: `Robô ${number}`, path: `/robots/robot-${number}.webp` };
});

export const BRAND_ICON = iconAsset("blue", "rounded");

export const BRAND_ICONS: readonly BrandAsset[] = [
  BRAND_ICON,
  iconAsset("white", "rounded"),
  iconAsset("black", "rounded"),
];

export const BRAND_SQUARES: readonly BrandAsset[] = [
  iconAsset("blue", "square"),
  iconAsset("white", "square"),
  iconAsset("black", "square"),
];

const LOCKUP_STYLES: readonly (readonly [IconColor, Ink])[] = [
  ["blue", "dark"],
  ["blue", "light"],
  ["white", "light"],
  ["black", "dark"],
];

export const BRAND_LOCKUPS: Record<BrandSpace, readonly BrandAsset[]> = {
  tight: LOCKUP_STYLES.map(([color, ink]) => lockupAsset(color, ink, "tight")),
  safe: LOCKUP_STYLES.map(([color, ink]) => lockupAsset(color, ink, "safe")),
};

export const BRAND_LOCKUP = lockupAsset("blue", "dark", "tight");

export const BRAND_ASSETS: readonly BrandAsset[] = [
  ...BRAND_ICONS,
  ...BRAND_SQUARES,
  ...BRAND_LOCKUPS.tight,
  ...BRAND_LOCKUPS.safe,
];

export function brandAssetPath(asset: BrandAsset): `${typeof BRAND_ROUTE}/${string}.svg` {
  return `${BRAND_ROUTE}/${asset.file}.svg`;
}

export function findBrandAsset(fileName: string): BrandAsset | undefined {
  return BRAND_ASSETS.find((asset) => `${asset.file}.svg` === fileName);
}

export function brandPngWidth(asset: BrandAsset): 1024 | 2048 {
  return asset.width === asset.height ? 1024 : 2048;
}
