#!/bin/bash
# Install preferred third-party Omarchy plugins once per machine.
# Update later with: omarchy plugin update --yes

set -euo pipefail

command -v omarchy >/dev/null 2>&1 || { echo "omarchy not found; skipping plugins"; exit 0; }

install_plugin() {
    [ -d "$HOME/.config/omarchy/plugins/$1" ] || omarchy plugin add "$2" --yes
}

install_plugin typecraft.omacast https://github.com/typecraft-dev/oma-cast.git

# omacast's native search helper keeps typing responsive; without it, matching
# runs on the shell's UI thread. Rebuild after `omarchy plugin update`.
if command -v cargo >/dev/null 2>&1; then
    "$HOME/.config/omarchy/plugins/typecraft.omacast/bin/build-search"
fi
