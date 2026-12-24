#!/usr/bin/env node
/* Films the running site with scripted input, cuts one contact sheet per scene and stacks it under the
 * matching reference sheet, so differences in order, timing and distance are visible at a glance.
 *   node tools/film.mjs --url http://localhost:3000 --scenes tools/scenes.json [--only B-journey] [--mobile]
 * Needs: npm i -D playwright sharp && npx playwright install chromium.
 * Output: .film/<scene>.jpg. Every frame carries Chrome's own timestamp, so the times on the sheet are real.   */
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : (process.argv[i + 1]?.startsWith('--') || process.argv[i + 1] === undefined ? true : process.argv[i + 1]); };
const base = arg('url', 'http://localhost:3000');
const file = arg('scenes', 'tools/scenes.json');
const only = arg('only', null);
const mobile = !!arg('mobile', false);
const out = arg('out', '.film');
const scenes = JSON.parse(fs.readFileSync(file, 'utf8')).filter((s) => !only || only.split(',').includes(s.id));
fs.mkdirSync(out, { recursive: true });
const size = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
const text = (t, w = 260) => Buffer.from(`<svg width="${w}" height="40"><rect width="${w}" height="40" fill="#fff" fill-opacity=".88"/><text x="10" y="29" font-family="sans-serif" font-size="26" fill="#d00">${t}</text></svg>`);
/** Tiles of equal size, each with its time in the corner */
async function sheet(files, times, cols, width) {
  const tiles = await Promise.all(files.map(async (f, i) => sharp(await sharp(f).resize({ width }).toBuffer()).composite([{ input: text(times[i], 130), left: 0, top: 0 }]).toBuffer({ resolveWithObject: true })));
  const h = tiles[0].info.height, rows = Math.ceil(tiles.length / cols);
  return sharp({ create: { width: cols * (width + 4) - 4, height: rows * (h + 4) - 4, channels: 3, background: '#000' } }).composite(tiles.map((t, i) => ({ input: t.data, left: (i % cols) * (width + 4), top: Math.floor(i / cols) * (h + 4) }))).jpeg({ quality: 88 }).toBuffer();
}
/** One picture under the other, each with its name above it */
async function stack(parts) {
  const W = 1874, done = await Promise.all(parts.map(async ([name, input]) => ({ name, ...(await sharp(input).resize({ width: W }).toBuffer({ resolveWithObject: true })) })));
  let y = 0; const layers = [];
  for (const d of done) { layers.push({ input: text(d.name), left: 0, top: y + 8 }, { input: d.data, left: 0, top: y + 56 }); y += d.info.height + 56; }
  return sharp({ create: { width: W, height: y, channels: 3, background: '#fff' } }).composite(layers).jpeg({ quality: 84 }).toBuffer();
}

// Real Chrome with the graphics card: without it frames are painted by the processor and movement looks slower than it is
const browser = await chromium.launch(process.env.SOFTWARE ? {} : { channel: 'chrome', args: ['--headless=new', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
for (const s of scenes) {
  const tmp = fs.mkdtempSync(path.join(out, 'tmp-'));
  const ctx = await browser.newContext({ viewport: size, isMobile: mobile, hasTouch: mobile });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  const frames = [];
  cdp.on('Page.screencastFrame', (f) => { frames.push({ t: f.metadata.timestamp, data: f.data }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 80, maxWidth: size.width, maxHeight: size.height, everyNthFrame: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  let mark = null;
  const setMark = () => { mark = Date.now() / 1000; };
  for (const a of s.actions) {
    if (a.goto !== undefined) { if (a.mark) setMark(); await page.goto(base + a.goto, { waitUntil: a.until ?? 'load' }); }
    if (a.wait) await page.waitForTimeout(a.wait);
    if (a.toSelector) await page.evaluate(([q, off]) => { const y = document.querySelector(q).getBoundingClientRect().top + scrollY + off * innerHeight; scrollTo({ top: y, behavior: 'instant' }); }, [a.toSelector, a.offset ?? 0]);
    if (a.start) setMark();
    if (a.wheel) { const n = Math.max(1, Math.round((a.over ?? 400) / 16)); /* paced by the clock: waiting for each step to be answered would stretch a 1.3 s scroll to 6 s */ const t0 = Date.now(), sent = []; for (let i = 0; i < n; i++) { sent.push(page.mouse.wheel(0, a.wheel / n).catch(() => {})); const rest = t0 + (i + 1) * 16 - Date.now(); if (rest > 0) await new Promise((r) => setTimeout(r, rest)); } await Promise.all(sent); }
    if (a.move) await page.mouse.move(a.move[0], a.move[1], { steps: a.steps ?? 20 });
    if (a.hover) await page.hover(a.hover);
    if (a.click) await page.click(a.click);
  }
  const left = (mark + s.dur) * 1000 - Date.now() + 300;
  if (left > 0) await page.waitForTimeout(left);
  await cdp.send('Page.stopScreencast'); await ctx.close();
  const cols = 3, count = 12;
  // Chrome sends a frame only when something changes, so each tile shows the last frame painted before its moment.
  for (let i = 0; i < count; i++) {
    const t = mark + (s.dur * i) / count;
    const f = frames.filter((x) => x.t <= t + 0.004).pop() ?? frames[0];
    fs.writeFileSync(path.join(tmp, `f${String(i).padStart(2, '0')}.jpg`), Buffer.from(f.data, 'base64'));
  }
  const seen = frames.filter((x) => x.t >= mark && x.t <= mark + s.dur).length;
  const files = Array.from({ length: count }, (_, i) => path.join(tmp, `f${String(i).padStart(2, '0')}.jpg`));
  const mine = await sheet(files, files.map((_, i) => `${Math.round((s.dur / count) * 1000 * i)} ms`), cols, mobile ? 300 : 622);
  const final = path.join(out, `${s.id}${mobile ? '-mobile' : ''}.jpg`);
  fs.writeFileSync(final, s.reference && fs.existsSync(s.reference) && !mobile ? await stack([['REFERENCE', s.reference], ['OUR BUILD', mine]]) : mine);
  fs.rmSync(tmp, { recursive: true });
  console.log(`${errors.length ? 'ERRORS' : 'ok    '} ${s.id.padEnd(22)} ${final}  (${Math.round(seen / s.dur)} fps captured)${errors.length ? '\n  ' + errors.join('\n  ') : ''}`);
}
await browser.close();
