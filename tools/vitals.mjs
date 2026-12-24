#!/usr/bin/env node
/* Lighthouse, mobile, on every kind of page: middle of three runs against the budgets in docs/07-PERFORMANCE.md.
 *   node tools/vitals.mjs http://localhost:3000 [/pricing /blog …]                                              */
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
const [base = 'http://localhost:3000', ...only] = process.argv.slice(2);
const pages = only.length ? only : ['/', '/pricing', '/features', '/features/gold-vault', '/for/cafes', '/book-a-demo', '/blog'];
const runs = Number(process.env.RUNS ?? 3); let failed = false;
const chrome = await chromeLauncher.launch({ chromePath: process.env.CHROME, chromeFlags: ['--headless=new', '--no-sandbox'] });
const limits = { perf: [90, '>='], seo: [100, '>='], a11y: [95, '>='], lcp: [2000, '<='], cls: [0.05, '<='], tbt: [200, '<='], kb: [450, '<='] };
// The owner accepted 490 KB for Home on 24 December 2026. Every other page keeps 450.
const limitFor = (page, k, lim) => (k === 'kb' && page === '/' ? 490 : lim);
console.log('page'.padEnd(24), Object.keys(limits).map((k) => k.padStart(8)).join(''));
for (const p of pages) {
  const all = [];
  for (let i = 0; i < runs; i++) {
    const { lhr } = await lighthouse(base + p, { port: chrome.port, onlyCategories: ['performance', 'accessibility', 'seo'], logLevel: 'error' });
    const a = lhr.audits, c = lhr.categories;
    all.push({ perf: c.performance.score * 100, seo: c.seo.score * 100, a11y: c.accessibility.score * 100, lcp: a['largest-contentful-paint'].numericValue, cls: a['cumulative-layout-shift'].numericValue, tbt: a['total-blocking-time'].numericValue, kb: a['total-byte-weight'].numericValue / 1024 });
  }
  const mid = (k) => all.map((r) => r[k]).sort((x, y) => x - y)[Math.floor(runs / 2)];
  console.log(p.padEnd(24), Object.entries(limits).map(([k, [lim, op]]) => { const v = mid(k), max = limitFor(p, k, lim), ok = op === '>=' ? Math.round(v) >= max : Math.round(v) <= max; failed ||= !ok; return ((ok ? '' : '!') + (k === 'cls' ? v.toFixed(3) : Math.round(v))).padStart(8); }).join(''));
}
await chrome.kill();
console.log(failed ? '\n! = over budget' : '\nAll within budget'); process.exit(failed ? 1 : 0);
