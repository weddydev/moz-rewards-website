import type { CollectionConfig } from 'payload';
import { slugify } from '@/lib/slug';
import { anyone, isEditor } from './access';
import { afterChange, afterDelete } from './changed';

const paths = (doc: Record<string, unknown>) => ['/blog', `/blog/category/${doc.slug}`];

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'slug'], group: 'Blog' },
  access: { create: isEditor, delete: isEditor, read: anyone, update: isEditor },
  hooks: { afterChange: [afterChange('posts', paths)], afterDelete: [afterDelete('posts', paths)] },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 24, admin: { description: 'Shown on the round buttons of the blog, so keep it short.' } },
    { name: 'heading', type: 'text', required: true, maxLength: 60, admin: { description: 'The large heading of the category page.' } },
    { name: 'intro', type: 'textarea', required: true, minLength: 70, maxLength: 160, admin: { description: 'One or two sentences, 70 to 160 characters. Also used by search engines.' } },
    { name: 'slug', type: 'text', unique: true, index: true, admin: { position: 'sidebar', readOnly: true, description: 'The address. It is made once and then stays.' },
      hooks: { beforeValidate: [({ originalDoc, data }) => originalDoc?.slug || slugify(data?.name)] } },
    { name: 'order', type: 'number', defaultValue: 10, admin: { position: 'sidebar' } },
  ],
};
