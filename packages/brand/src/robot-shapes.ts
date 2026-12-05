import { APP_LOGO_EXPRESSION_SHAPES, type AppLogoExpression, type AppLogoForm } from "./app-logo-shape";

export type RobotShapeId =
  | "classic"
  | "sphere"
  | "cube"
  | "capsule"
  | "screen"
  | "hexagon"
  | "dome"
  | "shield"
  | "cloud"
  | "cat"
  | "octagon"
  | "headset";

interface RobotShape {
  head: string;
  body: string;
  back: string;
  visor: { x: number; y: number; width: number; height: number; radius: number };
}

const BUST = "M 56 214 C 56 172 82 150 120 150 C 158 150 184 172 184 214 Z";
const BLOCK = "M 62 214 V 170 Q 62 152 80 152 H 160 Q 178 152 178 170 V 214 Z";
const TRAPEZOID = "M 48 214 L 76 152 H 164 L 192 214 Z";
const PILL = "M 66 214 V 186 C 66 164 90 152 120 152 C 150 152 174 164 174 186 V 214 Z";
const LETTERS =
  "M 99 174 V 189 M 99 174 H 103.5 A 3.7 3.7 0 0 1 103.5 181.5 H 99 M 99 181.5 H 105 A 3.7 3.7 0 0 1 105 189 H 99 M 126 177 C 124.5 174 115.5 174 115.5 178 C 115.5 182.2 126 180.8 126 185.2 C 126 189.4 117 189.4 114.5 186.2 M 131 174 V 189";

function ears(x: number, y: number, width: number, height: number): string {
  const ear = (left: number) => `<rect x="${left}" y="${y}" width="${width}" height="${height}" rx="${width / 2}"/>`;
  return ear(x) + ear(240 - x - width);
}

function antenna(top: number, base: number): string {
  return `<rect x="117" y="${top}" width="6" height="${base - top}" rx="3"/><circle cx="120" cy="${top}" r="8"/>`;
}

function visor(x: number, y: number, width: number, height: number, radius: number): RobotShape["visor"] {
  return { x, y, width, height, radius };
}

const SHAPES: Readonly<Record<RobotShapeId, RobotShape>> = {
  classic: {
    head: '<rect x="50" y="36" width="140" height="102" rx="38"/>',
    back: ears(40, 68, 18, 38),
    body: BUST,
    visor: visor(62, 47, 116, 66, 26),
  },
  sphere: {
    head: '<circle cx="120" cy="86" r="62"/>',
    back: antenna(14, 40),
    body: PILL,
    visor: visor(74, 58, 92, 56, 28),
  },
  cube: {
    head: '<rect x="54" y="32" width="132" height="108" rx="12"/>',
    back: ears(38, 70, 22, 32),
    body: BLOCK,
    visor: visor(66, 48, 108, 62, 6),
  },
  capsule: {
    head: '<rect x="68" y="20" width="104" height="124" rx="52"/>',
    back: ears(56, 66, 16, 44),
    body: BUST,
    visor: visor(76, 52, 88, 56, 24),
  },
  screen: {
    head: '<rect x="30" y="48" width="180" height="92" rx="22"/>',
    back: '<path d="M 88 52 L 66 22 L 74 17 L 98 50 Z M 152 52 L 174 22 L 166 17 L 142 50 Z"/><circle cx="68" cy="20" r="8"/><circle cx="172" cy="20" r="8"/>',
    body: BLOCK,
    visor: visor(42, 59, 156, 66, 14),
  },
  hexagon: {
    head: '<path d="M 78 30 H 162 L 198 86 L 162 142 H 78 L 42 86 Z" stroke-linejoin="round" stroke-width="12"/>',
    back: "",
    body: TRAPEZOID,
    visor: visor(70, 56, 100, 60, 18),
  },
  dome: {
    head: '<path d="M 48 128 V 100 C 48 56 80 30 120 30 C 160 30 192 56 192 100 V 128 Q 192 142 178 142 H 62 Q 48 142 48 128 Z"/>',
    back: antenna(12, 34),
    body: PILL,
    visor: visor(62, 70, 116, 52, 24),
  },
  shield: {
    head: '<path d="M 46 48 Q 46 32 62 32 H 178 Q 194 32 194 48 L 176 118 Q 168 146 120 146 Q 72 146 64 118 Z"/>',
    back: ears(36, 54, 16, 34),
    body: TRAPEZOID,
    visor: visor(64, 50, 112, 56, 22),
  },
  cloud: {
    head: '<path d="M 70 142 C 40 142 30 106 52 92 C 40 62 68 38 90 50 C 98 22 142 22 150 50 C 172 38 200 62 188 92 C 210 106 200 142 170 142 Z"/>',
    back: "",
    body: BUST,
    visor: visor(70, 66, 100, 58, 28),
  },
  cat: {
    head: '<rect x="48" y="48" width="144" height="94" rx="40"/>',
    back: '<path d="M 56 80 L 56 22 Q 58 14 66 19 L 106 54 Z M 184 80 L 184 22 Q 182 14 174 19 L 134 54 Z" stroke-linejoin="round"/>',
    body: BUST,
    visor: visor(62, 63, 116, 62, 26),
  },
  octagon: {
    head: '<path d="M 82 28 H 158 L 190 60 V 112 L 158 144 H 82 L 50 112 V 60 Z" stroke-linejoin="round" stroke-width="10"/>',
    back: ears(32, 70, 20, 32),
    body: BLOCK,
    visor: visor(66, 62, 108, 46, 10),
  },
  headset: {
    head: '<rect x="58" y="44" width="124" height="98" rx="46"/>',
    back: `<path d="M 52 90 C 48 8 192 8 188 90 L 176 90 C 176 28 64 28 64 90 Z"/>${ears(36, 70, 28, 52)}`,
    body: PILL,
    visor: visor(70, 60, 100, 60, 28),
  },
};

export const ROBOT_SHAPE_IDS: readonly RobotShapeId[] = [
  "classic",
  "sphere",
  "cube",
  "capsule",
  "screen",
  "hexagon",
  "dome",
  "shield",
  "cloud",
  "cat",
  "octagon",
  "headset",
];

export const ROBOT_VIEW_BOXES: Readonly<Record<AppLogoForm, string>> = {
  full: "-30 -36 280 346",
  head: "12 -20 216 196",
};

export interface RobotShapeOptions {
  shape: RobotShapeId;
  color: string;
  eye: string;
  form: AppLogoForm;
  expression: AppLogoExpression;
  idPrefix: string;
  waving?: boolean;
  walking?: boolean;
}

const JOINT = "#4a536e";
const METAL = "#1c2130";
const METAL_EDGE = "#8d98b5";
const LIGHT = "#38d6ff";

type Paint = (markup: string, shade: "light" | "dark") => string;

function led(id: string, x: number, y: number, radius: number): string {
  return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${LIGHT}" filter="url(#${id}-glow)"/>`;
}

function socket(id: string, x: number, y: number, radius: number): string {
  return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${JOINT}"/>${led(id, x, y, radius * 0.32)}`;
}

function finger(x: number, y: number, angle: number, lengths: readonly number[], width: number, bend: number): string {
  let offset = 0;
  const segments = lengths.map((length, index) => {
    const thickness = width - index * 0.6;
    const segment =
      `<g transform="translate(0 ${-offset}) rotate(${bend * index})">` +
      `<rect x="${-thickness / 2}" y="${-length - 1.5}" width="${thickness}" height="${length + 2}" rx="${thickness * 0.42}" fill="${METAL}" stroke="${METAL_EDGE}" stroke-width=".9"/>` +
      `<rect x="${-thickness / 2 + 1.8}" y="${-length + 0.6}" width="${thickness * 0.24}" height="${length - 3.5}" rx="1.2" fill="#fff" fill-opacity=".34"/></g>`;
    offset += length;
    return segment;
  });
  return `<g transform="translate(${x} ${y}) rotate(${angle})">${segments.join("")}</g>`;
}

function palm(): string {
  return (
    finger(-9.5, -9, -22, [9.5, 8.5, 7.5], 9.6, -2) +
    finger(-3.2, -12.5, -7, [11, 9.5, 8], 9.8, -1) +
    finger(4.2, -12.5, 8, [10.5, 9.5, 8], 9.8, 1) +
    finger(10.5, -8.5, 24, [9, 8, 7], 9.2, 2) +
    finger(-11, 4, -70, [11, 9.5], 10.6, 11) +
    `<path d="M -14.5 -8 Q -11 -17 0 -17 Q 12 -17 15.5 -8 Q 17 6 9 13 H -8 Q -17 6 -14.5 -8 Z" fill="${METAL}" stroke="${METAL_EDGE}" stroke-width=".9"/>` +
    '<path d="M -9.5 -7 Q 0 -12 10.5 -6.5 Q 11.5 4 5 8 H -5 Q -11 3 -9.5 -7 Z" fill="#2c3449"/>' +
    `<circle cx="0.5" cy="-0.5" r="5" fill="${METAL}" stroke="${METAL_EDGE}" stroke-width="1.4"/>`
  );
}

function cuff(paint: Paint): string {
  return `${paint('<rect x="-11" y="10" width="22" height="9" rx="4"/>', "light")}<rect x="-9" y="19" width="18" height="4" rx="2" fill="${JOINT}"/>`;
}

function limb(paint: Paint, x1: number, y1: number, x2: number, y2: number): string {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI - 90;
  const shell = `<path d="M -7 ${length * 0.24} Q -11 ${length * 0.55} -8 ${length - 3} H 8 Q 11 ${length * 0.55} 7 ${length * 0.24} Q 0 ${length * 0.14} -7 ${length * 0.24} Z"/>`;
  return (
    `<g transform="translate(${x1} ${y1}) rotate(${angle})">` +
    `<rect x="-4.5" y="0" width="9" height="${length}" rx="4.5" fill="${JOINT}"/>${paint(shell, "light")}</g>`
  );
}

function leg(id: string, paint: Paint, side: 1 | -1): string {
  const x = (value: number) => 120 + side * value;
  return (
    `<path d="M ${x(15)} 230 L ${x(36)} 246 L ${x(31)} 266" fill="none" stroke="${JOINT}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>` +
    socket(id, x(36), 246, 9) +
    paint(
      `<path d="M ${x(8)} 288 C ${x(6)} 256 ${x(20)} 252 ${x(34)} 252 C ${x(52)} 252 ${x(66)} 266 ${x(66)} 288 Q ${x(37)} 298 ${x(8)} 288 Z"/>`,
      "light",
    ) +
    `<path d="M ${x(8)} 288 Q ${x(37)} 298 ${x(66)} 288 L ${x(64)} 296 Q ${x(37)} 305 ${x(10)} 296 Z" fill="${JOINT}"/>` +
    `<path d="M ${x(22)} 264 Q ${x(30)} 258 ${x(44)} 261" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="3.4" stroke-linecap="round"/>`
  );
}

const WAVE_MOTION =
  '<animateTransform attributeName="transform" type="rotate" dur="3.2s" repeatCount="indefinite" values="0 80 170;0 80 170;-13 80 170;8 80 170;-13 80 170;8 80 170;0 80 170" keyTimes="0;.45;.55;.65;.75;.85;1"/>';

function swing(values: string, duration: string): string {
  return `<animateTransform attributeName="transform" type="rotate" dur="${duration}" repeatCount="indefinite" values="${values}" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>`;
}

function walkingBody(id: string, paint: Paint, eye: string): string {
  const arm =
    socket(id, 160, 170, 9) +
    `<path d="M 160 170 L 182 186" stroke="${JOINT}" stroke-width="9" stroke-linecap="round"/>` +
    limb(paint, 182, 186, 190, 216) +
    socket(id, 182, 186, 8) +
    `<g transform="translate(193 231) rotate(166)">${cuff(paint)}<g transform="scale(.92)">${palm()}</g></g>`;
  const step = (side: 1 | -1, values: string) => `<g>${swing(values, "1s")}${leg(id, paint, side)}</g>`;
  return (
    `<rect x="102" y="136" width="36" height="22" rx="8" fill="${JOINT}"/>` +
    step(-1, "22 105 230;-22 105 230;22 105 230") +
    `<g transform="translate(240 0) scale(-1 1)"><g>${swing("-22 160 170;24 160 170;-22 160 170", "1s")}${arm}</g></g>` +
    step(1, "-22 135 230;22 135 230;-22 135 230") +
    `<rect x="98" y="218" width="44" height="20" rx="10" fill="${JOINT}"/>` +
    torso(id, paint, eye) +
    `<g>${swing("-24 160 170;22 160 170;-24 160 170", "1s")}${arm}</g>`
  );
}

function torso(id: string, paint: Paint, eye: string): string {
  return (
    paint(
      '<path d="M 72 174 Q 74 152 96 152 H 144 Q 166 152 168 174 Q 170 216 144 229 Q 120 237 96 229 Q 70 216 72 174 Z"/>',
      "light",
    ) +
    '<path d="M 80 172 Q 84 160 100 158" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="4" stroke-linecap="round"/>' +
    led(id, 81, 209, 2.4) +
    led(id, 159, 209, 2.4) +
    led(id, 120, 225, 2.8) +
    '<rect x="88" y="172" width="64" height="29" rx="11" fill="#0d1428"/>' +
    `<path class="app-logo-letters" transform="translate(4.9 5)" d="${LETTERS}" fill="none" style="stroke:${eye}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" filter="url(#${id}-glow)"/>`
  );
}

function chibiBody(id: string, paint: Paint, eye: string, waving: boolean): string {
  const wave =
    "<g>" +
    (waving ? WAVE_MOTION : "") +
    `<path d="M 80 170 L 42 188" stroke="${JOINT}" stroke-width="9" stroke-linecap="round"/>` +
    limb(paint, 42, 188, 10, 154) +
    socket(id, 42, 188, 8) +
    socket(id, 80, 170, 9) +
    `<g transform="translate(4 138) rotate(-22) scale(1.14)">${cuff(paint)}${palm()}</g></g>`;
  const rest =
    socket(id, 160, 170, 9) +
    `<path d="M 160 170 L 182 186" stroke="${JOINT}" stroke-width="9" stroke-linecap="round"/>` +
    limb(paint, 182, 186, 190, 216) +
    socket(id, 182, 186, 8) +
    `<g transform="translate(193 231) rotate(166)">${cuff(paint)}<g transform="scale(.92)">${palm()}</g></g>`;
  return (
    `<rect x="102" y="136" width="36" height="22" rx="8" fill="${JOINT}"/>` +
    leg(id, paint, -1) +
    leg(id, paint, 1) +
    `<rect x="98" y="218" width="44" height="20" rx="10" fill="${JOINT}"/>` +
    wave +
    rest +
    torso(id, paint, eye)
  );
}

function grownVisor(source: RobotShape["visor"]): RobotShape["visor"] {
  const height = source.height + 11;
  return visor(source.x - 5, source.y - 3, source.width + 10, height, Math.min(34, height / 2));
}

function face(options: RobotShapeOptions, area: RobotShape["visor"]): string {
  const { eye, expression, idPrefix: id } = options;
  const centerX = area.x + area.width / 2 + (options.walking === true ? 7 : 0);
  const centerY = area.y + area.height / 2 - 5;
  const radius = Math.min(17, area.height * 0.23);
  const look = APP_LOGO_EXPRESSION_SHAPES[expression];
  const round = expression === "neutral" || expression === "surprised";
  const oneEye = (side: "left" | "right", x: number) => {
    const size = expression === "surprised" ? radius * 1.12 : radius;
    const drawn = round
      ? `<circle class="app-logo-eye app-logo-eye-${side}" r="${size + 2.5}" fill="${eye}" fill-opacity=".28"/>` +
        `<circle class="app-logo-eye app-logo-eye-${side}" r="${size}" fill="url(#${id}-iris)" filter="url(#${id}-glow)"/>` +
        `<circle class="app-logo-eye app-logo-eye-core app-logo-eye-${side}" cx="${-size * 0.35}" cy="${-size * 0.38}" r="${size * 0.14}" fill="#fff" fill-opacity=".85"/>`
      : `<path class="app-logo-eye app-logo-eye-${side}" transform="scale(${radius / 11})" d="${look.shape}" style="fill:${eye}" filter="url(#${id}-glow)"/>`;
    return `<g class="app-logo-eye-motion"><g transform="translate(${x} ${centerY})">${drawn}</g></g>`;
  };
  const mouthY = centerY + radius + 8;
  const mouth =
    expression === "surprised"
      ? `<circle cx="${centerX}" cy="${mouthY + 3}" r="3.6" fill="none" style="stroke:${eye}" stroke-width="2.8"/>`
      : `<path d="M ${centerX - 9} ${mouthY} Q ${centerX} ${mouthY + (expression === "attentive" ? 3 : 8)} ${centerX + 9} ${mouthY}" fill="none" style="stroke:${eye}" stroke-width="3.6" stroke-linecap="round"/>`;
  return `<g class="app-logo-eyes">${oneEye("left", centerX - 29)}${oneEye("right", centerX + 29)}${mouth}</g>`;
}

function headphones(id: string, area: RobotShape["visor"]): string {
  const middle = area.y + area.height / 2;
  const pod = (x: number) =>
    `<rect x="${x}" y="${middle - 23}" width="17" height="46" rx="8.5" fill="#141926" stroke="#6b7690"/><rect x="${x + 6}" y="${middle - 12}" width="5" height="24" rx="2.5" fill="${LIGHT}" filter="url(#${id}-glow)"/>`;
  return pod(area.x - 20) + pod(area.x + area.width + 3);
}

function fullRobot(options: RobotShapeOptions, paint: Paint, head: string): string {
  const { eye, idPrefix: id, walking } = options;
  const placed = `<g transform="translate(120 150) scale(1.24) translate(-120 -146)">${head}</g>`;
  if (walking !== true) return chibiBody(id, paint, eye, options.waving === true) + placed;
  const bob =
    '<animateTransform attributeName="transform" type="translate" dur=".5s" repeatCount="indefinite" values="0 0;0 -7;0 0"/>';
  return `<g>${bob}${walkingBody(id, paint, eye)}${placed}</g>`;
}

export function robotShapeBody(options: RobotShapeOptions): string {
  const { color, eye, idPrefix: id } = options;
  const shape = SHAPES[options.shape];
  const area = grownVisor(shape.visor);
  const { x, y, width, height, radius } = area;
  const paint: Paint = (markup, shade) =>
    `<g style="fill:${color};stroke:${color}">${markup}</g><g fill="url(#${id}-${shade})" stroke="url(#${id}-${shade})">${markup}</g>`;
  const head =
    paint(shape.back, "dark") +
    paint(shape.head, "light") +
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="#0d1428"/>` +
    `<path d="M ${x + 10} ${y + height * 0.42} Q ${x + 16} ${y + 7} ${x + width / 2} ${y + 5} Q ${x + 34} ${y + 14} ${x + 10} ${y + height * 0.42} Z" fill="#fff" fill-opacity=".14"/>` +
    `<g clip-path="url(#${id}-visor)">${face(options, area)}</g>` +
    headphones(id, area) +
    `<path d="M ${x + 8} ${y - 4} Q ${x + 26} ${y - 11} ${x + 62} ${y - 9}" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="4.5" stroke-linecap="round"/>`;
  return (
    "<defs>" +
    `<linearGradient id="${id}-light" gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="300"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>` +
    `<linearGradient id="${id}-dark" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="232"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>` +
    `<radialGradient id="${id}-iris"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${eye}"/><stop offset="1" stop-color="${eye}" stop-opacity=".75"/></radialGradient>` +
    `<filter id="${id}-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>` +
    `<clipPath id="${id}-visor"><rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}"/></clipPath>` +
    "</defs>" +
    (options.form === "full" ? fullRobot(options, paint, head) : head)
  );
}
