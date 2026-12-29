#!/usr/bin/env bash
# setup.sh <afutbal-video folder> <step> [args]
#   check                      what is present and what is missing
#   kit <zip>                  media kit or biography photos: put logos, photos, clips and song back where the engine expects them, and extract the clips
#   clip <name> <video>        turn one new clip into 30 fps frames: out/clips/<name>/
#   voice [model folder]       narrator model, about 350 MB (biography only)
#   cutout [model folder]      cut-out model, about 180 MB (biography only)
#   map                        satellite pictures of the Earth and the cities (maps in any video)
set -euo pipefail
E=$(cd "$1" && pwd); step=${2:-check}; shift; shift || true
frames(){ mkdir -p "$E/out/clips/$1"; ffmpeg -v error -y -i "$2" -an -vf fps=30 -q:v 3 -start_number 0 "$E/out/clips/$1/%05d.jpg" </dev/null; echo "clip $1: $(ls "$E/out/clips/$1" | wc -l) frames"; }
get(){ [ -s "$2" ] || curl -fsSL --retry 2 -m 500 -o "$2" "$1"; ls -la "$2"; }
case $step in
check)
  for t in node ffmpeg ffprobe python3; do command -v $t >/dev/null && echo "ok      $t" || echo "MISSING $t"; done
  (cd "$E" && node -e "require('playwright')" 2>/dev/null) && echo "ok      playwright" || echo "MISSING playwright"
  for m in numpy PIL; do python3 -c "import $m" 2>/dev/null && echo "ok      python $m" || echo "MISSING python $m"; done
  for f in emblem.png wordmark.png team.jpg trophy.jpg; do [ -f "$E/out/photos/$f" ] && echo "ok      photo $f" || echo "MISSING photo $f (see KIT zips)"; done
  for c in barca bayern crowd dallas england miami mvp qatar runs; do [ -d "$E/out/clips/$c" ] && echo "ok      clip $c" || echo "MISSING clip $c (see KIT zips)"; done
  [ -f "$E/music/headlights.mp3" ] && echo "ok      headlights.mp3" || echo "MISSING headlights.mp3 (see KIT zips)" ;;
kit)
  t=$(mktemp -d); python3 -I -m zipfile -e "$1" "$t"; k=$(dirname "$(find "$t" -name KIT.md | head -1)")
  mkdir -p "$E/out/photos" "$E/out/bio/img" "$E/music"
  [ -d "$k/photos" ] && cp "$k"/photos/* "$E/out/photos/"
  [ -d "$k/music" ] && cp "$k"/music/*.mp3 "$E/music/"
  [ -d "$k/bio-img" ] && cp "$k"/bio-img/* "$E/out/bio/img/"
  if [ -d "$k/clips" ]; then for v in "$k"/clips/*.mp4; do frames "$(basename "$v" .mp4)" "$v" & done; wait; fi
  rm -rf "$t" ;;
clip) frames "$1" "$2" ;;
voice)
  d=${1:-$E/out/models}; mkdir -p "$d"; pip install -q kokoro-onnx soundfile
  for f in kokoro-v1.0.onnx voices-v1.0.bin; do get "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f" "$d/$f"; done ;;
cutout)
  d=${1:-$E/out/models}; mkdir -p "$d"; pip install -q onnxruntime opencv-python-headless
  get https://github.com/danielgatis/rembg/releases/download/v0.0.0/isnet-general-use.onnx "$d/isnet-general-use.onnx" ;;
map)
  mkdir -p "$E/out/earth" "$E/out/bio"; pip install -q opencv-python-headless rasterio; w=https://upload.wikimedia.org/wikipedia/commons/thumb
  get "$w/9/91/Land_shallow_topo_2048.jpg/3840px-Land_shallow_topo_2048.jpg" "$E/out/earth/land.jpg"; get "$w/6/6b/Land_ocean_ice_cloud_hires.jpg/3840px-Land_ocean_ice_cloud_hires.jpg" "$E/out/earth/cloud8.jpg"
  for k in barcelona argentina rosario paris qatar miami; do python3 "$E/tools/earth_data.py" $k & done; wait; ls -la "$E/out/earth" ;;
*) sed -n 2,9p "$0"; exit 1 ;;
esac
