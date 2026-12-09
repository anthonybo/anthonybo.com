// Records short looping demo videos of each project for the home page.
// Uses the system Google Chrome through playwright-core (no browser download), then ffmpeg.
// The apps must be running locally first. Run: node scripts/record-demos.mjs [name ...]
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const OUT = new URL('../public/demos/', import.meta.url).pathname;
const RAW = new URL('../.demo-raw/', import.meta.url).pathname;
const W = 1440, H = 900;

const wait = (p, ms) => p.waitForTimeout(ms);
const clickText = async (p, text) => { const l = p.getByText(text, { exact: true }).first(); if (await l.count()) await l.click().catch(() => {}); };

// Each demo: where it lives, how long to let it boot (trimmed off), and what to do on camera.
const DEMOS = {
  stormwire: { url: 'https://127.0.0.1:8944/', boot: 20000, run: async (p) => {
    await p.mouse.move(900, 420); await wait(p, 1500);
    await p.mouse.wheel(0, -500); await wait(p, 2500);
    await p.mouse.move(980, 470, { steps: 25 }); await wait(p, 2000);
    await p.mouse.wheel(0, 500); await wait(p, 3000);
  } },
  squelch: { url: 'http://127.0.0.1:5173/?demo', boot: 4000, run: async (p) => { await wait(p, 11000); } },
  bosculpt: { url: 'https://bosculpt.com/', boot: 5000, run: async (p) => {
    await wait(p, 1500); await p.getByText(/^Start/).first().click().catch(() => {}); await wait(p, 2500);
    await p.getByText(/^Begin/).first().click().catch(() => {}); await wait(p, 8000);
  } },
  bofare: { url: 'http://127.0.0.1:6101/', boot: 4000, run: async (p) => {
    await clickText(p, 'Shuffle'); await wait(p, 2000);
    await p.mouse.move(720, 600); await p.mouse.wheel(0, 600); await wait(p, 2000);
    await clickText(p, 'Shuffle'); await wait(p, 2000);
    const card = p.locator('main img').first(); if (await card.count()) { await card.click().catch(() => {}); }
    await wait(p, 4000);
  } },
  barrage: { url: 'http://127.0.0.1:4811/', boot: 14000, run: async (p) => {
    await wait(p, 5000); await clickText(p, 'Biggest'); await wait(p, 3000); await clickText(p, 'Live'); await wait(p, 3000);
  } },
  hearsay: { url: 'http://127.0.0.1:4680/', boot: 9000, gl: true, run: async (p) => {
    await clickText(p, 'Who hears whom'); await wait(p, 2500);
    await p.mouse.move(480, 470); await p.mouse.wheel(0, -350); await wait(p, 2500);
    await p.mouse.down(); await p.mouse.move(380, 430, { steps: 40 }); await p.mouse.up(); await wait(p, 2500);
    await p.mouse.wheel(0, 350); await wait(p, 2500);
  } },
};

mkdirSync(OUT, { recursive: true });
const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(DEMOS);
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
for (const name of names) {
  const d = DEMOS[name];
  const dir = join(RAW, name);
  rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, ignoreHTTPSErrors: true, recordVideo: { dir, size: { width: W, height: H } } });
  const page = await ctx.newPage();
  const t0 = Date.now();
  await page.goto(d.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await wait(page, d.boot);
  const start = (Date.now() - t0) / 1000;
  await d.run(page);
  await ctx.close();
  const webm = readdirSync(dir).find((f) => f.endsWith('.webm'));
  const src = join(dir, webm);
  const vf = 'scale=1280:-2:flags=lanczos,fps=24';
  // Loop body only: drop the boot. H.264 for Safari, VP9 for everyone else, plus a poster frame.
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(start + 0.3), '-i', src, '-an', '-vf', vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', '30', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join(OUT, `${name}.mp4`)]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(start + 0.3), '-i', src, '-an', '-vf', vf, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '40', '-row-mt', '1', join(OUT, `${name}.webm`)]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(start + 0.5), '-i', src, '-frames:v', '1', '-vf', 'scale=1280:-2', '-q:v', '4', join(OUT, `${name}.jpg`)]);
  console.log(`${name}: recorded, loop starts at ${start.toFixed(1)}s`);
}
await browser.close();
