#!/usr/bin/env bash
set -euo pipefail

MODE="${1:-app}"
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
DISPLAY_NUMBER="${BSIBOT_DEV_DISPLAY:-:99}"
Xvfb "$DISPLAY_NUMBER" -screen 0 1600x1000x24 >/dev/null 2>&1 &
XVFB_PID=$!

cleanup() {
  kill "$XVFB_PID" 2>/dev/null || true
}
trap cleanup EXIT

for _ in $(seq 1 50); do
  if xdpyinfo -display "$DISPLAY_NUMBER" >/dev/null 2>&1; then
    break
  fi
  sleep 0.1
done

export DISPLAY="$DISPLAY_NUMBER"
export BUN_INSTALL="${BUN_INSTALL:-$HOME/.bun}"
export PATH="$BUN_INSTALL/bin:$PATH"

cd "$PROJECT_DIR"
case "$MODE" in
  app) exec bun run dev ;;
  api) exec bun run dev:api ;;
  *)
    echo "usage: $0 [app|api]" >&2
    exit 1
    ;;
esac
