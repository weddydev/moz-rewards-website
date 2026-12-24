#!/usr/bin/env node
/* Puts screenshots of the running site beside the approved pictures and measures the difference.
 *   node tools/look.mjs --url http://localhost:3000 [--looks tools/looks.json] [--only 02-tap-story]
 * Output: .look/<name>.jpg with three panels: APPROVED, OURS, DIFFERENCE (white = same, dark = different).
 * Score: share of the picture that differs clearly. Words and photos may differ, so read the third panel, not only the number. */
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
const base = arg('url', 'http://localhost:3000'), only = arg('only'), out = '.look', dir = arg('frames', 'reference/target-frames'); fs.mkdirSync(out, { recursive: true });
const looks = JSON.parse(fs.readFileSync(arg('looks', 'tools/looks.json'), 'utf8')).filter((l) => !only || l.name === only);
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
let worst = 0;
for (const l of looks) {
  const m = l.name.startsWith('m'), size = m ? { width: 390, height: 844 } : { width: 1440, height: 900 };
  const page = await browser.newPage({ viewport: size, isMobile: m, hasTouch: m });
  await page.route('**/film/*.mp4', (r) => r.abort()); // the approved pictures show the film's poster, not its moving preview
  await page.goto(base + l.goto); await page.evaluate(() => document.fonts.ready);
  if (l.selector) await page.evaluate(([q, off]) => { const y = document.querySelector(q).getBoundingClientRect().top + scrollY + off * innerHeight; scrollTo({ top: y, behavior: 'instant' }); }, [l.selector, l.offset ?? 0]);
  await page.waitForTimeout(l.wait ?? 3000);
  const ours = await sharp(await page.screenshot()).removeAlpha().raw().toBuffer(); await page.close();
  const want = await sharp(`${dir}/${l.name}.jpg`).resize(size.width, size.height).removeAlpha().raw().toBuffer();
  const n = size.width * size.height, diff = Buffer.alloc(n); let bad = 0;
  for (let i = 0; i < n; i++) { const d = Math.max(Math.abs(ours[i * 3] - want[i * 3]), Math.abs(ours[i * 3 + 1] - want[i * 3 + 1]), Math.abs(ours[i * 3 + 2] - want[i * 3 + 2])); if (d > 40) bad++; diff[i] = 255 - Math.min(255, d * 2); }
  const raw = { width: size.width, height: size.height }, png = (b, c) => sharp(b, { raw: { ...raw, channels: c } }).toColourspace('srgb').png().toBuffer();
  const tag = (t) => Buffer.from(`<svg width="420" height="44"><rect width="420" height="44" fill="#fff" fill-opacity=".9"/><text x="12" y="31" font-family="sans-serif" font-size="24" fill="#d00">${t}</text></svg>`);
  const W = size.width, pct = (bad / n) * 100; worst = Math.max(worst, pct);
  await sharp({ create: { width: W * 3 + 40, height: size.height, channels: 3, background: '#777' } }).composite([
    { input: await png(want, 3), left: 0, top: 0 }, { input: await png(ours, 3), left: W + 20, top: 0 }, { input: await png(diff, 1), left: W * 2 + 40, top: 0 },
    { input: tag('APPROVED'), left: 0, top: 0 }, { input: tag('OURS'), left: W + 20, top: 0 }, { input: tag(`DIFFERENCE ${pct.toFixed(1)}%`), left: W * 2 + 40, top: 0 }]).jpeg({ quality: 86 }).toFile(`${out}/${l.name}.jpg`);
  console.log(`${pct.toFixed(1).padStart(5)}%  ${l.name}  .look/${l.name}.jpg`);
}
await browser.close(); console.log(`Largest difference ${worst.toFixed(1)}%. Now open the pictures.`);
