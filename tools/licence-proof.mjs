/* Keeps dated proof that every borrowed photo was free. node tools/licence-proof.mjs
 * Saves the licence page of each photo as a PDF, the licence text, and a list of fingerprints (MANIFEST.txt) that can be time-stamped. */
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const root = 'licences', browser = await chromium.launch(), view = { viewport: { width: 1200, height: 1000 } };
const keep = async (url, file, scripts = true) => {
  if (existsSync(file)) return; // what is already time-stamped is never written again
  const page = await browser.newPage({ ...view, javaScriptEnabled: scripts });
  const answer = await page.goto(url, { waitUntil: 'load', timeout: 45000 });
  if (!answer.ok()) throw new Error(`${answer.status()} ${url}`);
  const text = await page.evaluate(() => document.body.innerText);
  if (!/CC0|Creative Commons Zero|public domain/i.test(text)) throw new Error(`No CC0 on ${url}`);
  const at = new Date().toISOString();
  await page.pdf({ path: file, format: 'A4', printBackground: true, displayHeaderFooter: true, margin: { top: '16mm', bottom: '16mm', left: '8mm', right: '8mm' }, headerTemplate: `<div style="font-size:8px;padding-left:8mm">${url.replaceAll('&', '&amp;')} · saved ${at}</div>`, footerTemplate: '<div style="font-size:8px;padding-left:8mm"><span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
  console.log(at, file);
};
for (const code of await readdir(`${root}/photos`)) {
  if (code.includes('.')) continue;
  const record = JSON.parse(await readFile(`${root}/photos/${code}/commons-record.json`, 'utf8'));
  await keep(record.imageinfo[0].descriptionurl, `${root}/photos/${code}/licence-page.pdf`);
}
await keep('https://creativecommons.org/publicdomain/zero/1.0/legalcode.en', `${root}/cc0-1.0-legal-text.pdf`);
// Unsplash used CC0 until June 2017. This is its own licence page on 6 June 2017, after all our photos from there were published. Scripts are off, because its own from 2017 no longer work.
await keep('https://web.archive.org/web/20170606142805/https://unsplash.com/license', `${root}/unsplash-licence-on-2017-06-06.pdf`, false);
await browser.close();

const files = (await readdir(root, { recursive: true, withFileTypes: true })).filter((f) => f.isFile() && !/^(MANIFEST|README|\.)/.test(f.name)).map((f) => `${f.parentPath}/${f.name}`).sort();
const lines = await Promise.all(files.map(async (f) => `${createHash('sha256').update(await readFile(f)).digest('hex')}  ${f.slice(root.length + 1)}`));
await writeFile(`${root}/MANIFEST.txt`, `Photo licence proof for mozrewards.com, made ${new Date().toISOString()}\nSHA-256 of every file in this folder:\n\n${lines.join('\n')}\n`);
