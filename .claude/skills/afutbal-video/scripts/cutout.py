"""cutout.py <isnet-general-use.onnx> <img folder> KEY ...
For each KEY.jpg writes KEY.png (the person, cut out) and KEY-bg.jpg (the scene with the person filled in),
so the two can move at different speeds and a still photo gains depth. Needs numpy, onnxruntime, opencv-python-headless."""
import pathlib, sys
import cv2, numpy as np, onnxruntime as ort
model, folder, keys = sys.argv[1], pathlib.Path(sys.argv[2]), sys.argv[3:]
S = ort.InferenceSession(model, providers=["CPUExecutionProvider"]); name = S.get_inputs()[0].name
for k in keys:
    a = cv2.imread(str(folder / f"{k}.jpg")); s = min(1, 2880 / max(a.shape[:2]))
    if s < 1: a = cv2.resize(a, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    h, w = a.shape[:2]; x = cv2.resize(a, (1024, 1024))[:, :, ::-1].astype(np.float32); x = x / x.max() - .5
    y = S.run(None, {name: x.transpose(2, 0, 1)[None]})[0][0, 0]; y = cv2.resize((y - y.min()) / (y.max() - y.min()), (w, h)); y = np.clip((y - .15) / .75, 0, 1)
    cv2.imwrite(str(folder / f"{k}.png"), np.dstack([a, (y * 255).astype(np.uint8)]))
    s = 640 / max(h, w); b = cv2.resize(a, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    q = cv2.dilate(cv2.resize((y > .04).astype(np.uint8) * 255, (b.shape[1], b.shape[0]), interpolation=cv2.INTER_NEAREST), np.ones((13, 13)))
    f = cv2.resize(cv2.GaussianBlur(cv2.inpaint(b, (q > 0).astype(np.uint8), 7, cv2.INPAINT_TELEA), (0, 0), 3), (w, h), interpolation=cv2.INTER_CUBIC)
    z = cv2.GaussianBlur(cv2.resize(q, (w, h)).astype(np.float32) / 255, (0, 0), 8)[:, :, None]
    cv2.imwrite(str(folder / f"{k}-bg.jpg"), (a * (1 - z) + f * z).astype(np.uint8), [1, 92]); print(k, f"{w}x{h}", flush=True)
