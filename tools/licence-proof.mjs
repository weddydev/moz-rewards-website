/* Keeps dated proof that every borrowed photo was free. node tools/licence-proof.mjs
 * Saves the licence page of each photo as a PDF, the licence text, and a list of fingerprints (MANIFEST.txt) that can be time-stamped. */
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const root = 'licences', browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1200, height: 1000 } });
const keep = async (url, file) => {
  const answer = await page.goto(url, { waitUntil: 'load', timeout: 45000 });
  if (!answer.ok()) throw new Error(`${answer.status()} ${url}`);
  const text = await page.evaluate(() => document.body.innerText);
  if (!/CC0|public domain/i.test(text)) throw new Error(`No CC0 on ${url}`);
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
await browser.close();

const files = (await readdir(root, { recursive: true, withFileTypes: true })).filter((f) => f.isFile() && !/^(MANIFEST|README|\.)/.test(f.name)).map((f) => `${f.parentPath}/${f.name}`).sort();
const lines = await Promise.all(files.map(async (f) => `${createHash('sha256').update(await readFile(f)).digest('hex')}  ${f.slice(root.length + 1)}`));
await writeFile(`${root}/MANIFEST.txt`, `Photo licence proof for mozrewards.com, made ${new Date().toISOString()}\nSHA-256 of every file in this folder:\n\n${lines.join('\n')}\n`);
