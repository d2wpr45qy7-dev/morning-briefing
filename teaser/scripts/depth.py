"""Depth + normal + alpha + clay maps for the 3D statue look. python3 scripts/depth.py (needs onnxruntime, model in /tmp/claude-0/depth)"""
import numpy as np, cv2, onnxruntime as ort, json
from pathlib import Path
D = Path(__file__).resolve().parent.parent / "public" / "people"
sess = ort.InferenceSession("/tmp/claude-0/depth/onnx/model_quantized.onnx", providers=["CPUExecutionProvider"])
faces = json.loads((D/"faces.json").read_text())
for n, b in faces.items():
    im = cv2.imread(str(D/f"{n}.jpg")); H, W = im.shape[:2]
    # square-ish crop around head+shoulders so the relief has resolution where it matters
    cx = b["fx"] + b["fw"]/2; side = int(min(max(b["fw"]*2.6, 400), min(W, H))); x0 = int(np.clip(cx - side/2, 0, W-side)); y0 = int(np.clip(b["fy"] - b["fh"]*.55, 0, H-side))
    crop = im[y0:y0+side, x0:x0+side]
    x = cv2.resize(cv2.cvtColor(crop, cv2.COLOR_BGR2RGB), (518, 518), interpolation=cv2.INTER_CUBIC).astype(np.float32)/255
    x = ((x - [0.485,0.456,0.406])/[0.229,0.224,0.225]).transpose(2,0,1)[None].astype(np.float32)
    d = sess.run(None, {sess.get_inputs()[0].name: x})[0][0]
    d = (d - d.min())/(d.max()-d.min()+1e-6); S = 1024
    d = cv2.resize(d, (S, S), interpolation=cv2.INTER_CUBIC); d = cv2.bilateralFilter(d.astype(np.float32), 9, .08, 9)
    # alpha: near-field cut from depth, cleaned and feathered
    t8,_ = cv2.threshold((d*255).astype(np.uint8), 0, 255, cv2.THRESH_BINARY+cv2.THRESH_OTSU); m = (d*255 > t8*1.08).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((15,15),np.uint8)); n_, lab, st, _ = cv2.connectedComponentsWithStats(m)
    if n_ > 1: m = (lab == 1+np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8); ff = m.copy(); cv2.floodFill(ff, None, (0,0), 2); m = np.where(ff==2, m, 1).astype(np.uint8)
    a = cv2.GaussianBlur(m.astype(np.float32), (0,0), 3)
    # normal map from depth (strong relief)
    dz = cv2.GaussianBlur(d, (0,0), 1.2); gx = cv2.Sobel(dz, cv2.CV_32F, 1, 0, ksize=3); gy = cv2.Sobel(dz, cv2.CV_32F, 0, 1, ksize=3); k = 6.0
    nrm = np.dstack([-gx*k, gy*k, np.ones_like(gx)]); nrm /= np.linalg.norm(nrm, axis=2, keepdims=True); nrm = ((nrm*.5+.5)*255).astype(np.uint8)
    # clay albedo: contrast-boosted luminance of the real photo (keeps likeness, loses colour -> statue)
    g = cv2.cvtColor(cv2.resize(crop, (S, S), interpolation=cv2.INTER_CUBIC), cv2.COLOR_BGR2GRAY)
    g = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8,8)).apply(g).astype(np.float32)/255; g = np.clip(.35 + .55*g, 0, 1)
    cv2.imwrite(str(D/f"{n}_depth.png"), (d*255).astype(np.uint8)); cv2.imwrite(str(D/f"{n}_alpha.png"), (a*255).astype(np.uint8))
    cv2.imwrite(str(D/f"{n}_normal.png"), cv2.cvtColor(nrm, cv2.COLOR_RGB2BGR)); cv2.imwrite(str(D/f"{n}_clay.jpg"), (g*255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 92])
    print(n, "ok", side)
