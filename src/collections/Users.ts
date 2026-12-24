import type { CollectionConfig } from 'payload';
import { isAdmin, isAdminField, isTeam } from './access';

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Person', plural: 'People' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'email', 'role'], group: 'Settings' },
  auth: { maxLoginAttempts: 6, lockTime: 15 * 60 * 1000, tokenExpiration: 12 * 3600, cookies: { sameSite: 'Lax', secure: process.env.CMS_URL?.startsWith('https') } },
  access: { create: isAdmin, delete: isAdmin, read: isTeam, update: (args) => isAdmin(args) || (args.req.user ? { id: { equals: args.req.user.id } } : false) },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'role', type: 'select', required: true, defaultValue: 'author', saveToJWT: true, access: { update: isAdminField },
      admin: { description: 'Admins manage people. Editors publish. Authors write drafts.' },
      options: [{ label: 'Admin', value: 'admin' }, { label: 'Editor', value: 'editor' }, { label: 'Author', value: 'author' }] },
  ],
  hooks: {
    // The very first person has to be able to add the others
    beforeChange: [async ({ data, operation, req }) => operation === 'create' && !(await req.payload.count({ collection: 'users' })).totalDocs ? { ...data, role: 'admin' } : data],
  },
};
