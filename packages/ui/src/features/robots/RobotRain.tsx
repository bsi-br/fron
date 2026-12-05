import { AVATAR_COLOR_CHOICES } from "@bsibot/brand/bloub-avatar";
import { createSignal, For, onSettled } from "solid-js";
import { useText } from "../../text";
import { paintRobot } from "./paint-robot";
import { ROBOT_MODELS, type RobotModel } from "./robot-models";

const MAX_ROBOTS = 90;
const BLINKING_EVERY = 3;

interface RainRobot {
  model: RobotModel;
  color: string;
  size: number;
  left: number;
  bottom: number;
  layer: number;
  delay: number;
  fall: number;
  drift: number;
  swing: number;
  height: number;
  blinks: boolean;
}

export function planRobotRain(width: number, height: number, random: () => number = Math.random): RainRobot[] {
  const columns = Math.max(5, Math.round(width / 150));
  const size = Math.min((width / columns) * 1.45, 220);
  const step = (width - size) / (columns - 1);
  const rise = size * 0.56;
  const rows = Math.ceil((height - size * 0.55) / rise) + 1;
  const slots: { row: number; column: number }[] = [];
  for (let row = 0; row < rows; row += 1) {
    const line = Array.from({ length: columns - (row % 2) }, (_, column) => ({ row, column, order: random() }));
    slots.push(...line.sort((a, b) => a.order - b.order));
  }
  const shown = slots.slice(0, MAX_ROBOTS);
  const gap = Math.min(110, 7000 / Math.max(1, shown.length));
  return shown.flatMap(({ row, column }, index) => {
    const model = ROBOT_MODELS[(column + row * 5) % ROBOT_MODELS.length];
    const choice = AVATAR_COLOR_CHOICES[(column * 5 + row * 3) % AVATAR_COLOR_CHOICES.length];
    if (!model || !choice) return [];
    const bottom = row * rise - size * 0.04;
    return [
      {
        model,
        color: choice.swatch,
        size,
        left: column * step + ((row % 2) * step) / 2 + (random() - 0.5) * 14,
        bottom,
        layer: rows - row,
        delay: index * gap + random() * 160,
        fall: 2500 + random() * 700,
        drift: (random() - 0.5) * 140,
        swing: 5 + random() * 5,
        height: height - bottom + size,
        blinks: index % BLINKING_EVERY === 0,
      },
    ];
  });
}

export function RobotRain(props: { reduced: boolean }) {
  let frame: HTMLDivElement | undefined;
  const [robots, setRobots] = createSignal<RainRobot[]>([]);
  const { t } = useText();
  onSettled(() => {
    const width = frame?.clientWidth || window.innerWidth;
    const height = frame?.clientHeight || window.innerHeight;
    setRobots(planRobotRain(width, height));
  });
  return (
    <>
      <div ref={(element) => (frame = element)} class="robot-rain" aria-hidden="true">
        <For each={robots()}>{(robot) => <FallingRobot robot={robot} reduced={props.reduced} />}</For>
      </div>
      <p class="robot-rain-credit">{t("account.robotImages.credit")}</p>
    </>
  );
}

function FallingRobot(props: { robot: RainRobot; reduced: boolean }) {
  let unit: HTMLDivElement | undefined;
  let canopy: SVGSVGElement | undefined;
  let body: HTMLDivElement | undefined;
  let picture: HTMLImageElement | undefined;
  const [landed, setLanded] = createSignal(false);
  onSettled(() => {
    const robot = props.robot;
    let alive = true;
    void paintRobot(robot.model.source, robot.color).then((url) => {
      if (alive && picture) picture.src = url;
    });
    if (props.reduced || !unit || !canopy || !body || typeof unit.animate !== "function") {
      setLanded(true);
      return () => {
        alive = false;
      };
    }
    const { delay, fall, drift, swing, height } = robot;
    const animations = [
      unit.animate(
        [
          { transform: `translate(${drift}px, ${-height}px) rotate(${swing}deg)` },
          { transform: `translate(${-drift * 0.5}px, ${-height * 0.66}px) rotate(${-swing}deg)`, offset: 0.34 },
          { transform: `translate(${drift * 0.3}px, ${-height * 0.33}px) rotate(${swing * 0.7}deg)`, offset: 0.67 },
          { transform: "translate(0, 0) rotate(0deg)" },
        ],
        { duration: fall, delay, easing: "cubic-bezier(.3,.15,.6,.95)", fill: "both" },
      ),
      body.animate(
        [
          { transform: "scale(1,1)" },
          { transform: "scale(1.1,.86)", offset: 0.25 },
          { transform: "scale(.96,1.05) translateY(-4%)", offset: 0.55 },
          { transform: "scale(1,1)" },
        ],
        { duration: 520, delay: delay + fall },
      ),
    ];
    const folding = canopy.animate(
      [
        { transform: "translateY(0) scale(1)", opacity: 1 },
        { transform: `translate(${drift > 0 ? 30 : -30}%, 55%) scale(1.05, .18)`, opacity: 0 },
      ],
      { duration: 520, delay: delay + fall, easing: "ease-in", fill: "forwards" },
    );
    folding.onfinish = () => setLanded(true);
    return () => {
      alive = false;
      for (const animation of [...animations, folding]) animation.cancel();
    };
  });
  return (
    <div
      ref={(element) => (unit = element)}
      class="robot-rain-unit"
      style={{
        width: `${props.robot.size}px`,
        left: `${props.robot.left}px`,
        bottom: `${props.robot.bottom}px`,
        "z-index": String(props.robot.layer),
      }}
    >
      <svg
        ref={(element) => (canopy = element)}
        class={["robot-rain-canopy", { "robot-rain-canopy-gone": landed() }]}
        viewBox="0 0 200 150"
        aria-hidden="true"
      >
        <path
          d="M12 74 C16 22 56 4 100 4 C144 4 184 22 188 74 C174 62 154 62 144 74 C132 62 112 62 100 74 C88 62 68 62 56 74 C46 62 26 62 12 74 Z"
          fill={props.robot.color}
        />
        <path
          d="M56 74 C60 30 78 8 100 4 C122 8 140 30 144 74 C132 62 112 62 100 74 C88 62 68 62 56 74 Z"
          fill="white"
          fill-opacity=".3"
        />
        <path
          class="robot-rain-lines"
          d="M12 74 L86 148 M56 74 L92 148 M100 74 L100 148 M144 74 L108 148 M188 74 L114 148"
        />
      </svg>
      <div ref={(element) => (body = element)} class="robot-rain-body">
        <img ref={(element) => (picture = element)} src={props.robot.model.source} alt="" draggable={false} />
        {props.robot.blinks && landed() && !props.reduced ? (
          <For each={props.robot.model.eyes}>
            {(eye) => (
              <i
                class="robot-rain-lid"
                style={{
                  left: `${(eye.x - eye.width * 0.62) * 100}%`,
                  top: `${(eye.y - eye.height * 0.62) * 100}%`,
                  width: `${eye.width * 124}%`,
                  height: `${eye.height * 124}%`,
                  "animation-delay": `${props.robot.delay % 3000}ms`,
                }}
              />
            )}
          </For>
        ) : null}
      </div>
    </div>
  );
}
