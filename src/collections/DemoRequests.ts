import type { CollectionConfig } from 'payload';
import { isAdmin, isEditor, nobody } from './access';

/** What visitors send through the forms. The site writes them, nobody edits them, and they go after twelve months. */
export const DemoRequests: CollectionConfig = {
  slug: 'demo-requests',
  labels: { singular: 'Request', plural: 'Requests' },
  defaultSort: '-createdAt',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'kind', 'shop', 'contact', 'createdAt'], description: 'Read only. Requests are deleted after twelve months.' },
  access: { create: nobody, update: nobody, delete: isAdmin, read: isEditor },
  hooks: {
    afterChange: [async ({ doc, req }) => {
      const old = new Date(); old.setFullYear(old.getFullYear() - 1);
      await req.payload.delete({ collection: 'demo-requests', where: { createdAt: { less_than: old.toISOString() } }, overrideAccess: true, req });
      return doc;
    }],
  },
  fields: [
    { name: 'kind', type: 'select', required: true, options: [{ value: 'demo', label: 'Demo' }, { value: 'region', label: 'Outside the five regions' }, { value: 'message', label: 'Message' }] },
    { name: 'name', type: 'text', required: true }, { name: 'contact', type: 'text', required: true },
    { name: 'shop', type: 'text' }, { name: 'region', type: 'text' }, { name: 'place', type: 'text' }, { name: 'topic', type: 'text' }, { name: 'note', type: 'textarea' },
  ],
};
