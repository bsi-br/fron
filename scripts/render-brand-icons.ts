import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { createBsiBotLogger } from "@bsibot/logging";
import sharp from "sharp";
import {
  APP_LOGO_EYE_COLORS,
  APP_LOGO_EYE_SHAPE,
  APP_LOGO_TILE_COLORS,
  type AppLogoForm,
  appLogoSvg,
} from "../packages/brand/src/app-logo-shape";

const logger = createBsiBotLogger("render-brand-icons");

const HEAD_BELOW = 96;
const SAFE_AREA = 1288 / 1600;

interface Look {
  tile: string | null;
  eye: string;
}

const PRODUCTION: Look = { tile: APP_LOGO_TILE_COLORS.production, eye: APP_LOGO_EYE_COLORS.production };
const DEV: Look = { tile: APP_LOGO_TILE_COLORS.dev, eye: APP_LOGO_EYE_COLORS.dev };
const PREVIEW: Look = { tile: APP_LOGO_TILE_COLORS.preview, eye: APP_LOGO_EYE_COLORS.preview };

const LOGO_COLORS: Readonly<Record<string, string>> = {
  beige: "#edcec3",
  gold: "#dcba70",
  gray: "#b4b4b4",
  green: "#7cc68a",
  lavender: "#d6adf2",
  pink: "#dba3bd",
  rose: "#d99293",
  terracotta: "#cb9071",
  white: "#ffffff",
};

function formFor(size: number): AppLogoForm {
  return size < HEAD_BELOW ? "head" : "full";
}

async function render(look: Look, size: number, form: AppLogoForm = formFor(size)): Promise<Buffer> {
  return sharp(Buffer.from(appLogoSvg({ ...look, size, form })))
    .png()
    .toBuffer();
}

async function safeArea(look: Look, canvas: number): Promise<Buffer> {
  const inner = Math.round(canvas * SAFE_AREA);
  const offset = Math.round((canvas - inner) / 2);
  return sharp({ create: { width: canvas, height: canvas, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: await render(look, inner), left: offset, top: offset }])
    .png()
    .toBuffer();
}

async function bareOnCanvas(eye: string, canvas: number, span: number): Promise<Buffer> {
  const side = Math.round(canvas * span);
  const offset = Math.round((canvas - side) / 2);
  return sharp({ create: { width: canvas, height: canvas, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: await render({ tile: null, eye }, side, "full"), left: offset, top: offset }])
    .png()
    .toBuffer();
}

function silhouetteSvg(color: string, size: number): string {
  const eye = (x: number) =>
    `<path transform="translate(${x} 117) scale(1.5)" d="${APP_LOGO_EYE_SHAPE}" fill="${color}"/>`;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 240 240">` +
    `<mask id="visor"><rect width="240" height="240" fill="#fff"/><rect x="52" y="62" width="136" height="104" rx="38" fill="#000"/></mask>` +
    `<g mask="url(#visor)" fill="${color}"><rect x="22" y="92" width="22" height="56" rx="11"/><rect x="196" y="92" width="22" height="56" rx="11"/><rect x="34" y="44" width="172" height="152" rx="56"/></g>` +
    `${eye(92)}${eye(148)}</svg>`
  );
}

async function silhouette(color: string, size: number): Promise<Buffer> {
  return sharp(Buffer.from(silhouetteSvg(color, size)))
    .png()
    .toBuffer();
}

function ico(images: ReadonlyArray<{ size: number; data: Buffer }>): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries = Buffer.alloc(16 * images.length);
  let offset = header.length + entries.length;
  images.forEach((image, index) => {
    const at = index * 16;
    entries.writeUInt8(image.size >= 256 ? 0 : image.size, at);
    entries.writeUInt8(image.size >= 256 ? 0 : image.size, at + 1);
    entries.writeUInt16LE(1, at + 4);
    entries.writeUInt16LE(32, at + 6);
    entries.writeUInt32LE(image.data.length, at + 8);
    entries.writeUInt32LE(offset, at + 12);
    offset += image.data.length;
  });
  return Buffer.concat([header, entries, ...images.map((image) => image.data)]);
}

function icns(chunks: ReadonlyArray<{ type: string; data: Buffer }>): Buffer {
  const body = chunks.map((chunk) => {
    const head = Buffer.alloc(8);
    head.write(chunk.type, 0, "ascii");
    head.writeUInt32BE(chunk.data.length + 8, 4);
    return Buffer.concat([head, chunk.data]);
  });
  const total = 8 + body.reduce((sum, part) => sum + part.length, 0);
  const head = Buffer.alloc(8);
  head.write("icns", 0, "ascii");
  head.writeUInt32BE(total, 4);
  return Buffer.concat([head, ...body]);
}

async function icoFor(look: Look): Promise<Buffer> {
  const sizes = [16, 24, 32, 48, 64, 128, 256];
  return ico(await Promise.all(sizes.map(async (size) => ({ size, data: await render(look, size) }))));
}

const ICNS_TYPES: ReadonlyArray<readonly [string, number]> = [
  ["icp4", 16],
  ["icp5", 32],
  ["icp6", 64],
  ["ic07", 128],
  ["ic08", 256],
  ["ic09", 512],
  ["ic10", 1024],
  ["ic11", 32],
  ["ic12", 64],
  ["ic13", 256],
  ["ic14", 512],
];

async function icnsFor(look: Look): Promise<Buffer> {
  const chunks: { type: string; data: Buffer }[] = [];
  const sized = new Map<number, Buffer>();
  for (const [type, size] of ICNS_TYPES) {
    const data = sized.get(size) ?? (await safeArea(look, size));
    sized.set(size, data);
    chunks.push({ type, data });
  }
  return icns(chunks);
}

const written: string[] = [];

async function write(path: string, data: Buffer | string): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, data);
  written.push(path);
}

async function desktop(): Promise<void> {
  for (const [name, look] of [
    ["production", PRODUCTION],
    ["preview", PREVIEW],
    ["dev", DEV],
  ] as const) {
    await write(`build/icon-${name}.png`, await render(look, name === "dev" ? 512 : 1600));
    await write(`build/icon-${name}-macos-safe-area.png`, await safeArea(look, 1600));
    await write(`build/icon-${name}.ico`, await icoFor(look));
    await write(`src/renderer/src/assets/bsibot-logo-${name}.png`, await render(look, 1600));
  }
  await write("build/icon.ico", await icoFor(PRODUCTION));
  await write("build/icon-production.icns", await icnsFor(PRODUCTION));
  await write("build/icon-production.icon/Assets/eyes.png", await bareOnCanvas(PRODUCTION.eye, 1024, 1));
  for (const [name, color] of Object.entries(LOGO_COLORS)) {
    const look: Look = { tile: color, eye: APP_LOGO_EYE_COLORS.production };
    await write(`build/logo-colors/icon-${name}.png`, await render(look, 1600));
    await write(`build/logo-colors/icon-${name}-macos-safe-area.png`, await safeArea(look, 1600));
  }
  await write("build/macos/tray/trayTemplate.png", await silhouette("#000000", 18));
  await write("build/macos/tray/trayTemplate@2x.png", await silhouette("#000000", 36));
  await write("build/macos/tray/tray-template.svg", `${silhouetteSvg("#000", 18)}\n`);
}

async function site(): Promise<void> {
  const base = "apps/auth-api/public";
  await write(`${base}/apple-touch-icon.png`, await render(PRODUCTION, 180));
  await write(`${base}/favicon-32x32.png`, await render(PRODUCTION, 32));
  await write(
    `${base}/favicon.ico`,
    ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await render(PRODUCTION, size) })))),
  );
  await write(`${base}/icon-192x192.png`, await render(PRODUCTION, 192));
  await write(`${base}/icon-512x512.png`, await render(PRODUCTION, 512));
  for (const size of [16, 32, 48, 128]) {
    await write(`apps/browser-extension/public/icons/icon-${size}.png`, await render(PRODUCTION, size));
  }
}

async function mobile(): Promise<void> {
  const base = "apps/mobile/assets";
  await write(`${base}/icons/app-icon.png`, await render(PRODUCTION, 1024));
  await write(`${base}/icons/android-adaptive-background.png`, await solid("#88bbea", 1024));
  await write(`${base}/icons/android-adaptive-eyes.png`, await bareOnCanvas(PRODUCTION.eye, 1024, 0.84));
  await write(`${base}/icons/notification-icon.png`, await silhouette("#ffffff", 96));
  await write(`${base}/icons/app-icon.icon/Assets/eyes.png`, await bareOnCanvas(PRODUCTION.eye, 1024, 1));
  await write(`${base}/splash/eyes.png`, await bareOnCanvas(PRODUCTION.eye, 960, 0.62));
}

async function solid(color: string, size: number): Promise<Buffer> {
  return sharp({ create: { width: size, height: size, channels: 4, background: color } })
    .png()
    .toBuffer();
}

await desktop();
await site();
await mobile();
logger.info(`Wrote ${written.length} files.`);
for (const path of written) logger.info(path);
