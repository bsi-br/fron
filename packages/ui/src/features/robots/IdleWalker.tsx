import { createSignal, onSettled, Show } from "solid-js";
import fronWalking from "../../assets/robots/fron-walking.webp";
import { prefersReducedMotion } from "../../utils";

const IDLE_MS = 60_000;
const CROSSING_MS = 18_000;
const ACTIVITY = ["pointermove", "pointerdown", "keydown", "wheel"] as const;

export function IdleWalker(props: { idleMs?: number }) {
  const [walking, setWalking] = createSignal(false);
  onSettled(() => {
    if (prefersReducedMotion()) return;
    let timer = 0;
    const rest = () => {
      setWalking(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setWalking(true), props.idleMs ?? IDLE_MS);
    };
    for (const name of ACTIVITY) window.addEventListener(name, rest, { capture: true, passive: true });
    rest();
    return () => {
      window.clearTimeout(timer);
      for (const name of ACTIVITY) window.removeEventListener(name, rest, { capture: true });
    };
  });
  return (
    <Show when={walking()}>
      <Walker />
    </Show>
  );
}

function Walker() {
  let picture: HTMLImageElement | undefined;
  onSettled(() => {
    if (!picture || typeof picture.animate !== "function") return;
    const crossing = picture.animate(
      [{ transform: "translateX(-100%)" }, { transform: `translateX(${window.innerWidth}px)` }],
      { duration: CROSSING_MS, iterations: Number.POSITIVE_INFINITY },
    );
    return () => crossing.cancel();
  });
  return (
    <img
      ref={(element) => (picture = element)}
      src={fronWalking}
      alt=""
      aria-hidden="true"
      draggable={false}
      style={{
        position: "fixed",
        left: "0",
        bottom: "0",
        height: "min(38vh, 320px)",
        "pointer-events": "none",
        "z-index": "var(--bsibot-layer-dialog)",
      }}
    />
  );
}
