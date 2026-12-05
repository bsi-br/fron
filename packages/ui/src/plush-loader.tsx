import { APP_LOGO_TILE_COLORS, type AppLogoExpression } from "@bsibot/brand/app-logo-shape";
import { ROBOT_EYE_SWATCHES } from "@bsibot/brand/robot-avatar";
import { ROBOT_VIEW_BOXES, robotShapeBody } from "@bsibot/brand/robot-shapes";
import { createMemo, For } from "solid-js";
import ballLilac from "./assets/plush/ball-lilac.webp";
import ballMint from "./assets/plush/ball-mint.webp";
import ballPink from "./assets/plush/ball-pink.webp";
import { cx } from "./utils";

export type PlushMascotFace = "idle" | "wide" | "wink" | "happy";

const BALLS = [ballLilac, ballMint, ballPink];

const FACE_EXPRESSIONS: Readonly<Record<PlushMascotFace, AppLogoExpression>> = {
  idle: "neutral",
  wide: "surprised",
  wink: "neutral",
  happy: "happy",
};

let mascotCount = 0;

export function PlushMascot(props: { face?: PlushMascotFace; class?: string }) {
  mascotCount += 1;
  const mascotId = `plush-robot-${mascotCount}`;
  const markup = createMemo(() =>
    robotShapeBody({
      shape: "classic",
      color: APP_LOGO_TILE_COLORS.production,
      eye: ROBOT_EYE_SWATCHES.cyan,
      form: "full",
      expression: FACE_EXPRESSIONS[props.face ?? "idle"],
      idPrefix: mascotId,
    }),
  );
  return (
    <span class={cx("ui-plush-mascot", props.class)} data-face={props.face ?? "idle"} aria-hidden="true">
      <span class="ui-plush-body">
        <svg class="ui-plush-body-image" viewBox={ROBOT_VIEW_BOXES.full} aria-hidden="true">
          <g innerHTML={markup()} />
        </svg>
      </span>
    </span>
  );
}

export interface PlushLoaderProps {
  size?: number;
  layout?: "row" | "stack";
  label?: string;
  class?: string;
}

export function PlushLoader(props: PlushLoaderProps) {
  return (
    <span
      class={cx("ui-plush-loader", props.class)}
      data-layout={props.layout ?? "row"}
      style={{ "--ui-plush-size": `${props.size ?? 32}px` }}
      role="status"
      aria-label={props.label}
      aria-hidden={props.label ? undefined : "true"}
    >
      <PlushMascot />
      <span class="ui-plush-balls" aria-hidden="true">
        <For each={BALLS}>{(src) => <img class="ui-plush-ball" src={src} alt="" draggable={false} />}</For>
      </span>
    </span>
  );
}
