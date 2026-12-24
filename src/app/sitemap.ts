import type { MetadataRoute } from 'next';
import { pages, type Page } from '@/content/pages';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.filter((p: Page) => !p.noindex).map((p) => ({ url: SITE_URL + p.path, lastModified: p.updated }));
}
