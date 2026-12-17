#!/bin/sh
# master.sh video.mp4 mix.wav out.mp4 : two-pass loudnorm to -14 LUFS / -1.5 dBTP, light film grain, H.264 + AAC.
# (The library's mux.sh needs ffmpeg 7; this does the same core steps on ffmpeg 6.)
set -e; LC_ALL=C; export LC_ALL
V="$1"; A="$2"; O="$3"
J=$(ffmpeg -hide_banner -nostats -i "$A" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$J" | sed -n "s/.*\"$1\" : \"\([^\"]*\)\".*/\1/p"; }
LN="loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true"
ffmpeg -v error -y -i "$V" -i "$A" -map 0:v -map 1:a \
  -vf "noise=alls=3:allf=t,format=yuv420p" -c:v libx264 -crf 18 -preset medium -r 24 -movflags +faststart \
  -af "aresample=192000,$LN,alimiter=limit=0.84:level=false,aresample=48000" -c:a aac -b:a 192k -shortest "$O.tmp.mp4"
mv "$O.tmp.mp4" "$O"
ffmpeg -hide_banner -nostats -i "$O" -map 0:a -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|LRA|Peak):" | tr -s ' '
echo "$O"
