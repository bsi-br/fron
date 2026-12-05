import { prefersReducedMotion } from "@bsibot/ui/utils";
import { type Component, onSettled } from "solid-js";
import { mountBeamGlow } from "./beam-glow-scene";

export interface LandingBeamProps {
  surface: () => HTMLElement | undefined;
  beamPosition: number;
  source?: () => HTMLElement | undefined;
  avoid?: () => readonly Element[];
  color: string;
  start?: Promise<void>;
  onImpact?: () => void;
  class?: string;
}

const LaserFlow = Object.values(
  import.meta.glob<Component<LandingBeamProps>>("../../vendor/laser-flow/LandingLaserFlow.tsx", {
    eager: true,
    import: "LandingLaserFlow",
  }),
)[0];

export function LandingBeam(props: LandingBeamProps) {
  if (LaserFlow) return <LaserFlow {...props} />;
  return <LandingBeamGlow {...props} />;
}

function LandingBeamGlow(props: LandingBeamProps) {
  let host: HTMLDivElement | undefined;
  let canvas: HTMLCanvasElement | undefined;

  onSettled(() => {
    const surface = props.surface();
    if (!host || !canvas || !surface) {
      props.onImpact?.();
      return;
    }
    const parts = {
      host,
      canvas,
      surface,
      position: props.beamPosition,
      color: props.color,
      still: prefersReducedMotion(),
      onImpact: () => props.onImpact?.(),
    };
    let alive = true;
    let unmount: (() => void) | undefined;
    void Promise.resolve(props.start).then(() => {
      if (alive) unmount = mountBeamGlow(parts);
    });
    return () => {
      alive = false;
      unmount?.();
    };
  });

  return (
    <div ref={host} class="landing-beam landing-beam-glow" aria-hidden="true">
      <canvas ref={canvas} class="landing-beam-canvas" />
    </div>
  );
}
