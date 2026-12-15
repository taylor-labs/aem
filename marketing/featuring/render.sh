#!/bin/sh
# Render the featuring artwork to PNG: 4320×1080 (4:1) and 3840×2160 (16:9).
# Needs Firefox installed in /Applications.
set -e
cd "$(dirname "$0")"
FF="/Applications/Firefox.app/Contents/MacOS/firefox"
PROFILE="$(mktemp -d)"
URL="file://$PWD/artwork.html"
"$FF" --headless --profile "$PROFILE" --no-remote --window-size=4320,1080 --screenshot "$PWD/aem-featuring-4320x1080.png" "$URL#wide"
"$FF" --headless --profile "$PROFILE" --no-remote --window-size=3840,2160 --screenshot "$PWD/aem-featuring-3840x2160.png" "$URL#hd"
rm -rf "$PROFILE"
sips -g pixelWidth -g pixelHeight aem-featuring-*.png
