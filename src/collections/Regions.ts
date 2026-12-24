import type { CollectionConfig } from 'payload';
import { regions } from '@/content/nav';
import { anyone, isAdmin, isEditor } from './access';
import { afterChange } from './changed';

export const Regions: CollectionConfig = {
  slug: 'regions',
  defaultSort: 'order',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'code', 'currency', 'whatsapp'], group: 'Pricing', description: 'The WhatsApp number appears on the contact page as soon as it is saved. The five names and currencies are part of the design.' },
  access: { create: isAdmin, delete: isAdmin, read: anyone, update: isEditor },
  hooks: { afterChange: [afterChange('regions', () => ['/contact'])] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'code', type: 'select', required: true, unique: true, options: regions.map((r) => r.code) },
    { name: 'flag', type: 'text' }, { name: 'currency', type: 'text', required: true },
    { name: 'whatsapp', type: 'text', label: 'WhatsApp number', admin: { description: 'With the country code, such as +44 7700 900123. Leave empty to hide it.' }, validate: (v: unknown) => !v || /^\+[\d ]{8,18}$/.test(String(v)) || 'Begin with + and the country code' },
    { name: 'order', type: 'number', defaultValue: 10 },
  ],
};
