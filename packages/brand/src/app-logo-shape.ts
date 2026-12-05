export const APP_LOGO_SIZE = 240;
export const APP_LOGO_CORNER = 50;

export type AppLogoBuild = "production" | "dev" | "preview";
export type AppLogoForm = "full" | "head";
export type AppLogoExpression = "neutral" | "happy" | "attentive" | "surprised";

export const APP_LOGO_TILE_COLORS: Readonly<Record<AppLogoBuild, string>> = {
  production: "#84adde",
  dev: "#e3b866",
  preview: "#61c985",
};

export const APP_LOGO_EYE_COLORS: Readonly<Record<AppLogoBuild | "light", string>> = {
  production: "#22d3ee",
  dev: "#ffa21f",
  preview: "#2ee58a",
  light: "#ffffff",
};

export interface AppLogoSvgOptions {
  tile: string | null;
  eye: string;
  form?: AppLogoForm;
  idPrefix?: string;
  corner?: number;
  expression?: AppLogoExpression;
}

export const APP_LOGO_EYE_SHAPE = "M -9 10 C -11 -3 -6 -13 2 -13 C 9 -13 11 -3 9 7 C 8 11 -7 12 -9 10 Z";
const EYE_CORE = "M -4.5 6 C -5.5 -1 -3 -7 1.5 -7 C 5 -7 5.5 -1 4.5 4 C 3.8 6.5 -3.5 7 -4.5 6 Z";
const LETTER_B =
  "M 99 174 V 189 M 99 174 H 103.5 A 3.7 3.7 0 0 1 103.5 181.5 H 99 M 99 181.5 H 105 A 3.7 3.7 0 0 1 105 189 H 99";
const LETTER_S =
  "M 126 177 C 124.5 174 115.5 174 115.5 178 C 115.5 182.2 126 180.8 126 185.2 C 126 189.4 117 189.4 114.5 186.2";
const LETTER_I = "M 131 174 V 189";

export const APP_LOGO_EXPRESSION_SHAPES: Readonly<Record<AppLogoExpression, { shape: string; core: string | null }>> = {
  neutral: { shape: APP_LOGO_EYE_SHAPE, core: EYE_CORE },
  happy: {
    shape: "M -12 7 C -10 -15 10 -15 12 7 C 12 11 7 11 6 7 C 4 -5 -4 -5 -6 7 C -7 11 -12 11 -12 7 Z",
    core: null,
  },
  attentive: { shape: "M -11 3 C -11 -6 -6 -7 0 -7 C 6 -7 11 -6 11 3 C 11 8 -11 8 -11 3 Z", core: null },
  surprised: {
    shape: "M 0 -13 A 13 13 0 1 1 0 13 A 13 13 0 1 1 0 -13 Z",
    core: "M 0 -6 A 6 6 0 1 1 0 6 A 6 6 0 1 1 0 -6 Z",
  },
};

export const APP_LOGO_EYE_CENTERS = {
  full: { left: { x: 96, y: 79 }, right: { x: 144, y: 79 }, scale: 1 },
  head: { left: { x: 92, y: 117 }, right: { x: 148, y: 117 }, scale: 1.5 },
} as const;

function defs(id: string): string {
  return (
    "<defs>" +
    `<linearGradient id="${id}-shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>` +
    `<linearGradient id="${id}-head" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d3d9e4"/></linearGradient>` +
    `<linearGradient id="${id}-ear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3cad7"/><stop offset="1" stop-color="#97a1b3"/></linearGradient>` +
    `<linearGradient id="${id}-visor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#202b4a"/><stop offset="1" stop-color="#080e1c"/></linearGradient>` +
    `<linearGradient id="${id}-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f6"/><stop offset="1" stop-color="#c3cad7"/></linearGradient>` +
    `<linearGradient id="${id}-neck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aab3c3"/><stop offset="1" stop-color="#c9d0dc"/></linearGradient>` +
    `<linearGradient id="${id}-plate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2540"/><stop offset="1" stop-color="#0b1122"/></linearGradient>` +
    `<filter id="${id}-drop" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur in="SourceAlpha" stdDeviation="3.2"/><feOffset dy="3.5"/><feComponentTransfer><feFuncA type="linear" slope=".34"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>` +
    `<filter id="${id}-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>` +
    `<filter id="${id}-glow-text" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>` +
    `<clipPath id="${id}-visor-full"><rect x="61" y="44" width="118" height="68" rx="26"/></clipPath>` +
    `<clipPath id="${id}-visor-head"><rect x="52" y="62" width="136" height="104" rx="38"/></clipPath>` +
    "</defs>"
  );
}

function eyes(id: string, eye: string, form: AppLogoForm, expression: AppLogoExpression): string {
  const place = APP_LOGO_EYE_CENTERS[form];
  const scale = place.scale === 1 ? "" : ` scale(${place.scale})`;
  const look = APP_LOGO_EXPRESSION_SHAPES[expression];
  const core = (side: "left" | "right") =>
    look.core === null
      ? ""
      : `<path class="app-logo-eye app-logo-eye-core app-logo-eye-${side}" d="${look.core}" fill="#fff" fill-opacity=".55"/>`;
  const one = (side: "left" | "right") =>
    `<g class="app-logo-eye-motion"><g transform="translate(${place[side].x} ${place[side].y})${scale}">` +
    `<path class="app-logo-eye app-logo-eye-${side}" d="${look.shape}" style="fill:${eye}" filter="url(#${id}-glow)"/>` +
    core(side) +
    "</g></g>";
  return `<g clip-path="url(#${id}-visor-${form})"><g class="app-logo-eyes">${one("left")}${one("right")}</g></g>`;
}

function fullRobot(id: string, eye: string, expression: AppLogoExpression): string {
  return (
    `<g filter="url(#${id}-drop)">` +
    `<path d="M 56 206 C 56 170 82 148 120 148 C 158 148 184 170 184 206 Z" fill="url(#${id}-body)" stroke="#000" stroke-opacity=".16" stroke-width="1.2"/>` +
    `<rect x="97" y="134" width="46" height="18" rx="7" fill="url(#${id}-neck)"/>` +
    `<rect x="42" y="68" width="16" height="36" rx="8" fill="url(#${id}-ear)"/>` +
    `<rect x="182" y="68" width="16" height="36" rx="8" fill="url(#${id}-ear)"/>` +
    `<rect x="50" y="34" width="140" height="102" rx="38" fill="url(#${id}-head)" stroke="#000" stroke-opacity=".16" stroke-width="1.2"/>` +
    "</g>" +
    `<rect x="86" y="168" width="68" height="28" rx="11" fill="url(#${id}-plate)"/>` +
    `<g class="app-logo-letters" transform="translate(4.9 0)" fill="none" style="stroke:${eye}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" filter="url(#${id}-glow-text)">` +
    `<path d="${LETTER_B}"/><path d="${LETTER_S}"/><path d="${LETTER_I}"/></g>` +
    `<rect x="61" y="44" width="118" height="68" rx="26" fill="url(#${id}-visor)"/>` +
    `<path d="M 70 62 C 76 50 104 47 120 47 C 100 52 82 58 70 72 Z" fill="#fff" fill-opacity=".13"/>` +
    eyes(id, eye, "full", expression)
  );
}

function headRobot(id: string, eye: string, expression: AppLogoExpression): string {
  return (
    `<g filter="url(#${id}-drop)">` +
    `<rect x="22" y="92" width="22" height="56" rx="11" fill="url(#${id}-ear)"/>` +
    `<rect x="196" y="92" width="22" height="56" rx="11" fill="url(#${id}-ear)"/>` +
    `<rect x="34" y="44" width="172" height="152" rx="56" fill="url(#${id}-head)" stroke="#000" stroke-opacity=".16" stroke-width="1.2"/>` +
    "</g>" +
    `<rect x="52" y="62" width="136" height="104" rx="38" fill="url(#${id}-visor)"/>` +
    `<path d="M 64 90 C 72 72 106 66 128 66 C 100 74 78 84 64 104 Z" fill="#fff" fill-opacity=".13"/>` +
    eyes(id, eye, "head", expression)
  );
}

export function appLogoBody(options: AppLogoSvgOptions): string {
  const id = options.idPrefix ?? "bsibot-logo";
  const form = options.form ?? "full";
  const corner = options.corner ?? APP_LOGO_CORNER;
  const tile =
    options.tile === null
      ? ""
      : `<rect class="app-logo-background" width="${APP_LOGO_SIZE}" height="${APP_LOGO_SIZE}" rx="${corner}" ry="${corner}" style="fill:${options.tile}"/>` +
        `<rect width="${APP_LOGO_SIZE}" height="${APP_LOGO_SIZE}" rx="${corner}" ry="${corner}" fill="url(#${id}-shade)"/>`;
  const expression = options.expression ?? "neutral";
  const robot = form === "head" ? headRobot : fullRobot;
  return defs(id) + tile + robot(id, options.eye, expression);
}

export function appLogoSvg(options: AppLogoSvgOptions & { size?: number }): string {
  const size = options.size ?? APP_LOGO_SIZE;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${APP_LOGO_SIZE} ${APP_LOGO_SIZE}">` +
    appLogoBody(options) +
    "</svg>"
  );
}
