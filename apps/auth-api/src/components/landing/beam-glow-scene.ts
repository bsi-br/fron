const MAX_PIXEL_RATIO = 1.5;
const DESCENT_MS = 900;
const STREAK_COUNT = 70;
const SPARK_COUNT = 150;
const FLOOR_REACH = 160;

export interface BeamGlowParts {
  host: HTMLElement;
  canvas: HTMLCanvasElement;
  surface: HTMLElement;
  position: number;
  color: string;
  still: boolean;
  onImpact: () => void;
}

interface Particle {
  offset: number;
  phase: number;
  speed: number;
  size: number;
}

type Rgb = readonly [number, number, number];

function parseColor(color: string): Rgb {
  const value = Number.parseInt(color.replace("#", ""), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function tint([red, green, blue]: Rgb, alpha: number, white = 0): string {
  const mix = (channel: number) => Math.round(channel + (255 - channel) * white);
  return `rgba(${mix(red)}, ${mix(green)}, ${mix(blue)}, ${alpha})`;
}

function scatter(count: number): Particle[] {
  return Array.from({ length: count }, () => ({
    offset: Math.random() - Math.random(),
    phase: Math.random(),
    speed: 0.35 + Math.random(),
    size: 0.5 + Math.random(),
  }));
}

export function mountBeamGlow(parts: BeamGlowParts): () => void {
  const context = parts.canvas.getContext("2d");
  if (!context) {
    parts.onImpact();
    return () => {};
  }
  const rgb = parseColor(parts.color);
  const streaks = scatter(STREAK_COUNT);
  const sparks = scatter(SPARK_COUNT);
  const area = { width: 0, height: 0, x: 0, floor: 0, left: 0, right: 0 };
  let frame: number | undefined;
  let startedAt: number | undefined;
  let struck = false;
  let visible = true;

  const measure = () => {
    const host = parts.host.getBoundingClientRect();
    const surface = parts.surface.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
    area.width = host.width;
    area.height = host.height;
    area.left = surface.left - host.left;
    area.right = area.left + surface.width;
    area.x = area.left + surface.width * parts.position;
    area.floor = parts.surface.offsetTop - parts.host.offsetTop;
    parts.canvas.width = Math.round(host.width * ratio);
    parts.canvas.height = Math.round(host.height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  const glow = (x: number, y: number, radiusX: number, radiusY: number, inner: string, outer: string) => {
    context.save();
    context.translate(x, y);
    context.scale(radiusX, radiusY);
    const fill = context.createRadialGradient(0, 0, 0, 0, 0, 1);
    fill.addColorStop(0, inner);
    fill.addColorStop(1, outer);
    context.fillStyle = fill;
    context.fillRect(-1, -1, 2, 2);
    context.restore();
  };

  const column = (reach: number, halfWidth: number, sway: number, color: string) => {
    const fill = context.createLinearGradient(area.x + sway - halfWidth, 0, area.x + sway + halfWidth, 0);
    fill.addColorStop(0, tint(rgb, 0));
    fill.addColorStop(0.5, color);
    fill.addColorStop(1, tint(rgb, 0));
    context.fillStyle = fill;
    context.fillRect(area.x + sway - halfWidth, 0, halfWidth * 2, reach);
  };

  const draw = (time: number, progress: number) => {
    const seconds = time / 1000;
    const reach = area.floor * progress;
    const pulse = 0.88 + 0.12 * Math.sin(seconds * 2.3) + 0.05 * Math.sin(seconds * 7.1);
    context.globalCompositeOperation = "source-over";
    context.clearRect(0, 0, area.width, area.height);
    context.globalCompositeOperation = "lighter";

    column(reach, 190, Math.sin(seconds * 0.9) * 8, tint(rgb, 0.3 * pulse));
    column(reach, 72, Math.sin(seconds * 1.7) * 5, tint(rgb, 0.6 * pulse));
    column(reach, 28, Math.sin(seconds * 3.1) * 2, tint(rgb, 0.9, 0.5));
    column(reach, 10 + 3 * pulse, 0, tint(rgb, 1, 0.95));

    for (const streak of streaks) {
      const travel = (streak.phase + seconds * streak.speed * 0.55) % 1;
      const y = travel * area.floor;
      if (y > reach) continue;
      const x = area.x + streak.offset * 46 + Math.sin(seconds * 2 + streak.phase * 12) * 3;
      const length = 40 + streak.size * 70;
      const fill = context.createLinearGradient(0, y - length, 0, y);
      fill.addColorStop(0, tint(rgb, 0, 0.6));
      fill.addColorStop(1, tint(rgb, 0.75, 0.6));
      context.fillStyle = fill;
      context.fillRect(x, y - length, streak.size * 1.6, length);
    }

    for (const spark of sparks) {
      const travel = (spark.phase + seconds * spark.speed * 0.09) % 1;
      const y = travel * area.floor;
      if (y > reach) continue;
      const spread = spark.offset * 260;
      const x = area.x + spread + Math.sin(seconds * spark.speed + spark.phase * 20) * 10;
      const twinkle = 0.5 + 0.5 * Math.sin(seconds * 4 * spark.speed + spark.phase * 40);
      const fade = (1 - Math.abs(spark.offset)) * travel;
      context.fillStyle = tint(rgb, fade * twinkle, 0.35);
      context.beginPath();
      context.arc(x, y, spark.size * 1.5, 0, Math.PI * 2);
      context.fill();
    }

    if (progress >= 1) {
      const settle = Math.min(1, startedAt === undefined ? 1 : (time - startedAt - DESCENT_MS) / 600);
      const strength = (parts.still ? 1 : settle) * pulse;
      const span = area.right - area.left;
      glow(area.x, area.floor, 340, 150, tint(rgb, 0.75 * strength, 0.15), tint(rgb, 0));
      glow(area.x, area.floor, span * 0.95, 34, tint(rgb, 0.95 * strength, 0.4), tint(rgb, 0));
      glow(area.x, area.floor, 170, 20, tint(rgb, strength, 0.95), tint(rgb, 0, 0.5));
      glow(area.x, area.floor, span * 0.9, 4, tint(rgb, strength, 0.9), tint(rgb, 0));
      glow(area.right, area.floor + 70, 26, 150, tint(rgb, 0.7 * strength, 0.5), tint(rgb, 0));
    }

    context.globalCompositeOperation = "destination-in";
    const fadeOut = context.createLinearGradient(0, 0, 0, area.floor + FLOOR_REACH);
    fadeOut.addColorStop(0, "rgba(0, 0, 0, 0)");
    fadeOut.addColorStop(0.3, "rgba(0, 0, 0, 1)");
    fadeOut.addColorStop(area.floor / (area.floor + FLOOR_REACH), "rgba(0, 0, 0, 1)");
    fadeOut.addColorStop(1, "rgba(0, 0, 0, 0)");
    context.fillStyle = fadeOut;
    context.fillRect(0, 0, area.width, area.height);
  };

  const strike = () => {
    if (struck) return;
    struck = true;
    parts.onImpact();
  };

  const tick = (time: number) => {
    startedAt ??= time;
    const linear = Math.min(1, (time - startedAt) / DESCENT_MS);
    if (linear >= 1) strike();
    draw(time, linear * linear);
    frame = visible ? window.requestAnimationFrame(tick) : undefined;
  };

  const redraw = () => {
    measure();
    if (parts.still) draw(0, 1);
  };

  const resize = new ResizeObserver(redraw);
  resize.observe(parts.host);
  resize.observe(parts.surface);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
    if (visible && frame === undefined && !parts.still) frame = window.requestAnimationFrame(tick);
  });
  sight.observe(parts.host);
  redraw();
  if (parts.still) strike();
  else frame = window.requestAnimationFrame(tick);

  return () => {
    resize.disconnect();
    sight.disconnect();
    if (frame !== undefined) window.cancelAnimationFrame(frame);
  };
}
