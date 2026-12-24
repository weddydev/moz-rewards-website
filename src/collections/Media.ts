import path from 'node:path';
import type { CollectionConfig } from 'payload';
import { APIError } from 'payload';
import { anyone, isEditor, isTeam } from './access';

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
    focalPoint: false, crop: true,
  },
  hooks: { beforeOperation: [({ args, req }) => { if ((req.file?.size ?? 0) > 5 * 1024 * 1024) throw new APIError('This picture is larger than 5 MB. Please make it smaller first.', 400); return args; }] },
  fields: [{ name: 'alt', type: 'text', required: true, label: 'What the picture shows', admin: { description: 'One plain sentence for people who cannot see it.' } }],
};
