import { createEffect } from "solid-js";
import { RobotRain } from "../robots/RobotRain";
import type { CrewPile } from "./crew-pile";

export interface CrewHop {
  delay: number;
  length: number;
}

const LEAVE: CrewHop = { delay: 0, length: 500 };

interface CrewPileStageProps {
  pile: CrewPile;
  start: number;
  hop?: boolean;
  onHop?: (hop: CrewHop) => void;
}

export function CrewPileStage(props: CrewPileStageProps) {
  createEffect(
    () => [props.hop, props.onHop] as const,
    ([hop, onHop]) => {
      if (hop) onHop?.(LEAVE);
    },
  );
  return <RobotRain reduced={props.pile.reduced} />;
}
