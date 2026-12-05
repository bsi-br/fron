import type { AvatarMood } from "@bsibot/brand/bloub-avatar-motion";
import { parseRobotAvatarSeed, ROBOT_EYE_SWATCHES } from "@bsibot/brand/robot-avatar";
import { ROBOT_VIEW_BOXES, robotShapeBody } from "@bsibot/brand/robot-shapes";
import type { AgentStepActivity, AvatarColor, AvatarHue } from "@bsibot/contracts/ipc";
import { prefersReducedMotion } from "@bsibot/ui/utils";
import type { ExpressionId } from "@norbert_bodziony/bloub";
import type { PlushTransition } from "@norbert_bodziony/bloub/plush";
import { createEffect, createMemo, createSignal, onSettled, Show } from "solid-js";
import { useAmbientMotion } from "../../ambient-motion";
import { type AvatarMotion, bloubAvatarProfile, type SupportedAvatarSilhouetteId } from "../../bloub-avatar";
import type { AgentProfile } from "../../data";
import { documentFocused } from "../../document-focus";
import { documentStillFaces } from "../../document-rendering";
import { observeOnScreen } from "../../on-screen";

const FULL_ROBOT_MIN_WIDTH = 56;
const BLINK_PERIOD_MS = 4_800;
const BLINK_MS = 180;
const LOOK_PERIOD_MS = 1_300;
const LOOK_RANGE = { x: 9, y: 6 };
const HOVER_GROUP = "[data-avatar-hover], button, a, [role='button'], [role='link'], [role='menuitem']";
const STATIC_MOTIONS: ReadonlySet<AvatarMotion> = new Set(["hover", "idle"]);

interface EyePose {
  x: number;
  y: number;
  scaleY: number;
  scaleX: number;
  opacity: number;
}

const REST_POSE: EyePose = { x: 0, y: 0, scaleY: 1, scaleX: 1, opacity: 1 };

const MOOD_POSES: Readonly<Record<AvatarMood, EyePose>> = {
  idle: REST_POSE,
  working: REST_POSE,
  connecting: REST_POSE,
  waiting: { x: 0, y: -1.5, scaleY: 1.18, scaleX: 1.1, opacity: 1 },
  failed: { x: 0, y: 3, scaleY: 0.5, scaleX: 1, opacity: 0.55 },
  responded: { x: 0, y: 0, scaleY: 0.78, scaleX: 1.05, opacity: 1 },
  asleep: { x: 0, y: 2, scaleY: 0.1, scaleX: 1.1, opacity: 0.7 },
};

const BUSY_MOODS: ReadonlySet<AvatarMood> = new Set(["working", "connecting"]);

interface AgentAvatarProps {
  agent?: Pick<AgentProfile, "avatarSeed" | "avatarHue" | "avatarColor" | "avatarUrl"> | undefined;
  seed?: string | undefined;
  hue?: AvatarHue | null;
  color?: AvatarColor | null | undefined;
  url?: string | null | undefined;
  motion?: AvatarMotion;
  mood?: AvatarMood;
  animationOffset?: number;
  shape?: SupportedAvatarSilhouetteId;
  expression?: ExpressionId;
  transition?: PlushTransition;
  followPointer?: boolean;
  workingFaces?: boolean;
  activity?: AgentStepActivity | null | undefined;
  eyeScale?: number;
  class?: string;
  style?: Record<string, string>;
}

let robotCount = 0;

export function AgentAvatar(props: AgentAvatarProps) {
  const seed = createMemo(() => props.seed ?? props.agent?.avatarSeed ?? "agent");
  const hue = createMemo(() => (props.hue !== undefined ? props.hue : (props.agent?.avatarHue ?? null)));
  const color = createMemo(() =>
    props.color !== undefined || props.hue !== undefined ? (props.color ?? null) : (props.agent?.avatarColor ?? null),
  );
  const motion = () => props.motion ?? "hover";
  const url = createMemo(() => (props.url !== undefined ? props.url : (props.agent?.avatarUrl ?? null)));
  const mood = (): AvatarMood => props.mood ?? "idle";
  const [imageFailed, setImageFailed] = createSignal(false);
  createEffect(
    () => url(),
    () => {
      setImageFailed(false);
    },
  );
  const className = () => `agent-avatar agent-avatar-motion-${motion()} ${props.class ?? ""}`;
  return (
    <Show
      when={url() && !imageFailed()}
      fallback={
        <GeneratedAvatar
          seed={seed()}
          hue={hue()}
          color={color()}
          motion={motion()}
          mood={mood()}
          animationOffset={props.animationOffset}
          followPointer={props.followPointer === true}
          activity={props.activity ?? null}
          class={className()}
          style={props.style}
        />
      }
    >
      <span
        class={`${className()} agent-avatar-custom`}
        style={{ ...props.style }}
        data-avatar="image"
        data-mood={mood()}
        aria-hidden="true"
      >
        <AvatarImage url={url()} onFailed={() => setImageFailed(true)} />
      </span>
    </Show>
  );
}

function AvatarImage(props: { url: string | null; onFailed: () => void }) {
  return <img src={props.url ?? ""} alt="" draggable={false} onError={() => props.onFailed()} />;
}

function GeneratedAvatar(props: {
  seed: string;
  hue: AvatarHue | null;
  color: AvatarColor | null;
  motion: AvatarMotion;
  mood: AvatarMood;
  animationOffset?: number | undefined;
  followPointer: boolean;
  activity: AgentStepActivity | null;
  class: string;
  style?: Record<string, string> | undefined;
}) {
  robotCount += 1;
  const robotId = `agent-robot-${robotCount}`;
  const [compact, setCompact] = createSignal(true);
  const robotStyle = createMemo(() => parseRobotAvatarSeed(props.seed).style);
  const form = () => (compact() ? "head" : robotStyle().form);
  let element: HTMLSpanElement | undefined;
  let eyes: SVGGElement[] = [];
  const [interacting, setInteracting] = createSignal(false);
  const [prefersReduced, setPrefersReduced] = createSignal(prefersReducedMotion());
  const [onScreen, setOnScreen] = createSignal(true);
  const [blinking, setBlinking] = createSignal(false);
  const [look, setLook] = createSignal({ x: 0, y: 0 });
  const [pointer, setPointer] = createSignal({ x: 0, y: 0 });
  const reducedMotion = () => prefersReduced() || documentStillFaces();
  const ambientMotion = useAmbientMotion();
  const busy = () => BUSY_MOODS.has(props.mood) || props.activity !== null;
  const animated = () =>
    !reducedMotion() &&
    onScreen() &&
    ((props.followPointer && documentFocused()) ||
      (busy() && ambientMotion()) ||
      (!STATIC_MOTIONS.has(props.motion) && documentFocused()) ||
      interacting());
  const lively = () => !compact() && !reducedMotion() && onScreen();
  const markup = createMemo(() =>
    robotShapeBody({
      shape: robotStyle().shape,
      color: bloubAvatarProfile(props.seed, props.hue, props.color).color,
      eye: ROBOT_EYE_SWATCHES[robotStyle().eye],
      form: form(),
      expression: robotStyle().expression,
      idPrefix: robotId,
      waving: !compact() && !reducedMotion(),
    }),
  );
  const winking = () => interacting() && props.mood === "idle" && !reducedMotion();

  const pose = createMemo((): EyePose => {
    const base = MOOD_POSES[props.mood];
    return {
      x: base.x + pointer().x + look().x,
      y: base.y + pointer().y + look().y,
      scaleY: blinking() ? 0.08 : base.scaleY,
      scaleX: base.scaleX,
      opacity: base.opacity,
    };
  });

  function applyPose(): void {
    const current = pose();
    eyes.forEach((eye, index) => {
      const closed = winking() && index === 0 ? 0.08 : current.scaleY;
      eye.style.transformBox = "fill-box";
      eye.style.transformOrigin = "center";
      eye.style.transition = "transform 160ms cubic-bezier(0.23, 1, 0.32, 1), opacity 160ms linear";
      eye.style.transform = `translate(${current.x}px, ${current.y}px) scale(${current.scaleX}, ${closed})`;
      eye.style.opacity = String(current.opacity);
    });
  }

  createEffect(
    () => {
      markup();
      pose();
      winking();
    },
    () => {
      eyes = element ? [...element.querySelectorAll<SVGGElement>(".app-logo-eye-motion")] : [];
      applyPose();
    },
  );

  createEffect(
    () => (animated() || lively()) && props.mood !== "asleep" && props.mood !== "failed",
    (blinks) => {
      if (!blinks) return;
      const offset = (props.animationOffset ?? 0) * 1_000;
      let endTimer = 0;
      const blink = () => {
        setBlinking(true);
        endTimer = window.setTimeout(() => setBlinking(false), BLINK_MS);
      };
      const first = window.setTimeout(blink, 900 + (offset % 2_400));
      const every = window.setInterval(blink, BLINK_PERIOD_MS);
      return () => {
        window.clearTimeout(first);
        window.clearInterval(every);
        window.clearTimeout(endTimer);
        setBlinking(false);
      };
    },
  );

  createEffect(
    () => animated() && busy(),
    (looking) => {
      if (!looking) {
        setLook({ x: 0, y: 0 });
        return;
      }
      let step = 0;
      const sweep = [
        { x: -LOOK_RANGE.x, y: 0 },
        { x: LOOK_RANGE.x, y: -LOOK_RANGE.y / 2 },
        { x: 0, y: LOOK_RANGE.y },
        { x: LOOK_RANGE.x / 2, y: 0 },
      ];
      const timer = window.setInterval(() => {
        step = (step + 1) % sweep.length;
        setLook(sweep[step] ?? { x: 0, y: 0 });
      }, LOOK_PERIOD_MS);
      return () => {
        window.clearInterval(timer);
        setLook({ x: 0, y: 0 });
      };
    },
  );

  createEffect(
    () => (props.followPointer && animated()) || lively(),
    (following) => {
      if (!following || !element) {
        setPointer({ x: 0, y: 0 });
        return;
      }
      const target = element;
      const move = (event: PointerEvent) => {
        const bounds = target.getBoundingClientRect();
        const dx = (event.clientX - (bounds.left + bounds.width / 2)) / Math.max(bounds.width, 1);
        const dy = (event.clientY - (bounds.top + bounds.height / 2)) / Math.max(bounds.height, 1);
        setPointer({
          x: Math.max(-1, Math.min(1, dx)) * LOOK_RANGE.x,
          y: Math.max(-1, Math.min(1, dy)) * LOOK_RANGE.y,
        });
      };
      document.addEventListener("pointermove", move);
      return () => {
        document.removeEventListener("pointermove", move);
        setPointer({ x: 0, y: 0 });
      };
    },
  );

  onSettled(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const syncReducedMotion = () => setPrefersReduced(media?.matches ?? false);
    syncReducedMotion();
    media?.addEventListener?.("change", syncReducedMotion);
    const stopObservingVisibility = element ? observeOnScreen(element, setOnScreen) : undefined;
    const measure = () => {
      const width = element?.offsetWidth ?? 0;
      setCompact(width < FULL_ROBOT_MIN_WIDTH);
    };
    const sizeObserver = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(measure);
    if (element) sizeObserver?.observe(element);
    measure();

    const group = element?.closest<HTMLElement>(`${HOVER_GROUP}, [tabindex]`);
    const interactionTarget = group?.matches(HOVER_GROUP) ? group : element;
    const startInteraction = () => setInteracting(true);
    const stopInteraction = () => setInteracting(false);
    const startFocusInteraction = (event: FocusEvent) => {
      if (event.target instanceof Element && event.target.matches(":focus-visible")) startInteraction();
    };
    const stopFocusInteraction = (event: FocusEvent) => {
      if (!(event.relatedTarget instanceof Node) || !interactionTarget?.contains(event.relatedTarget)) {
        stopInteraction();
      }
    };
    interactionTarget?.addEventListener("pointerenter", startInteraction);
    interactionTarget?.addEventListener("pointerleave", stopInteraction);
    interactionTarget?.addEventListener("focusin", startFocusInteraction);
    interactionTarget?.addEventListener("focusout", stopFocusInteraction);

    return () => {
      stopObservingVisibility?.();
      sizeObserver?.disconnect();
      media?.removeEventListener?.("change", syncReducedMotion);
      interactionTarget?.removeEventListener("pointerenter", startInteraction);
      interactionTarget?.removeEventListener("pointerleave", stopInteraction);
      interactionTarget?.removeEventListener("focusin", startFocusInteraction);
      interactionTarget?.removeEventListener("focusout", stopFocusInteraction);
    };
  });

  return (
    <span
      ref={element}
      class={`${props.class} agent-avatar-bloub`}
      style={props.style}
      data-avatar="generated"
      data-mood={props.mood}
      aria-hidden="true"
    >
      <svg class="bloub-avatar-svg" viewBox={ROBOT_VIEW_BOXES[form()]} width="100%" height="100%" aria-hidden="true">
        <g innerHTML={markup()} />
      </svg>
    </span>
  );
}
