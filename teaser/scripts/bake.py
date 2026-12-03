"""Bake licensed portraits into graphic looks. Usage: python3 scripts/bake.py
Reads public/people/<id>.jpg -> writes <id>_ink|red|blue.jpg, <id>_eyes_<look>.jpg and public/people/faces.json
Drop in your own photos (same ids) and rerun to restyle."""
import json, cv2, numpy as np
from pathlib import Path
from PIL import Image
D = Path(__file__).resolve().parent.parent / "public" / "people"
INK, CREAM, RED, BLUE = (8,12,24), (249,246,238), (178,34,52), (60,59,110)
LOOKS = {"ink": [(0,(4,7,16)),(.42,INK),(.78,BLUE),(1,CREAM)],
         "red": [(0,(14,4,8)),(.40,(96,14,28)),(.72,RED),(1,CREAM)],
         "blue":[(0,(4,6,18)),(.40,(24,24,60)),(.72,BLUE),(1,CREAM)]}
def lut(stops):
    x = np.linspace(0,1,256); out = np.zeros((256,3))
    for c in range(3): out[:,c] = np.interp(x,[s[0] for s in stops],[s[1][c] for s in stops])
    return out.astype(np.uint8)
face_db = {}
for p in sorted(D.glob("*.jpg")):
    n = p.stem
    if "_" in n: continue
    im = Image.open(p).convert("RGB"); W,H = im.size
    g = cv2.cvtColor(np.array(im), cv2.COLOR_RGB2GRAY)
    det = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
    faces = det.detectMultiScale(g, 1.1, 6, minSize=(W//8, W//8))
    if len(faces): x,y,w,h = max(faces, key=lambda f: f[2]*f[3])
    else: x,y,w,h = int(W*.3), int(H*.12), int(W*.4), int(W*.4)
    # contrast: CLAHE + gentle S-curve so skin lands in the mid/high stops
    cl = cv2.createCLAHE(clipLimit=2.5, tileGridSize=(8,8)).apply(g).astype(np.float32)/255
    cl = np.clip((cl-.5)*1.25+.52, 0, 1)
    gi = (cl*255).astype(np.uint8)
    face_db[n] = {"w": W, "h": H, "fx": int(x), "fy": int(y), "fw": int(w), "fh": int(h)}
    for look, stops in LOOKS.items():
        Image.fromarray(lut(stops)[gi]).save(D/f"{n}_{look}.jpg", quality=90)
        ex, ey = x - .25*w, y + .30*h; ew, eh = 1.5*w, .30*w*1.5/ (16/3) * (16/3) / 1.5 * 1.0
        eh = ew / 5.3
        box = (int(max(0,ex)), int(max(0,ey)), int(min(W,ex+ew)), int(min(H,ey+eh)))
        Image.fromarray(lut(stops)[gi]).crop(box).resize((1900, int(1900*(box[3]-box[1])/(box[2]-box[0]))), Image.LANCZOS).save(D/f"{n}_eyes_{look}.jpg", quality=90)
    print(n, face_db[n])
(D/"faces.json").write_text(json.dumps(face_db, indent=1))
