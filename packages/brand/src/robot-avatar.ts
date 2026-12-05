import type { AppLogoExpression, AppLogoForm } from "./app-logo-shape";
import { ROBOT_SHAPE_IDS, type RobotShapeId } from "./robot-shapes";

export type RobotEyeColor = "cyan" | "green" | "orange" | "white";

export interface RobotAvatarStyle {
  eye: RobotEyeColor;
  form: AppLogoForm;
  expression: AppLogoExpression;
  shape: RobotShapeId;
}

export const ROBOT_EYE_COLORS: readonly RobotEyeColor[] = ["cyan", "green", "orange", "white"];
export const ROBOT_FORMS: readonly AppLogoForm[] = ["head", "full"];
export const ROBOT_EXPRESSIONS: readonly AppLogoExpression[] = ["neutral", "happy", "attentive", "surprised"];

export const ROBOT_EYE_SWATCHES: Readonly<Record<RobotEyeColor, string>> = {
  cyan: "#22d3ee",
  green: "#2ee58a",
  orange: "#ffa21f",
  white: "#ffffff",
};

const ROBOT_SEED_PATTERN = /^(.+):robot:([a-z]+):([a-z]+):([a-z]+)(?::([a-z]+))?$/;

export function defaultRobotAvatarStyle(baseSeed: string): RobotAvatarStyle {
  let hash = 0x811c9dc5;
  for (let index = 0; index < baseSeed.length; index += 1) {
    hash ^= baseSeed.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  const shape = ROBOT_SHAPE_IDS[(hash >>> 0) % ROBOT_SHAPE_IDS.length] ?? "classic";
  return { eye: "cyan", form: "full", expression: "neutral", shape };
}

export function parseRobotAvatarSeed(seed: string): { baseSeed: string; style: RobotAvatarStyle } {
  const match = ROBOT_SEED_PATTERN.exec(seed);
  const eye = ROBOT_EYE_COLORS.find((option) => option === match?.[2]);
  const form = ROBOT_FORMS.find((option) => option === match?.[3]);
  const expression = ROBOT_EXPRESSIONS.find((option) => option === match?.[4]);
  const baseSeed = match?.[1];
  if (!baseSeed || !eye || !form || !expression) return { baseSeed: seed, style: defaultRobotAvatarStyle(seed) };
  const shape = ROBOT_SHAPE_IDS.find((option) => option === match?.[5]) ?? defaultRobotAvatarStyle(baseSeed).shape;
  return { baseSeed, style: { eye, form, expression, shape } };
}

export function robotAvatarSeed(seed: string, style: RobotAvatarStyle): string {
  const { baseSeed } = parseRobotAvatarSeed(seed);
  const standard = defaultRobotAvatarStyle(baseSeed);
  const isStandard =
    style.eye === standard.eye &&
    style.form === standard.form &&
    style.expression === standard.expression &&
    style.shape === standard.shape;
  return isStandard ? baseSeed : `${baseSeed}:robot:${style.eye}:${style.form}:${style.expression}:${style.shape}`;
}
