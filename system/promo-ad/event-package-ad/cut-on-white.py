# python3 cut-on-white.py <photo on a white ground> <out.webp> <shape: hull|circle|flood> [width px]
# Cuts a subject photographed on white, with no outside service: hull for convex things (a football), circle for a ball,
# flood for anything else (the white is flooded in from the edges, so white highlights inside the subject stay).
import cv2, numpy as np, sys
src, out, mode = sys.argv[1:4]; W = int(sys.argv[4]) if len(sys.argv) > 4 else 560
im = cv2.imread(src); h, w = im.shape[:2]
near = (im.min(axis=2) > 236).astype(np.uint8)                       # near-white
pad = cv2.copyMakeBorder(near, 1, 1, 1, 1, cv2.BORDER_CONSTANT, value=1)
m = np.zeros((pad.shape[0] + 2, pad.shape[1] + 2), np.uint8); cv2.floodFill(pad, m, (0, 0), 2)
fg = (pad[1:-1, 1:-1] != 2).astype(np.uint8) * 255
fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (19, 19)))   # drops strings and specks
n, lab, st, _ = cv2.connectedComponentsWithStats(fg); k = 1 + int(np.argmax(st[1:, 4])); fg = (lab == k).astype(np.uint8) * 255
c = max(cv2.findContours(fg, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)[0], key=cv2.contourArea)
if mode == 'hull': fg[:] = 0; cv2.fillConvexPoly(fg, cv2.convexHull(c), 255)
if mode == 'circle': (cx, cy), r = cv2.minEnclosingCircle(c); fg[:] = 0; cv2.circle(fg, (int(round(cx)), int(round(cy))), int(r), 255, -1)
fg = cv2.erode(fg, np.ones((5, 5), np.uint8)); a = cv2.GaussianBlur(fg, (0, 0), 1.3)
x, y, bw, bh = cv2.boundingRect(fg); x, y = max(0, x - 4), max(0, y - 4)
o = np.dstack([im, a])[y:y + bh + 8, x:x + bw + 8]; o = cv2.resize(o, (W, int(o.shape[0] * W / o.shape[1])), interpolation=cv2.INTER_AREA)
cv2.imwrite(out, o, [cv2.IMWRITE_WEBP_QUALITY, 92]); print(out, o.shape)
chk = o[..., :3].astype(np.float32) * (o[..., 3:] / 255.) + np.array([150, 60, 200]) * (1 - o[..., 3:] / 255.)
cv2.imwrite(out.replace('.webp', '-chk.jpg'), chk.astype(np.uint8))
