#!/usr/bin/env bash
# Cuts each recorded scene to its narration, upscales to 1080p, adds the voiceover and joins the scenes.
# Usage: assemble.sh <recDir with manifest.json> <audioDir with s1..s9.mp3> <out.mp4>
set -euo pipefail
REC=$1; AUD=$2; OUT=$3
TMP=$REC/cut; rm -rf "$TMP"; mkdir -p "$TMP"
: > "$TMP/list.txt"
for n in 1 2 3 4 5 6 7 8 9; do
    read -r file start dur < <(node -e "const m=require('$REC/manifest.json')['$n'];console.log(m.file,m.start,m.dur)")
    # Narration starts 0.3 s into the shot; video holds its last frame if it runs short.
    ffmpeg -v error -y -ss "$start" -i "$file" -i "$AUD/s$n.mp3" \
        -filter_complex "[0:v]tpad=stop_mode=clone:stop_duration=5,scale=1920:1080:flags=lanczos,fps=30,format=yuv420p,trim=duration=$dur,setpts=PTS-STARTPTS,fade=t=in:st=0:d=0.25,fade=t=out:st=$(echo "$dur-0.25" | bc):d=0.25[v];[1:a]adelay=300|300,apad,atrim=duration=$dur,aresample=48000[a]" \
        -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 18 -c:a aac -b:a 192k -ar 48000 -ac 2 "$TMP/s$n.mp4"
    echo "file '$TMP/s$n.mp4'" >> "$TMP/list.txt"
done
ffmpeg -v error -y -f concat -safe 0 -i "$TMP/list.txt" -c copy -movflags +faststart "$OUT"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
