import path from 'node:path';
import type { CollectionConfig } from 'payload';
import { APIError } from 'payload';
import sharp from 'sharp';
import { anyone, isEditor, isTeam } from './access';

/** How light and how colourful a picture is, so that the site can match it to the design by itself */
async function measure(file: Buffer) {
  const px = await sharp(file).rotate().flatten({ background: '#fff' }).resize(48, 48, { fit: 'fill' }).toColourspace('srgb').raw().toBuffer();
  let light = 0, colour = 0;
  for (let i = 0; i < px.length; i += 3) { const [r, g, b] = [px[i], px[i + 1], px[i + 2]]; light += 0.2126 * r + 0.7152 * g + 0.0722 * b; colour += Math.max(r, g, b) - Math.min(r, g, b); }
  const share = (sum: number) => Math.round((sum / (px.length / 3) / 255) * 1000) / 1000;
  return { light: share(light), colour: share(colour) };
}

/** Pictures are rewritten as WebP, which also removes the place where a photo was taken */
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Picture', plural: 'Pictures' },
  admin: { useAsTitle: 'alt', defaultColumns: ['filename', 'alt', 'updatedAt'] },
  access: { create: isTeam, delete: isEditor, read: anyone, update: isTeam },
  upload: {
    staticDir: path.resolve(/*turbopackIgnore: true*/ process.env.MEDIA_DIR ?? 'media'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    formatOptions: { format: 'webp', options: { quality: 84 } },
    resizeOptions: { width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true },
    focalPoint: true, crop: true,
  },
  hooks: { beforeOperation: [({ args, req }) => { if ((req.file?.size ?? 0) > 5 * 1024 * 1024) throw new APIError('This picture is larger than 5 MB. Please make it smaller first.', 400); return args; }],
    beforeChange: [async ({ data, req }) => req.file?.data?.length ? { ...data, ...await measure(req.file.data) } : data] },
  fields: [
    { name: 'alt', type: 'text', required: true, label: 'What the picture shows', admin: { description: 'One plain sentence for people who cannot see it.' } },
    { name: 'light', type: 'number', admin: { hidden: true } }, { name: 'colour', type: 'number', admin: { hidden: true } },
  ],
};
