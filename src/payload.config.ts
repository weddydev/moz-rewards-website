import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { seoPlugin } from '@payloadcms/plugin-seo';
import { BlockquoteFeature, BoldFeature, FixedToolbarFeature, HeadingFeature, InlineToolbarFeature, ItalicFeature, lexicalEditor, LinkFeature, OrderedListFeature, ParagraphFeature, UnorderedListFeature, UploadFeature } from '@payloadcms/richtext-lexical';
import { buildConfig } from 'payload';
import sharp from 'sharp';
import { Categories } from './collections/Categories';
import { DemoRequests } from './collections/DemoRequests';
import { Media } from './collections/Media';
import { Plans } from './collections/Plans';
import { Posts } from './collections/Posts';
import { Regions } from './collections/Regions';
import { Users } from './collections/Users';
import { migrations } from './migrations';

const dir = path.dirname(fileURLToPath(import.meta.url));
const cms = process.env.CMS_URL;

export default buildConfig({
  admin: { user: Users.slug, importMap: { baseDir: dir }, meta: { titleSuffix: ' · Moz Rewards', robots: 'noindex, nofollow' }, dateFormat: 'd MMM yyyy, HH:mm', timezones: { defaultTimezone: 'Europe/London' } },
  routes: { admin: '/admin', api: '/cms-api' },
  collections: [Posts, Categories, Plans, Regions, DemoRequests, Media, Users],
  // Only what an article needs. Pasting from Google Docs or Word keeps headings, lists, links and bold; the rest is dropped.
  editor: lexicalEditor({ features: [ParagraphFeature(), HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }), BoldFeature(), ItalicFeature(), LinkFeature({ enabledCollections: ['posts'] }), OrderedListFeature(), UnorderedListFeature(), BlockquoteFeature(), UploadFeature(), FixedToolbarFeature(), InlineToolbarFeature()] }),
  plugins: [seoPlugin({ collections: ['posts'], fields: ({ defaultFields }) => defaultFields.filter((f) => 'name' in f && ['title', 'description'].includes(f.name)), tabbedUI: false })],
  db: postgresAdapter({ pool: { connectionString: process.env.DATABASE_URL, max: 8 }, push: false, migrationDir: path.resolve(dir, 'migrations'), prodMigrations: migrations }),
  secret: process.env.PAYLOAD_SECRET ?? '',
  ...(cms ? { csrf: [cms], cors: [cms] } : {}),
  graphQL: { disable: true },
  telemetry: false,
  // Scheduled publishing: the running site looks once a minute
  jobs: { autoRun: [{ cron: '* * * * *', queue: 'default', limit: 10 }], shouldAutoRun: () => process.env.NEXT_PHASE !== 'phase-production-build' },
  typescript: { outputFile: path.resolve(dir, 'payload-types.ts') },
  upload: { limits: { fileSize: 5 * 1024 * 1024 } },
  sharp,
});
