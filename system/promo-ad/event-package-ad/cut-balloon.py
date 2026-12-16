# python3 cut-balloon.py balloons.jpg balloons-cut.png   (run in the folder with the photo; writes balloons-cut.png, then balloon.png)
# How the balloon in img/balloon.webp was cut from the licensed photo without any outside service (OpenCV GrabCut + ellipse fit).
import cv2, numpy as np, sys
src, out = sys.argv[1], sys.argv[2]
im = cv2.imread(src); h, w = im.shape[:2]
hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(np.float32)
H, S_, V = hsv[..., 0], hsv[..., 1], hsv[..., 2]
lab = cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(np.float32)
# sure foreground: deep saturated magenta (the hot pink balloons); sure background: light coral ground
hue = (H * 2) % 360
fg = ((hue > 325) & (hue < 352) & (S_ > 175)) | ((S_ > 215) & (V < 215) & ((hue > 320) | (hue < 3)))
bg = (S_ < 140) | ((hue >= 0) & (hue < 20) & (S_ < 170) & (V > 225))
mask = np.full((h, w), cv2.GC_PR_BGD, np.uint8)
mask[fg] = cv2.GC_PR_FGD
k = np.ones((9, 9), np.uint8)
mask[cv2.erode(fg.astype(np.uint8), k, iterations=2) > 0] = cv2.GC_FGD
mask[cv2.erode(bg.astype(np.uint8), k, iterations=3) > 0] = cv2.GC_BGD
small = cv2.resize(im, (w // 2, h // 2), interpolation=cv2.INTER_AREA)
msmall = cv2.resize(mask, (w // 2, h // 2), interpolation=cv2.INTER_NEAREST)
bm, fm = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
cv2.grabCut(small, msmall, None, bm, fm, 6, cv2.GC_INIT_WITH_MASK)
a = ((msmall == cv2.GC_FGD) | (msmall == cv2.GC_PR_FGD)).astype(np.uint8) * 255
a = cv2.morphologyEx(a, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
a = cv2.morphologyEx(a, cv2.MORPH_CLOSE, np.ones((11, 11), np.uint8))
n, lab_, st, _ = cv2.connectedComponentsWithStats(a)
keep = np.zeros_like(a)
for i in range(1, n):
    if st[i, cv2.CC_STAT_AREA] > 6000: keep[lab_ == i] = 255
a = cv2.resize(keep, (w, h), interpolation=cv2.INTER_LINEAR)
a = cv2.GaussianBlur(a, (0, 0), 2.2)
a = np.clip((a.astype(np.float32) - 90) * 255 / (190 - 90), 0, 255).astype(np.uint8)
cv2.imwrite(out, np.dstack([im, a]))
chk = im.copy().astype(np.float32); chk = chk * (a[..., None] / 255.) + np.array([60, 200, 60]) * (1 - a[..., None] / 255.)
cv2.imwrite(out.replace('.png', '-check.jpg'), cv2.resize(chk.astype(np.uint8), (1200, 800)))

# ---- step 2: keep the lone balloon on the left, round it with a fitted ellipse, save balloon.png ----

im = cv2.imread('balloons.jpg'); h, w = im.shape[:2]
a = (cv2.imread('balloons-cut.png', cv2.IMREAD_UNCHANGED)[..., 3] > 128).astype(np.uint8) * 255
n, lab, st, cen = cv2.connectedComponentsWithStats(a)
# the lone balloon on the left
i = min(range(1, n), key=lambda k: st[k, 0] if st[k, 4] > 100000 else 1e9)
comp = (lab == i).astype(np.uint8) * 255
body = cv2.morphologyEx(comp, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (91, 91)))
cs, _ = cv2.findContours(body, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
hull = cv2.convexHull(max(cs, key=cv2.contourArea))
el = cv2.fitEllipse(hull); print('ellipse', el)
m = np.zeros_like(a); cv2.ellipse(m, el, 255, -1)
hm = np.zeros_like(a); cv2.fillConvexPoly(hm, hull, 255)
knot = comp.copy(); knot[:int(el[0][1] + 250)] = 0
m = cv2.erode(m, np.ones((9, 9), np.uint8)) | cv2.erode(knot, np.ones((3, 3), np.uint8))
m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (25, 25)))
al = cv2.GaussianBlur(m, (0, 0), 1.4)
x, y, bw, bh = cv2.boundingRect(m); x, y = max(0, x - 6), max(0, y - 6); bw += 12; bh += 12
out = np.dstack([im, al])[y:y + bh, x:x + bw]
cv2.imwrite('balloon.png', out); print(out.shape)
for name, bg in (('chk-cream', (226, 243, 255)), ('chk-green', (60, 200, 60))):
    c = out[..., :3].astype(np.float32) * (out[..., 3:] / 255.) + np.array(bg) * (1 - out[..., 3:] / 255.)
    cv2.imwrite(name + '.jpg', c.astype(np.uint8))
