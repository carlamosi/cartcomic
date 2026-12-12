#!/bin/sh
# Rehace el timelapse (20 s por vídeo) desde material_original/. Uso: sh scripts/timelapse.sh
# Los originales son HDR; IMG_3146 e IMG_3147 se grabaron en vertical y se giran (transpose=2).
set -e
cd "$(dirname "$0")/../../material_original/timelapse_proceso"
O=../../cartcomic/public/assets
V="zscale=pin=bt2020:tin=bt709:min=bt2020nc:p=bt709:t=bt709:m=bt709:r=tv,hqdn3d=3:2:4:3,scale=1280:720:flags=lanczos,setsar=1,format=yuv420p"
T="fps=30,$V,trim=duration=20,setpts=PTS-STARTPTS"
R="fps=30,transpose=2,$V,trim=duration=20,setpts=PTS-STARTPTS"
# solo fotogramas clave (uno por segundo): basta para acelerar x80 y es mucho más rápido
ffmpeg -v error -y -skip_frame nokey -i IMG_3141.MOV -skip_frame nokey -i IMG_3146.MOV -skip_frame nokey -i IMG_3147.MOV \
  -filter_complex "[0:v]setpts=(PTS-STARTPTS)*20/1614.6,$T[a];[1:v]setpts=(PTS-STARTPTS)*20/2406.1,$R[b];[2:v]setpts=(PTS-STARTPTS)*20/1827.4,$R[c];[a][b][c]concat=n=3[v]" \
  -map "[v]" -an -c:v libx264 -preset slow -crf 27 -profile:v high -level 4.0 -g 60 \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart "$O/video/timelapse-comic.mp4"
ffmpeg -v error -y -ss 58.5 -i "$O/video/timelapse-comic.mp4" -frames:v 1 -q:v 3 -vf scale=1600:-2 "$O/img/proceso/poster-timelapse.jpg"
