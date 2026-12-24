import type { Metadata } from 'next';
import { getPage, type Page } from '@/content/pages';
import { SITE_NAME, SITE_URL } from './site';

const absolute = (path: string) => SITE_URL + (path === '/' ? '' : path);

export function pageMetadata(page: Page): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: absolute(page.path) },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_GB', url: absolute(page.path), title: page.title, description: page.description },
    ...(page.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Home, then the overview page when there is one, then the page itself */
export function breadcrumbs(page: Page): Page[] {
  if (page.path === '/') return [getPage('/')];
  const parent = page.path.startsWith('/features/') ? [getPage('/features')] : [];
  return [getPage('/'), ...parent, page];
}

/** One JSON-LD graph per page. The logo and social links join the Organization when the owner supplies them. */
export function pageGraph(page: Page) {
  const url = absolute(page.path);
  const org = `${SITE_URL}/#organization`, site = `${SITE_URL}/#website`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': org, name: SITE_NAME, url: SITE_URL },
      { '@type': 'WebSite', '@id': site, name: SITE_NAME, url: SITE_URL, inLanguage: 'en-GB', publisher: { '@id': org } },
      { '@type': page.path === '/contact' ? 'ContactPage' : 'WebPage', '@id': `${url}#webpage`, url, name: page.title, description: page.description, inLanguage: 'en-GB', isPartOf: { '@id': site }, ...(page.path === '/' ? {} : { breadcrumb: { '@id': `${url}#breadcrumb` } }) },
      ...(page.path === '/' ? [] : [{
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: breadcrumbs(page).map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, item: absolute(p.path) })),
      }]),
    ],
  };
}
