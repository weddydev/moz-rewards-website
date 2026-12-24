/* The five region photos: crop, soften and tint each original into the colours of its card. node tools/region-photos.mjs
 * Originals and proof of their licence are in licences/photos. A changed picture needs a new version number, because pictures are kept for a year. */
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const VERSION = 2, W = 960, H = 1278;
// left, top and width of the crop, as shares of the original · the card's light colour, and the colour that shadows are lifted to
const photos = {
  gb: { crop: [0.27, 0, 0.5], light: '#f6f3ff', deep: '#625a68' },
  pk: { crop: [0.27, 0.02, 0.55], light: '#fff0c4', deep: '#7a5a22' },
  sa: { crop: [0.3, 0, 0.56], light: '#e6f7ee', deep: '#5b7466' },
  tr: { crop: [0.06, 0.04, 0.9], light: '#ffece2', deep: '#7d5a4c' },
  in: { crop: [0.27, 0.08, 0.46], light: '#fff3da', deep: '#7c6238' },
};
const flat = (color, alpha) => sharp({ create: { width: W, height: H, channels: 4, background: { ...hex(color), alpha } } }).png().toBuffer();
const hex = (h) => ({ r: parseInt(h.slice(1, 3), 16), g: parseInt(h.slice(3, 5), 16), b: parseInt(h.slice(5, 7), 16) });

await mkdir('public/photos', { recursive: true });
await Promise.all(Object.entries(photos).map(async ([code, { crop: [l, t, w], light, deep }]) => {
  const source = sharp(`licences/photos/${code}/original.jpg`).rotate(), upright = await source.toBuffer({ resolveWithObject: true }), { width, height } = upright.info;
  const cw = Math.min(width * w, height / (H / W)), ch = cw * (H / W);
  const box = { left: Math.round(Math.min(l * width, width - cw)), top: Math.round(Math.min(t * height, height - ch)), width: Math.floor(cw), height: Math.floor(ch) };
  const soft = await sharp(upright.data).extract(box).resize(W, H).modulate({ saturation: 0.72, brightness: 1.12 }).toBuffer();
  const lifted = await sharp(soft).composite([{ input: await flat(deep, 1), blend: 'screen' }]).toBuffer(); // no blacks: shadows become the card's own deep colour
  const veil = Buffer.from(`<svg width="${W}" height="${H}"><defs><linearGradient id="v" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="${light}" stop-opacity=".5"/><stop offset=".55" stop-color="${light}" stop-opacity=".12"/><stop offset="1" stop-color="${light}" stop-opacity=".3"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#v)"/></svg>`);
  await sharp(lifted).composite([{ input: await flat(light, 1), blend: 'multiply' }, { input: veil }]).webp({ quality: 80 }).toFile(`public/photos/region-${code}-${VERSION}.webp`);
}));
console.log('five photos written to public/photos');
