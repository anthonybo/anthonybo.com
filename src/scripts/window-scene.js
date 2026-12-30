// Snow and twinkling stars in the window of the guildhall art.
// One small canvas over the glass, redrawn at 20fps, and only while it can be seen.
// The sheet and the star list come from scripts/build-window-sheet.py.
import stars from './window-stars.json';

const W = 760, H = 382;
const FRAME_MS = 50;

// Far to near: count, size and fall speed in art pixels, sideways sway, opacity.
const LAYERS = [
  { n: 100, size: 2, speed: 14, sway: 5, alpha: 0.5 },
  { n: 60, size: 3, speed: 22, sway: 9, alpha: 0.7 },
  { n: 26, size: 5, speed: 32, sway: 14, alpha: 0.85 },
];

export function windowScene(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const rand = (a, b) => a + Math.random() * (b - a);

  const flakes = LAYERS.flatMap((l) => Array.from({ length: l.n }, () => ({
    ...l, x: rand(0, W), y: rand(0, H), speed: l.speed * rand(0.8, 1.2), phase: rand(0, 6.28), rate: rand(0.25, 0.6),
  })));
  // Each star keeps its own slow rhythm, so the sky never pulses together.
  const sky = stars.map(([x, y, w, h, big]) => ({
    x, y, w, h, depth: big ? 0.45 : 0.75, rate: 6.28 / rand(3.5, 9), phase: rand(0, 6.28),
  }));

  let sheet, timer = 0, frame = 0, last = 0, time = 0, visible = false;

  const draw = (now) => {
    frame = 0;
    // A long gap means we were paused; carry on from where the snow was.
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now; time += dt;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);

    // Dim a star by laying sky colour over it. Squaring keeps it bright most of the time.
    for (const s of sky) {
      const wave = 0.5 + 0.5 * Math.sin(time * s.rate + s.phase);
      ctx.globalAlpha = s.depth * wave * wave;
      ctx.drawImage(sheet, s.x, H + s.y, s.w, s.h, s.x, s.y, s.w, s.h);
    }

    ctx.fillStyle = '#e4ecff';
    const wind = 3 + 2 * Math.sin(time * 0.13);
    for (const f of flakes) {
      f.y += f.speed * dt;
      f.x += wind * (f.speed / 20) * dt;
      if (f.y > H) { f.y = -f.size; f.x = rand(0, W); }
      if (f.x > W + 16) f.x -= W + 32;
      ctx.globalAlpha = f.alpha;
      const x = Math.round(f.x + f.sway * Math.sin(time * f.rate + f.phase)), y = Math.round(f.y);
      if (f.size < 5) { ctx.fillRect(x, y, f.size, f.size); continue; }
      // The nearest flakes lose their corners so they read as round.
      ctx.fillRect(x + 1, y, 3, 1); ctx.fillRect(x, y + 1, 5, 3); ctx.fillRect(x + 1, y + 4, 3, 1);
    }

    // Keep only what is on the glass.
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(sheet, 0, 0, W, H, 0, 0, W, H);

    canvas.dataset.on = '';
    timer = setTimeout(queue, FRAME_MS - 8);
  };
  const queue = () => { timer = 0; frame = requestAnimationFrame(draw); };

  const update = async () => {
    const run = () => visible && !reduced.matches && !document.hidden;
    if (run() && !sheet) {
      const img = new Image();
      img.src = '/plates/gh-window.webp';
      try { await img.decode(); } catch { return; }
      sheet ??= img;
    }
    if (run()) {
      if (!timer && !frame) { last = performance.now(); queue(); }
    } else {
      clearTimeout(timer); cancelAnimationFrame(frame); timer = frame = 0;
      if (reduced.matches) delete canvas.dataset.on;
    }
  };

  new IntersectionObserver((entries) => { visible = entries.at(-1).isIntersecting; update(); }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', update);
}
