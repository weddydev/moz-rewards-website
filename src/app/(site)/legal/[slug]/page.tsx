import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { Closing } from '@/components/Closing';
import { childPages, childSlugs, findChild } from '@/content/pages';
import { pageGraph, pageMetadata } from '@/lib/seo';

type Props = PageProps<'/legal/[slug]'>;

/** Only the headings a solicitor will need to fill. We do not write legal text ourselves. */
const contents: Record<string, string[]> = {
  privacy: ['Who we are', 'What we collect', 'Why we use it', 'How long we keep it', 'Who we share it with', 'Your rights', 'How to reach us'],
  terms: ['About these terms', 'Using this website', 'Our content', 'Links to other sites', 'Our responsibility to you', 'Changes to these terms'],
  cookies: ['What cookies are', 'The cookies we use', 'How to change your choice'],
};

export const dynamicParams = false;
export const generateStaticParams = () => childSlugs('/legal').filter((slug) => slug in contents).map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const page = findChild('/legal', (await params).slug);
  return page ? pageMetadata(page) : {};
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params, page = findChild('/legal', slug);
  if (!page) notFound();
  const id = (t: string) => t.toLowerCase().replaceAll(' ', '-');
  return (
    <>
      <main className="legal">
        <JsonLd data={pageGraph(page)} />
        <nav className="legal__side" aria-label="On this page"><b>On this page</b><ul>{contents[slug].map((c) => <li key={c}><a href={`#${id(c)}`}>{c}</a></li>)}</ul>
          <ul style={{ marginTop: 32 }}>{childPages('/legal').filter((p) => p !== page).map((p) => <li key={p.path}><Link href={p.path}>{p.name}</Link></li>)}</ul></nav>
        <article className="legal__body">
          <h1>{page.h1}</h1><p className="legal__draft">This page is still being written. This website has no advertising and does not track you. Its one cookie remembers the region you pick for prices. If you send us a form, we keep what you typed so that we can reply.</p>
          {contents[slug].map((c) => <section key={c}><h2 id={id(c)}>{c}</h2><p>This part is on its way. Until then, <Link href="/contact">ask us</Link> and we will answer you directly.</p></section>)}
        </article>
      </main>
      <Closing title={'Questions first?\nAsk us'} text="We would rather explain it than hide it." />
    </>
  );
}
