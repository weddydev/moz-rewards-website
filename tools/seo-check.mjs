#!/usr/bin/env node
/* Reads every page in the sitemap as plain HTML, the way a crawler first sees it (no JavaScript), and fails on
 * anything that would hurt search. No dependencies.   node tools/seo-check.mjs http://localhost:3000        */
const base = (process.argv[2] ?? 'http://localhost:3000').replace(/\/$/, '');
const get = async (u) => { const r = await fetch(u, { redirect: 'manual' }); return { status: r.status, type: r.headers.get('content-type') ?? '', robots: r.headers.get('x-robots-tag') ?? '', html: await r.text() }; };
const strip = (h) => h.replace(/<(script|style|noscript|template|svg)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
const attr = (tag, a) => tag.match(new RegExp(`\\s${a}=("([^"]*)"|'([^']*)')`, 'i'))?.slice(2).find((x) => x !== undefined);
const meta = (h, n) => { const t = (h.match(/<meta\b[^>]*>/gi) ?? []).find((m) => attr(m, 'name') === n || attr(m, 'property') === n); return t && attr(t, 'content'); };
const local = (u) => u.replace(/^https?:\/\/[^/]+/, base);

async function sitemap(u) {
  const { status, html } = await get(u); if (status !== 200) throw new Error(`${u} answered ${status}`);
  const locs = [...html.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1]);
  return /<sitemapindex/i.test(html) ? (await Promise.all(locs.map((l) => sitemap(local(l))))).flat() : locs;
}
const urls = await sitemap(base + '/sitemap.xml');
const seen = { title: new Map(), desc: new Map(), h1: new Map() }; const links = new Map(); let bad = 0;
for (const url of urls) {
  const p = new URL(url).pathname, E = [], W = []; const r = await get(local(url)); const h = r.html;
  if (r.status !== 200) E.push(`status ${r.status}`);
  if (/noindex/i.test(r.robots + (meta(h, 'robots') ?? ''))) E.push('is noindex but listed in the sitemap');
  const title = strip(h.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ''), desc = meta(h, 'description') ?? '';
  if (!title) E.push('no title'); else if (title.length > 60) W.push(`title ${title.length} characters`);
  if (!desc) E.push('no meta description'); else if (desc.length < 70 || desc.length > 160) W.push(`description ${desc.length} characters`);
  const h1 = [...h.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => strip(m[1]));
  if (h1.length !== 1) E.push(`${h1.length} H1 headings`);
  const canon = (h.match(/<link\b[^>]*>/gi) ?? []).find((l) => attr(l, 'rel') === 'canonical'); const ch = canon && attr(canon, 'href');
  if (!ch) E.push('no canonical'); else if (new URL(ch, url).pathname.replace(/\/$/, '') !== p.replace(/\/$/, '')) E.push(`canonical points to ${ch}`);
  if (!/<html[^>]*\slang=/i.test(h)) E.push('no lang on <html>');
  for (const k of ['og:title', 'og:description', 'og:image', 'og:url']) if (!meta(h, k)) W.push(`no ${k}`);
  let types = []; for (const m of h.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) { try { const j = JSON.parse(m[1]); types.push(...[j['@graph'] ?? j].flat().map((x) => x['@type'])); } catch { E.push('broken JSON-LD'); } }
  if (!types.length) W.push('no JSON-LD'); if (types.flat().includes('AggregateRating') || /"aggregateRating"/.test(h)) E.push('AggregateRating found: only allowed with real reviews shown on the page');
  const imgs = h.match(/<img\b[^>]*>/gi) ?? []; const noAlt = imgs.filter((i) => attr(i, 'alt') === undefined).length; if (noAlt) E.push(`${noAlt} images without alt`);
  const noSize = imgs.filter((i) => !(attr(i, 'width') && attr(i, 'height')) && !/data-nimg="fill"/.test(i)).length; if (noSize) W.push(`${noSize} images without width and height`);
  const words = strip(h.match(/<main[\s\S]*<\/main>/i)?.[0] ?? h).split(' ').length; if (words < 250 && !/legal|contact|demo/.test(p)) W.push(`only ${words} words in <main> before JavaScript`);
  const out = new Set([...h.matchAll(/<a\b[^>]*\shref="([^"#]+)/gi)].map((m) => new URL(m[1], url)).filter((u) => u.hostname === new URL(url).hostname).map((u) => u.pathname)); out.forEach((l) => links.set(l, [...(links.get(l) ?? []), p]));
  for (const [k, v] of [['title', title], ['desc', desc], ['h1', h1[0]]]) if (v) { if (seen[k].has(v)) E.push(`same ${k} as ${seen[k].get(v)}`); else seen[k].set(v, p); }
  if (E.length) bad++; console.log(`${E.length ? 'FAIL' : W.length ? 'warn' : 'ok  '} ${p}${[...E.map((x) => '\n     x ' + x), ...W.map((x) => '\n     ! ' + x)].join('')}`);
}
for (const u of urls) { const p = new URL(u).pathname; if (p !== '/' && !(links.get(p) ?? []).some((f) => f !== p)) { bad++; console.log(`FAIL ${p}\n     x orphan: no other page links to it`); } }
for (const [l, from] of links) { const { status } = await get(base + l); if (status >= 400) { bad++; console.log(`FAIL broken link ${l} (${status}) on ${from[0]}`); } else if (status >= 300 && urls.some((u) => new URL(u).pathname === l)) console.log(`warn link ${l} redirects`); }
console.log(`\n${urls.length} pages checked, ${bad} problems.`); process.exit(bad ? 1 : 0);
