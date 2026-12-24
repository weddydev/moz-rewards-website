import type { Access, FieldAccess, PayloadRequest, Where } from 'payload';

type Person = { id: number | string; role?: 'admin' | 'editor' | 'author' } | null;
const person = (req: PayloadRequest) => req.user as Person;

export const isAdmin: Access = ({ req }) => person(req)?.role === 'admin';
export const isEditor: Access = ({ req }) => ['admin', 'editor'].includes(person(req)?.role ?? '');
export const isTeam: Access = ({ req }) => Boolean(req.user);
export const isAdminField: FieldAccess = ({ req }) => person(req)?.role === 'admin';
export const anyone: Access = () => true;
export const nobody: Access = () => false;

/** The team sees everything, everybody else only what is published */
export const publishedOrTeam: Access = ({ req }) => req.user ? true : { _status: { equals: 'published' } };
/** Authors change their own drafts only. Editors and admins change everything. */
export const ownDraftOrEditor: Access = (args) => {
  if (isEditor(args)) return true;
  const me = person(args.req);
  if (!me) return false;
  const mine: Where = { author: { equals: me.id } }, draft: Where = { _status: { not_equals: 'published' } };
  return { and: [mine, draft] };
};
export const role = (req: PayloadRequest) => person(req)?.role;
