#!/usr/bin/env bash
# HyperFrames and its browser (from the cache when there), FFmpeg
set -e; export HYPERFRAMES_NO_TELEMETRY=1; mkdir -p ~/hf; cd ~/hf
[ -x node_modules/.bin/hyperframes ] || { npm init -y >/dev/null; npm i --no-audit --no-fund hyperframes@0.10.70 >/dev/null 2>&1; }
npx hyperframes browser ensure >/dev/null 2>&1 || true
command -v ffmpeg >/dev/null || { [ -x ~/hf/ff/ffmpeg ] || { mkdir -p ~/hf/ff; npm i --prefix ~/hf/ffp ffmpeg-static ffprobe-static >/dev/null 2>&1; cp ~/hf/ffp/node_modules/ffmpeg-static/ffmpeg ~/hf/ff/; cp ~/hf/ffp/node_modules/ffprobe-static/bin/linux/x64/ffprobe ~/hf/ff/; chmod +x ~/hf/ff/*; }; echo "$HOME/hf/ff" >> "$GITHUB_PATH"; }
