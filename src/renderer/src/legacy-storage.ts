const LEGACY_PREFIX = "bsibot:";
const CURRENT_PREFIX = "bsibot:";

export function migrateLegacyStorageKeys(): void {
  const legacyKeys: string[] = [];
  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);
    if (key !== null && key.startsWith(LEGACY_PREFIX)) legacyKeys.push(key);
  }
  for (const key of legacyKeys) {
    const current = `${CURRENT_PREFIX}${key.slice(LEGACY_PREFIX.length)}`;
    if (localStorage.getItem(current) !== null) continue;
    const value = localStorage.getItem(key);
    if (value !== null) localStorage.setItem(current, value);
  }
}
