import type { CollectionConfig } from 'payload';
import { APIError } from 'payload';
import { slugify } from '@/lib/slug';
import { isEditor, isTeam, ownDraftOrEditor, publishedOrTeam, role } from './access';
import { afterChange, afterDelete } from './changed';

const paths = (doc: Record<string, unknown>) => ['/', '/blog', `/blog/${doc.slug}`, '/sitemap.xml'];
const grounds = ['honey', 'lilac', 'mint', 'blush', 'gold', 'pearl'], coverShapes = ['balanced-bars', 'ind-retail', 'pebble', 'ind-cafe', 'ind-restaurant', 'ind-beauty', 'ind-hotel', 'disc-spiral', 'archway', 'reward-box', 'ingot-trio', 'ribbon', 'tap-base'];
const options = (list: string[]) => list.map((value) => ({ value, label: value.replace('ind-', '').replaceAll('-', ' ') }));

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Article', plural: 'Articles' },
  defaultSort: '-publishedAt',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'category', '_status', 'publishedAt'], group: 'Blog' },
  access: { create: isTeam, delete: isEditor, read: publishedOrTeam, readVersions: isTeam, update: ownDraftOrEditor },
  versions: { maxPerDoc: 30, drafts: { autosave: { interval: 1500 }, schedulePublish: true } },
  hooks: {
    beforeChange: [({ data, req, originalDoc }) => {
      if (data._status !== 'published') return data;
      if (req.user && role(req) === 'author') throw new APIError('Authors can save drafts. Ask an editor to publish this article.', 403);
      return { ...data, everPublished: true, publishedAt: data.publishedAt ?? originalDoc?.publishedAt ?? new Date().toISOString() };
    }],
    afterChange: [afterChange('posts', paths)], afterDelete: [afterDelete('posts', paths)],
  },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 60, admin: { description: 'Up to 60 characters, so it fits on two lines.' } },
    { name: 'summary', type: 'textarea', required: true, maxLength: 220, admin: { description: 'The answer in a sentence or two. It opens the article.' } },
    { name: 'body', type: 'richText', required: true },
    { name: 'category', type: 'relationship', relationTo: 'categories', required: true, admin: { position: 'sidebar' } },
    { name: 'publishedAt', type: 'date', label: 'Date shown', admin: { position: 'sidebar', description: 'Filled in when you publish. To publish later, use Schedule Publish beside the Publish button.', date: { displayFormat: 'd MMM yyyy' } } },
    { name: 'cover', type: 'upload', relationTo: 'media', admin: { position: 'sidebar', description: 'Any photo works: its light and colours are matched to the design for you. Without a photo the shape below is used.' } },
    { name: 'shape', type: 'select', defaultValue: 'balanced-bars', options: options(coverShapes), admin: { position: 'sidebar', condition: (d) => !d?.cover } },
    { name: 'ground', type: 'select', defaultValue: 'honey', label: 'Card colour', options: options(grounds), admin: { position: 'sidebar', description: 'The colour behind the shape, or the tint of the photo.' } },
    { name: 'author', type: 'relationship', relationTo: 'users', admin: { position: 'sidebar', readOnly: true }, defaultValue: ({ user }: { user?: { id: number | string } | null }) => user?.id },
    { name: 'slug', type: 'text', unique: true, index: true, label: 'Address', admin: { position: 'sidebar', description: 'Made from the title. It is locked after the first publish, so links never break.' },
      hooks: { beforeValidate: [({ value, originalDoc, data }) => originalDoc?.everPublished && originalDoc.slug ? originalDoc.slug : slugify(value || data?.title) || undefined] } },
    { name: 'everPublished', type: 'checkbox', defaultValue: false, admin: { hidden: true } },
  ],
};
