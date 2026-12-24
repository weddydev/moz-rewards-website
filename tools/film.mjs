#!/usr/bin/env node
/* Films the running site with scripted input, cuts one contact sheet per scene and stacks it under the
 * matching reference sheet, so differences in order, timing and distance are visible at a glance.
 *   node tools/film.mjs --url http://localhost:3000 --scenes tools/scenes.json [--only B-journey] [--mobile]
 * Needs: npm i -D playwright && npx playwright install chromium, and ffmpeg on PATH (brew install ffmpeg).
 * Output: .film/<scene>.jpg. Every frame carries Chrome's own timestamp, so the times on the sheet are real.   */
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : (process.argv[i + 1]?.startsWith('--') || process.argv[i + 1] === undefined ? true : process.argv[i + 1]); };
const base = arg('url', 'http://localhost:3000');
const file = arg('scenes', 'tools/scenes.json');
const only = arg('only', null);
const mobile = !!arg('mobile', false);
const out = arg('out', '.film');
const scenes = JSON.parse(fs.readFileSync(file, 'utf8')).filter((s) => !only || s.id === only);
fs.mkdirSync(out, { recursive: true });
const size = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: ['ignore', 'pipe', 'inherit'] });
const label = (text) => `drawtext=text='${text}':x=10:y=8:fontsize=30:fontcolor=red:box=1:boxcolor=white@0.85`;

const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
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
    if (a.wheel) { const n = Math.max(1, Math.round((a.over ?? 400) / 16)); for (let i = 0; i < n; i++) { await page.mouse.wheel(0, a.wheel / n); await page.waitForTimeout(16); } }
    if (a.move) await page.mouse.move(a.move[0], a.move[1], { steps: a.steps ?? 20 });
    if (a.hover) await page.hover(a.hover);
    if (a.click) await page.click(a.click);
  }
  const left = (mark + s.dur) * 1000 - Date.now() + 300;
  if (left > 0) await page.waitForTimeout(left);
  await cdp.send('Page.stopScreencast'); await ctx.close();
  const cols = 3, rows = 4, count = cols * rows;
  // Chrome sends a frame only when something changes, so each tile shows the last frame painted before its moment.
  for (let i = 0; i < count; i++) {
    const t = mark + (s.dur * i) / count;
    const f = frames.filter((x) => x.t <= t + 0.004).pop() ?? frames[0];
    fs.writeFileSync(path.join(tmp, `f${String(i).padStart(2, '0')}.jpg`), Buffer.from(f.data, 'base64'));
  }
  const seen = frames.filter((x) => x.t >= mark && x.t <= mark + s.dur).length;
  const mine = path.join(out, `${s.id}${mobile ? '-mobile' : ''}-build.jpg`);
  ff('-framerate', '1', '-i', path.join(tmp, 'f%02d.jpg'), '-vf', `scale=${mobile ? 300 : 622}:-2,${label(`%{eif\\:t*${Math.round((s.dur / count) * 1000)}\\:d} ms`)},tile=${cols}x${rows}:padding=4`, '-frames:v', '1', '-q:v', '3', mine);
  const final = path.join(out, `${s.id}${mobile ? '-mobile' : ''}.jpg`);
  if (s.reference && fs.existsSync(s.reference) && !mobile) {
    ff('-i', s.reference, '-i', mine, '-filter_complex', `[0]scale=1874:-2,pad=iw:ih+56:0:56:white,${label('REFERENCE')}[a];[1]scale=1874:-2,pad=iw:ih+56:0:56:white,${label('OUR BUILD')}[b];[a][b]vstack`, '-q:v', '4', final);
    fs.rmSync(mine);
  } else fs.renameSync(mine, final);
  fs.rmSync(tmp, { recursive: true });
  console.log(`${errors.length ? 'ERRORS' : 'ok    '} ${s.id.padEnd(22)} ${final}  (${Math.round(seen / s.dur)} fps captured)${errors.length ? '\n  ' + errors.join('\n  ') : ''}`);
}
await browser.close();
