#!/usr/bin/env node
/* Renders the bloom to transparent WebP. Dev tool only: three.js never ships to visitors.
 *   npm i -D three esbuild playwright sharp && node starter/blob-studio/export.mjs [outDir]
 * Only the approved bloom comes from here. Everything else is made in starter/shape-studio (Blender). */
import { build } from 'esbuild';
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(process.argv[2] ?? 'public/blobs'); fs.mkdirSync(out, { recursive: true });
const JOBS = [ // file, shape, layer, render size, sizes to export
  ['bloom', 'bloom', '', [3200, 3200], [1800]],
  ['bloom-layer-0', 'bloom', '0', [3200, 3200], [1600, 800]], // back petals
  ['bloom-layer-1', 'bloom', '1', [3200, 3200], [1600, 800]], // middle
  ['bloom-layer-2', 'bloom', '2', [3200, 3200], [1600, 800]], // front
];
const js = (await build({ entryPoints: [path.join(here, 'studio.js')], bundle: true, minify: true, format: 'iife', write: false })).outputFiles[0].text;
const browser = await chromium.launch({ ...(process.env.CHROME && { executablePath: process.env.CHROME }), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
for (const [name, k, l, [width, height], sizes] of JOBS) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.route('**/*', (r) => r.fulfill({ contentType: 'text/html', body: `<body style="margin:0;background:transparent"><script>${js.replace(/<\/script/g, '<\\/script')}</script>` }));
  await page.goto(`http://blob.local/?k=${k}${l && '&l=' + l}`);
  await page.waitForFunction(() => document.title === 'done', null, { timeout: 180000 });
  const png = await page.screenshot({ omitBackground: true }); await page.close();
  // Drop the half-transparent rim (it carries a dark fringe) and let the downscale rebuild a clean edge.
  const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 3; i < data.length; i += 4) data[i] = data[i] > 250 ? 255 : 0;
  for (const w of sizes) {
    const f = path.join(out, `${name}${w === sizes[0] ? '' : '-' + w}.webp`);
    await sharp(data, { raw: info }).resize({ width: w, kernel: 'lanczos3' }).webp({ quality: 84, effort: 6 }).toFile(f);
    console.log(path.basename(f), Math.round(fs.statSync(f).size / 1024) + ' KB');
  }
}
await browser.close();
