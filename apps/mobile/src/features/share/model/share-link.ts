export function isIncomingShareLink(path: string): boolean {
  try {
    const url = new URL(path);
    return url.protocol === "bsibot:" && url.host === "expo-sharing";
  } catch {
    return false;
  }
}
