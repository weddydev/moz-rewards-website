import type { CollectionConfig } from 'payload';
import { regions } from '@/content/nav';
import { anyone, isEditor } from './access';
import { afterChange, afterDelete } from './changed';

/** Prices are written as they should appear, such as £29 or Rs 4,500. A region without one says "Ask us for a price". */
export const Plans: CollectionConfig = {
  slug: 'plans',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'period', 'updatedAt'], group: 'Pricing' },
  access: { create: isEditor, delete: isEditor, read: anyone, update: isEditor },
  hooks: { afterChange: [afterChange('plans', () => ['/pricing'])], afterDelete: [afterDelete('plans', () => ['/pricing'])] },
  fields: [
    { name: 'name', type: 'select', required: true, unique: true, options: ['Monthly', 'Lifetime'] },
    { name: 'period', type: 'text', required: true, maxLength: 40, admin: { description: 'The small line under the price.' } },
    { name: 'prices', type: 'group', admin: { description: 'Write the price as customers should read it, with its currency sign.' }, fields: regions.map((r) => ({ name: r.code, type: 'text' as const, label: `${r.name}, ${r.symbol}`, maxLength: 12 })) },
    { name: 'features', type: 'array', maxRows: 9, admin: { description: 'The ticks under the price. Leave empty to keep the ones on the site now.' }, fields: [{ name: 'text', type: 'text', required: true, maxLength: 44 }] },
  ],
};
