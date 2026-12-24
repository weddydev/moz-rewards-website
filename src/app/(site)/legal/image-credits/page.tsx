import Image from 'next/image';
import Link from 'next/link';
import { Closing } from '@/components/Closing';
import { JsonLd } from '@/components/JsonLd';
import { credits, licence, unsplashThen } from '@/content/image-credits';
import { childPages, getPage } from '@/content/pages';
import { pageGraph, pageMetadata } from '@/lib/seo';

const page = getPage('/legal/image-credits');
export const metadata = pageMetadata(page);
const when = (t: string) => `${new Date(t).toLocaleString('en-GB', { dateStyle: 'long', timeStyle: 'short', timeZone: 'UTC' })} UTC`;
const Out = ({ href, children }: { href: string; children: string }) => <a href={href} rel="noopener">{children}</a>;

/** Our own record of every photo that came from somebody else */
export default function ImageCreditsPage() {
  return (
    <>
      <main className="legal">
        <JsonLd data={pageGraph(page)} />
        <nav className="legal__side" aria-label="On this page"><b>On this page</b><ul>{credits.map((c) => <li key={c.code}><a href={`#${c.code}`}>{c.name}</a></li>)}<li><a href="#film">The launch film</a></li></ul>
          <ul style={{ marginTop: 32 }}>{childPages('/legal').filter((p) => p !== page).map((p) => <li key={p.path}><Link href={p.path}>{p.name}</Link></li>)}</ul></nav>
        <article className="legal__body">
          <h1>{page.h1}</h1>
          <p style={{ marginTop: 22 }}>The street photos on our home page and the photos in our first articles were given to the public by the people who took them, under <Out href={licence.href}>{licence.name}</Out>. It lets anyone use, change and share a photo, for business as well, and it cannot be withdrawn later. We are grateful all the same, so here is who to thank. We cropped each photo and softened its colours. The photos that first appeared on Unsplash were all published there while <Out href={unsplashThen}>that site still used the same licence</Out>.</p>
          {credits.map((c) => (
            <section key={c.code} className="credit">
              <span className={c.tint ? `toned is-${c.tint}` : undefined}><Image src={c.tint ? `/photos/${c.code}-1.webp` : `/photos/region-${c.code}-2.webp`} alt="" width={960} height={1278} sizes="150px" quality={60} /></span>
              <div>
                <h2 id={c.code}>{c.name}</h2>
                <dl>
                  <div><dt>Place</dt><dd>{c.place}</dd></div>
                  <div><dt>Photo by</dt><dd>{c.by}</dd></div>
                  <div><dt>Source</dt><dd><Out href={c.source}>Wikimedia Commons</Out>{c.firstSource && <>, first published on <Out href={c.firstSource}>Unsplash</Out></>}</dd></div>
                  <div><dt>Licence</dt><dd><Out href={licence.href}>{licence.name}</Out></dd></div>
                  <div><dt>On Commons since</dt><dd>{when(c.published)}</dd></div>
                  <div><dt>Checked by us</dt><dd>{when(c.taken)}</dd></div>
                  {(c.archivedPage || c.archivedFirst) && <div><dt>Archived copies</dt><dd>{[['Licence page', c.archivedPage], ['Photo', c.archivedFile], ['First publication, 2017', c.archivedFirst]].filter(([, href]) => href).map(([name, href], i) => <span key={name}>{i > 0 && ', '}<Out href={href!}>{name!}</Out></span>)}</dd></div>}
                  <div><dt>File fingerprint</dt><dd className="credit__print">SHA-256 {c.sha256}</dd></div>
                </dl>
              </div>
            </section>
          ))}
          <h2 id="film">The launch film</h2>
          <p>We made the film ourselves, and its screens show sample data. The piano in the music is <Out href="https://github.com/sfzinstruments/SalamanderGrandPiano">Salamander Grand Piano V3</Out> by Alexander Holm, used under <Out href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</Out>. The other instruments and the sound effects were given to the public under <Out href={licence.href}>{licence.name}</Out>.</p>
        </article>
      </main>
      <Closing title={'Questions first?\nAsk us'} text="We would rather explain it than hide it." />
    </>
  );
}
