import Link from 'next/link';
import { bookDemo, companyLinks, help, productLinks, regions, social, solutionLinks, whatsapp } from '@/content/nav';
import { Button } from './Button';

const columns = [
  { name: 'Product', links: productLinks.slice(1, 7) },
  { name: 'Solutions', links: solutionLinks },
  { name: 'Company', links: companyLinks },
];

/** Letters move one by one, so the browser cannot kern them. These are the font's own pairs, in em. */
const mark = [['M', -0.0503], ['o', -0.0167], ['z', 0], ['\u00a0', 0], ['R', -0.0373], ['e', -0.0334], ['w', -0.0334], ['a', 0], ['r', -0.0368], ['d', 0], ['s', 0]] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div>
          <p className="site-footer__line">Every regular was<br />once a first visit</p>
          <p className="site-footer__sub">Loyalty for local shops, built around gold.</p>
          <div className="site-footer__pills">
            <Button href={bookDemo.href} small>{bookDemo.name}</Button>
            {whatsapp ? <Button href={whatsapp} kind="clear" small>WhatsApp</Button> : <Button href="/contact" kind="clear" small>Contact us</Button>}
          </div>
        </div>
        {columns.map((c) => (
          <nav key={c.name} aria-label={c.name}>
            <p>{c.name}</p>
            <ul>{c.links.map((l) => <li key={l.href}><Link href={l.href}>{l.name}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <ul className="site-footer__regions" aria-label="Prices by region">
        {regions.map((r) => <li key={r.code}><Link href={`/pricing?region=${r.code}`} prefetch={false} className="glass">{r.name}<span>{r.currency}</span></Link></li>)}
      </ul>
      <div className="site-footer__mark" aria-hidden data-wordmark>{mark.map(([c, k], i) => <span key={i} style={{ marginRight: `${(k - 0.06).toFixed(4)}em` }}>{c}</span>)}</div>
      <div className="site-footer__strip glass">
        <span>© {new Date().getFullYear()} Moz Rewards</span>
        <ul><li><Link href="/legal/privacy">Privacy</Link></li><li><Link href="/legal/terms">Terms</Link></li><li><Link href="/legal/cookies">Cookies</Link></li><li><a href={help.href}>{help.name}</a></li></ul>
        {social.length > 0 ? <ul>{social.map((s) => <li key={s.href}><a href={s.href} rel="me noopener">{s.name}</a></li>)}</ul> : <Link href="/get-the-app">Get the app</Link>}
      </div>
    </footer>
  );
}
