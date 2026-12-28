"""sheet.py OUT.jpg PHOTO...            labelled contact sheet of photos
sheet.py OUT.jpg VIDEO [seconds...]  frames taken from the finished video (12 even ones by default)
One look at a sheet costs far less than opening every picture."""
import io, os, subprocess, sys
from PIL import Image, ImageDraw
out, items = sys.argv[1], sys.argv[2:]
if items[0].lower().endswith((".mp4", ".mov", ".webm")):
    v = items[0]; d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v]))
    ts = [float(t) for t in items[1:]] or [d * (i + .5) / 12 for i in range(12)]
    grab = lambda t: Image.open(io.BytesIO(subprocess.check_output(["ffmpeg", "-v", "error", "-ss", str(t), "-i", v, "-frames:v", "1", "-vf", "scale=-2:700", "-f", "image2pipe", "-c:v", "mjpeg", "-"])))
    pics = [(f"{t:.1f}s", grab(t)) for t in ts]; W, H, cols = 400, 700, 6
else:
    pics = []
    for f in items:
        im = Image.open(f).convert("RGB"); pics.append((f"{os.path.basename(f)} {im.width}x{im.height}", im))
    W, H, cols = 380, 300, 6
cols = min(cols, len(pics)); S = Image.new("RGB", (W * cols, (H + 26) * -(-len(pics) // cols))); D = ImageDraw.Draw(S)
for i, (label, im) in enumerate(pics):
    im.thumbnail((W - 6, H)); x, y = i % cols * W, i // cols * (H + 26); S.paste(im, (x, y + 24)); D.text((x + 4, y + 4), label, fill="yellow", font_size=17)
S.save(out, quality=85); print(out, S.size)
