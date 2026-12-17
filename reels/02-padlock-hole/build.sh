#!/bin/sh
# One command: Reel #2 "Tiny hole, big job" (Tablet Sketch Explainer), 43.5 s, 1080x1920, 24 fps.
set -e
LIB=${LIB:-/root/lemo-opuscar}
export LIB
HERE=$(cd "$(dirname "$0")" && pwd)
PY="$LIB/.venv/bin/python"
NAME=padlock-hole
WORKERS=${WORKERS:-2}
cd "$LIB"
[ -f "$HERE/glyphs.json" ] || "$PY" "$HERE/tools/skeleton.py"
python3 "$HERE/tools/assemble.py"                                   # tools/page.js -> index.html
NEED=""; for i in 01 02 03 04 05 06 07 08 09 10; do [ -f "$HERE/voice/v$i.wav" ] || NEED=1; done
[ -z "$NEED" ] || "$PY" core/tts/tts.py "$HERE/voice/lines.json" "$HERE/voice"
"$PY" core/tts/asr_check.py "$HERE/voice/lines.json" "$HERE/voice" --lang en
"$PY" "$HERE/tools/cues.py"
node core/render/events.mjs "$HERE"
node "$HERE/tools/render_chunks.mjs" "$HERE" "$HERE/out/video.mp4" 24 "$WORKERS" 120   # fresh browser every 120 frames
"$PY" "$HERE/mix.py"
sh "$HERE/tools/master.sh" "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/$NAME.mp4"   # -14 LUFS (works on ffmpeg 6)
node core/render/readcheck.mjs "$HERE" > "$HERE/out/readcheck.txt" || echo "readcheck: see out/readcheck.txt"
node core/render/still.mjs "$HERE" 42.8 --q clean=1 --size 1080x1920 --out "$HERE/out/stills" > /dev/null
ffmpeg -v error -y -i "$HERE/out/stills/t_42.8.jpg" -q:v 3 "$HERE/poster.jpg"
"$PY" "$HERE/tools/storyboard.py"
echo "done: $HERE/$NAME.mp4"
