#!/bin/sh
# Renders static/images/<name>.mmd to <name>.svg, with the options of
# <name>.mermaid.json if it exists.
#
# mermaid-cli measures the text with its own copy of Open Sans, so the SVG
# does not depend on the fonts of the machine and CI can check it. The font
# is not embedded into the SVG: the website loads Open Sans.
set -eu
cd "$(dirname "$0")/.."

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
# Ubuntu 24.04 does not allow the Chrome sandbox for unprivileged users.
echo '{ "args": ["--no-sandbox"] }' > "$tmp/puppeteer.json"

for mmd in static/images/*.mmd; do
    name=${mmd%.mmd}
    set -- -i "$mmd" -o "$name.svg" -b transparent --svgId "$(basename "$name")" \
        -p "$tmp/puppeteer.json" --no-font-embed --quiet
    if [ -f "$name.mermaid.json" ]; then
        set -- "$@" -c "$name.mermaid.json"
    fi
    echo "$mmd -> $name.svg"
    npx --no-install mmdc "$@"
done
