import type { Metadata } from 'next';
import { film, filmWords } from '@/content/home';
import { getPage, type Page } from '@/content/pages';
import { SITE_NAME, SITE_URL } from './site';

const absolute = (path: string) => SITE_URL + (path === '/' ? '' : path);

export function pageMetadata(page: Page): Metadata {
  const images = [{ url: absolute(`/share/${page.path === '/' ? 'home' : page.path.slice(1).split('?')[0]}`), width: 1200, height: 630, alt: page.h1 }];
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: absolute(page.path) },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_GB', url: absolute(page.path), title: page.title, description: page.description, images },
    twitter: { card: 'summary_large_image', title: page.title, description: page.description, images },
    ...(page.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Home, then the overview page when there is one, then the page itself */
export function breadcrumbs(page: Page): Page[] {
  if (page.path === '/') return [getPage('/')];
  const parent = page.path.startsWith('/features/') ? [getPage('/features')] : /^\/blog\//.test(page.path) ? [getPage('/blog')] : [];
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

/** Home, plus its launch film */
export function homeGraph(page: Page) {
  const graph = pageGraph(page);
  graph['@graph'].push({ '@type': 'VideoObject', '@id': `${SITE_URL}/#film`, name: `${SITE_NAME}: the launch film`, description: film.text, thumbnailUrl: SITE_URL + film.still, uploadDate: `${film.uploaded}T09:00:00Z`, duration: `PT${film.seconds}S`, contentUrl: SITE_URL + film.large, transcript: filmWords, inLanguage: 'en-GB', publisher: { '@id': `${SITE_URL}/#organization` } } as never);
  return graph;
}

type Written = { slug: string; title: string; summary: string; seoTitle: string; seoDescription: string; date: string; updated: string; cover?: { src: string }; shape: string };
/** An article: the page itself plus a BlogPosting written and published by the company */
export function articleGraph(a: Written) {
  const graph = pageGraph({ path: `/blog/${a.slug}`, name: a.title, title: a.seoTitle, description: a.seoDescription, h1: a.title, intro: a.summary, updated: a.updated });
  const url = `${SITE_URL}/blog/${a.slug}`, org = { '@id': `${SITE_URL}/#organization` };
  graph['@graph'].push({ '@type': 'BlogPosting', '@id': `${url}#article`, headline: a.title, description: a.seoDescription, image: SITE_URL + (a.cover?.src ?? `/blobs/${a.shape}.webp`), datePublished: a.date, dateModified: a.updated, author: org, publisher: org, mainEntityOfPage: { '@id': `${url}#webpage` }, inLanguage: 'en-GB' } as never);
  return graph;
}
