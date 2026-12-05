import { type Dirent, existsSync, readdirSync, renameSync } from "node:fs";
import { join } from "node:path";

const LEGACY_PREFIX = "FronBot";
const CURRENT_PREFIX = "FronBot";

export function migrateLegacyUserDataDirectory(appDataPath: string): void {
  let entries: Dirent[];
  try {
    entries = readdirSync(appDataPath, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const name = entry.name;
    if (name !== LEGACY_PREFIX && !name.startsWith(`${LEGACY_PREFIX} `)) continue;
    const currentPath = join(appDataPath, `${CURRENT_PREFIX}${name.slice(LEGACY_PREFIX.length)}`);
    if (existsSync(currentPath)) continue;
    try {
      renameSync(join(appDataPath, name), currentPath);
    } catch {}
  }
}
