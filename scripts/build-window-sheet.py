#!/usr/bin/env python3
"""Build the sprite sheet and star list for the animated window in the guildhall art.

Needs Pillow, numpy and scipy. Re-run only when public/plates/gh-art.png changes:
    python3 scripts/build-window-sheet.py

public/plates/gh-window.webp, two halves the size of the window:
  top     alpha = glass, so snow passes behind leaves, frame, monitor and people
  bottom  each star's pixels painted in the sky colour around it; drawing one of
          these over the art at partial opacity dims exactly that star
src/scripts/window-stars.json: [x, y, w, h, big] per star, relative to the window
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ROOT = Path(__file__).resolve().parent.parent
X, Y, W, H = 652, 92, 760, 382  # the window inside the art; matches window-scene.js and workspace.css
COLS = [(655, 889), (904, 1188), (1202, 1408)]
ROWS = [(95, 212), (225, 470)]

art = np.asarray(Image.open(ROOT / 'public/plates/gh-art.png').convert('RGB')).astype(int)[Y:Y + H, X:X + W]
r, g, b = art[..., 0], art[..., 1], art[..., 2]

# Glass: bluish pixels, plus anything enclosed by them (lit windows, dark outlines).
# What touches the edge of a pane is in front of the glass, unless it is small and
# not green: a lit window cut by the frame, as opposed to the tip of a leaf.
glass = np.zeros((H, W), bool)
blue = (b > r + 25) & (b > g + 8)
for x0, x1 in COLS:
    for y0, y1 in ROWS:
        s = np.s_[y0 - Y:y1 - Y, x0 - X:x1 - X]
        pane = ndi.binary_opening(ndi.binary_closing(np.pad(blue[s], 4, mode='edge'), iterations=1), iterations=2)[4:-4, 4:-4]
        labels, n = ndi.label(~pane)
        keep = pane.copy()
        rim = set(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]]))
        for i in range(1, n + 1):
            m = labels == i
            if i not in rim or (m.sum() < 600 and not (g[s] > r[s] + 10)[m & (g[s] > 90) & (b[s] < 90)].any()):
                keep |= m
        labels, n = ndi.label(keep)
        area = np.bincount(labels.ravel()); area[0] = 0
        glass[s] = labels == area.argmax()

# Stars: brighter than the sky around them, with nothing but sky (no rooftop) nearby.
sky = np.stack([ndi.median_filter(art[..., c], size=25) for c in range(3)], -1)
diff = (art - sky).sum(-1)
roof = ndi.median_filter(b, size=7) < 72 + 0.16 * np.arange(H)[:, None]
labels, n = ndi.label((diff > 60) & glass, structure=np.ones((3, 3)))
cover = np.zeros((H, W, 4), np.uint8)
stars = []
for i, s in enumerate(ndi.find_objects(labels), 1):
    m = labels[s] == i
    h, w = m.shape
    peak = diff[s][m].max()
    if m.sum() < 9 or peak < 260 or w > 40 or h > 40:
        continue
    near = np.s_[max(0, s[0].start - 5):s[0].stop + 5, max(0, s[1].start - 5):s[1].stop + 5]
    if (roof & glass)[near].mean() > 0.12 or (r[s] > b[s] + 30)[m].any() or w > 2 * h:
        continue
    cover[s][m] = np.concatenate([sky[s][m], np.full((m.sum(), 1), 255)], 1)
    stars.append([s[1].start, s[0].start, w, h, int(min(w, h) >= 13)])

mask = np.zeros((H, W, 4), np.uint8)
mask[glass, 3] = 255
out = ROOT / 'public/plates/gh-window.webp'
Image.fromarray(np.vstack([mask, cover])).save(out, lossless=True, quality=100, method=6)
(ROOT / 'src/scripts/window-stars.json').write_text(json.dumps(stars, separators=(',', ':')) + '\n')
print(f'{out.name}: {out.stat().st_size} bytes, {len(stars)} stars, {sum(s[4] for s in stars)} big')
