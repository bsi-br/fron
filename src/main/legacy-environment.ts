const LEGACY_PREFIX = "BSIBOT_";
const CURRENT_PREFIX = "BSIBOT_";

for (const [name, value] of Object.entries(process.env)) {
  if (!name.startsWith(LEGACY_PREFIX) || value === undefined) continue;
  const current = `${CURRENT_PREFIX}${name.slice(LEGACY_PREFIX.length)}`;
  if (process.env[current] === undefined) process.env[current] = value;
}
