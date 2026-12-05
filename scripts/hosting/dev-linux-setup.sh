#!/usr/bin/env bash
set -euo pipefail

BUN_VERSION="1.4.2"
PROJECT_DIR="${1:-$PWD}"

if [ "$(id -u)" -eq 0 ]; then
  SUDO=""
else
  SUDO="sudo"
fi

if ! command -v git >/dev/null 2>&1 || ! command -v curl >/dev/null 2>&1; then
  $SUDO apt-get update
  $SUDO DEBIAN_FRONTEND=noninteractive apt-get install --yes --no-install-recommends ca-certificates curl git
fi

if [ ! -f "$PROJECT_DIR/package.json" ]; then
  echo "package.json not found in $PROJECT_DIR" >&2
  echo "usage: $0 [project-dir]" >&2
  exit 1
fi

if [ -r /etc/os-release ]; then
  . /etc/os-release
else
  echo "/etc/os-release not found; this scripted setup needs Ubuntu" >&2
  exit 1
fi

if [ "${ID:-}" != "ubuntu" ]; then
  echo "This script installs packages for Ubuntu 24.04; found ${ID:-unknown}." >&2
  echo "Install the packages of scripts/hosting/packages.txt by hand, then run this script again." >&2
fi

PACKAGES=(
  ca-certificates curl git unzip xz-utils ripgrep tini
  build-essential python3 pkg-config
  xvfb xauth dbus dbus-x11 gnome-keyring libsecret-1-0
  x11-utils x11-xserver-utils at-spi2-core
  openbox hsetroot fonts-dejavu-core fonts-noto-color-emoji
  libasound2t64 libgbm1 libgtk-3-0t64 libnss3 libxss1
  libcap2 libcurl4t64 libevdev2 libglib2.0-0t64 libnuma1 libpulse0 libssl3t64
  libva2 libx11-6 libxcb-shm0 libxcb-xfixes0 libxcb1
  bubblewrap socat libatomic1
)

$SUDO apt-get update
$SUDO DEBIAN_FRONTEND=noninteractive apt-get install --yes --no-install-recommends "${PACKAGES[@]}"

if ! command -v bun >/dev/null 2>&1 || [ "$(bun --version)" != "$BUN_VERSION" ]; then
  curl -fsSL https://bun.sh/install | bash -s "bun-v$BUN_VERSION"
  export BUN_INSTALL="${BUN_INSTALL:-$HOME/.bun}"
  export PATH="$BUN_INSTALL/bin:$PATH"
fi

cd "$PROJECT_DIR"
bun install --frozen-lockfile
bun run dev:prepare

echo
echo "Environment ready in $PROJECT_DIR"
echo "Start the app on the virtual display:"
echo "  cd $PROJECT_DIR && ./scripts/hosting/dev-linux.sh app"
