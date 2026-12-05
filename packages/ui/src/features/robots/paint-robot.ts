const painted = new Map<string, Promise<string>>();

export function paintRobot(source: string, color: string): Promise<string> {
  const key = `${source}${color}`;
  const known = painted.get(key);
  if (known) return known;
  const made = new Promise<string>((resolve) => {
    const image = new Image();
    image.onload = () => resolve(paintShell(image, color) ?? source);
    image.onerror = () => resolve(source);
    image.src = source;
  });
  painted.set(key, made);
  return made;
}

function paintShell(image: HTMLImageElement, color: string): string | null {
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context || canvas.width === 0) return null;
  context.drawImage(image, 0, 0);
  const frame = context.getImageData(0, 0, canvas.width, canvas.height);
  tintShell(
    frame.data,
    [1, 3, 5].map((at) => Number.parseInt(color.slice(at, at + 2), 16)),
  );
  context.putImageData(frame, 0, 0);
  return canvas.toDataURL("image/webp", 0.9);
}

function tintShell(data: Uint8ClampedArray, tint: readonly number[]): void {
  for (let pixel = 0; pixel < data.length; pixel += 4) {
    const red = data[pixel] ?? 0;
    const green = data[pixel + 1] ?? 0;
    const blue = data[pixel + 2] ?? 0;
    const spread = Math.max(red, green, blue) - Math.min(red, green, blue);
    const light = 0.299 * red + 0.587 * green + 0.114 * blue;
    const shell = unit((light - 82) / 55) * (1 - unit((spread - 22) / 40));
    if (shell <= 0) continue;
    const gloss = Math.max(0, (light - 212) / 43) * 0.7;
    for (let channel = 0; channel < 3; channel += 1) {
      const toned = Math.min(255, (tint[channel] ?? 255) * (light / 205));
      const value = toned + (255 - toned) * gloss;
      data[pixel + channel] = (data[pixel + channel] ?? 0) * (1 - shell) + value * shell;
    }
  }
}

function unit(value: number): number {
  return Math.min(1, Math.max(0, value));
}
