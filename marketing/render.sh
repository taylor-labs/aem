#!/bin/sh
# Render marketing/banner.html to PNG (3000×1000, i.e. 1500×500 @2x), light and dark.
# Needs Firefox installed in /Applications.
set -e
cd "$(dirname "$0")"
FF="/Applications/Firefox.app/Contents/MacOS/firefox"
PROFILE="$(mktemp -d)"
URL="file://$PWD/banner.html"
"$FF" --headless --profile "$PROFILE" --no-remote --window-size=3000,1000 --screenshot "$PWD/banner-light.png" "$URL#2x"
"$FF" --headless --profile "$PROFILE" --no-remote --window-size=3000,1000 --screenshot "$PWD/banner-dark.png" "$URL#dark-2x"
rm -rf "$PROFILE"
sips -g pixelWidth -g pixelHeight banner-light.png banner-dark.png
