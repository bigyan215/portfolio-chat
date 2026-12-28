"""check_video.py VIDEO... [--long]   Technical check before delivery. Exit code 1 if anything is off.
Reels: 1080x1920, 30 fps, 30-40 s. --long (biographies): up to 180 s. Sound: -14 LUFS +/-1.5, peak below -1 dB."""
import json, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
long, bad = "--long" in sys.argv, 0
def one(v):
    p = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", v])); d = float(p["format"]["duration"])
    vs = next(s for s in p["streams"] if s["codec_type"] == "video"); au = [s for s in p["streams"] if s["codec_type"] == "audio"]; n, m = map(int, vs["r_frame_rate"].split("/")); w = []
    if (vs["width"], vs["height"]) != (1080, 1920): w.append(f"size {vs['width']}x{vs['height']}")
    if round(n / m) != 30: w.append(f"{n / m:.1f} fps")
    if not (30 <= d <= (180 if long else 40)): w.append(f"length {d:.1f}s")
    I = peak = None
    if not au: w.append("NO SOUND")
    else:
        e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", v, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
        I = float(re.findall(r"I:\s+(-?[\d.]+|-inf) LUFS", e)[-1]); peak = float(re.findall(r"Peak:\s+(-?[\d.]+|-inf) dBFS", e)[-1])
        if abs(I + 14) > 1.5: w.append(f"loudness {I}")
        if peak > -1: w.append(f"peak {peak}")
    return v, d, I, peak, w
files = [a for a in sys.argv[1:] if not a.startswith("--")]
if not files: sys.exit(__doc__)
with ThreadPoolExecutor(4) as ex:
    for v, d, I, peak, w in ex.map(one, files): bad |= bool(w); print("CHECK" if w else "ok   ", v.split("/")[-1], f"{d:.1f}s {I} LUFS peak {peak}", "; ".join(w))
sys.exit(int(bad))
