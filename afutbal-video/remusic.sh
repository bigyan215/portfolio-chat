#!/bin/bash
# remusic.sh <id ...>: put our own music (music/own.py) on finished reels. The picture is copied untouched; results go to out/own-music/, the originals stay.
cd "$(dirname "$0")"; mkdir -p out/own-music
one(){ python3 mix.py "$1" "out/$1.hits.json" "out/own-music/$1.wav" "music/own/$1.wav" && ffmpeg -y -v error -i "out/$1.mp4" -i "out/own-music/$1.wav" -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-2:LRA=11,volume=-1dB,lowpass=f=16500,aresample=192000,alimiter=limit=0.6:attack=2:release=60:level=0,aresample=48000" -c:a aac -b:a 256k -shortest -map_metadata -1 -metadata comment="Music: original, AFutbal" -movflags +faststart "out/own-music/$1.mp4" && rm "out/own-music/$1.wav" || echo "FAILED $1"; }
export -f one; printf '%s\n' "$@" | xargs -P4 -I{} bash -c 'one {}'
