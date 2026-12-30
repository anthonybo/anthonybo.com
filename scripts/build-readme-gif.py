#!/usr/bin/env python3
"""Render the animated guildhall art as docs/office.gif, for the README.

GitHub runs no scripts in a README, so this redraws what src/scripts/window-scene.js
does on the site, from the same sheet and star list, as a seamless 12 second loop.
Needs Pillow and ffmpeg. Run: python3 scripts/build-readme-gif.py
"""
import json
import math
import random
import subprocess
import tempfile
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'docs/office.gif'
X, Y, W, H = 652, 92, 760, 382  # the window inside the art, as in build-window-sheet.py
WIDTH, FPS, SECONDS = 1200, 10, 12
TAU = 2 * math.pi

art = Image.open(ROOT / 'public/plates/gh-art.png').convert('RGB')
sheet = Image.open(ROOT / 'public/plates/gh-window.webp').convert('RGBA')
glass = sheet.crop((0, 0, W, H)).getchannel('A')
window = art.crop((X, Y, X + W, Y + H))

rng = random.Random(7)
# Everything repeats after one loop: a star does a whole number of twinkles, and a flake
# falls 1/k of the window, landing where the next of its k copies began.
stars = [(s, rng.choice((1, 2, 2, 3)), rng.random() * TAU) for s in json.loads((ROOT / 'src/scripts/window-stars.json').read_text())]
flakes = []
for count, size, k, sway, alpha in ((34, 2, 3, 5, 0.5), (30, 3, 2, 9, 0.7), (26, 5, 1, 14, 0.85)):
    for _ in range(count):
        x, y, phase = rng.random() * W, rng.random(), rng.random() * TAU
        flakes += [(x, y + i / k, size, k, sway, alpha, phase) for i in range(k)]

frames = FPS * SECONDS
with tempfile.TemporaryDirectory() as tmp:
    for n in range(frames):
        t = n / frames
        scene = window.copy()
        for (x, y, w, h, big), turns, phase in stars:
            wave = 0.5 + 0.5 * math.sin(TAU * turns * t + phase)
            cover = sheet.crop((x, H + y, x + w, H + y + h))
            dim = (0.45 if big else 0.75) * wave * wave
            scene.paste(cover.convert('RGB'), (x, y), cover.getchannel('A').point(lambda a: int(a * dim)))
        snow = Image.new('L', (W, H))
        draw = ImageDraw.Draw(snow)
        for x, y, size, k, sway, alpha, phase in flakes:
            fall = (y + t / k) % 1
            px = round(x + sway * math.sin(TAU * k * fall + phase))
            py = round(fall * (H + size)) - size
            ink = int(255 * alpha)
            if size < 5:
                draw.rectangle((px, py, px + size - 1, py + size - 1), fill=ink)
            else:
                draw.rectangle((px + 1, py, px + 3, py + 4), fill=ink)
                draw.rectangle((px, py + 1, px + 4, py + 3), fill=ink)
        scene.paste((228, 236, 255), (0, 0), snow)
        frame = art.copy()
        frame.paste(scene, (X, Y), glass)
        frame.resize((WIDTH, round(art.height * WIDTH / art.width)), Image.LANCZOS).save(f'{tmp}/{n:03}.png', compress_level=1)
    OUT.parent.mkdir(exist_ok=True)
    subprocess.run([
        'ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{tmp}/%03d.png', '-filter_complex',
        '[0]split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',
        '-loop', '0', str(OUT)], check=True)
print(f'{OUT.relative_to(ROOT)}: {OUT.stat().st_size / 1e6:.1f} MB, {frames} frames')
