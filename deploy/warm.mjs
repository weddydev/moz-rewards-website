// Makes every picture size once, so no visitor waits for it. Run after each release, on the server:
//   docker compose exec -T web node --input-type=module - < warm.mjs
// Finished pictures are kept in the "pictures" volume, so after the first time only new ones take work.
const base = process.env.BASE ?? 'http://127.0.0.1:3000';
const widths = new Set([256, 384, 640, 750, 828, 1080, 1200, 1920]);
const text = async (path) => (await fetch(base + path)).text();

const pages = [...(await text('/sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const pictures = new Set();
for (const page of pages) {
  for (const [url] of (await text(page)).replaceAll('&amp;', '&').matchAll(/\/_next\/image\?url=[^\s"\\,]+/g)) {
    if (widths.has(Number(new URL(url, base).searchParams.get('w')))) pictures.add(url);
  }
}

let failed = 0;
const start = Date.now();
// One at a time, so the site stays quick while this runs
for (const url of pictures) {
  const answer = await fetch(base + url, { headers: { Accept: 'image/avif,image/webp' } });
  await answer.arrayBuffer();
  if (!answer.ok) { failed += 1; console.error(answer.status, url); }
}
console.log(`${pages.length} pages, ${pictures.size} pictures ready in ${Math.round((Date.now() - start) / 1000)} s, ${failed} failed`);
process.exit(failed || !pictures.size ? 1 : 0);
