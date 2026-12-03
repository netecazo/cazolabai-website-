#!/usr/bin/env bash
# Adds the "Free 60-day pilot · labreadypro.com/competency" banner during the app demo scenes
# and normalises loudness to YouTube's -14 LUFS.
# Usage: finalize.sh <assembled.mp4> <cta-banner.png> <out.mp4>
set -euo pipefail
IN=$1; BANNER=$2; OUT=$3
# Banner windows (seconds): dashboard, evidence, sign-off, reports. Never over the title or end cards.
WINDOWS="between(t,58,66)+between(t,98,104)+between(t,121,128)+between(t,154,162)"
ffmpeg -v error -y -i "$IN" -loop 1 -i "$BANNER" \
    -filter_complex "[0:v][1:v]overlay=0:0:shortest=1:enable='$WINDOWS',format=yuv420p[v]" \
    -map "[v]" -map 0:a -c:v libx264 -preset medium -crf 18 \
    -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$OUT"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
