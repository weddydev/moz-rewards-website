import { APP_URL } from '@/lib/site';
import { childPages, getPage } from './pages';

const link = (p: { path: string; name: string }) => ({ href: p.path, name: p.name });

export const bookDemo = { href: '/book-a-demo', name: 'Book a demo' };
export const getStarted = { href: `${APP_URL}/join`, name: 'Get started' };
export const logIn = { href: `${APP_URL}/sign-in`, name: 'Log in' };
export const help = { href: `${APP_URL}/help`, name: 'Help' };

export const productLinks = [getPage('/features'), ...childPages('/features'), getPage('/how-it-works')].map(link);
export const solutionLinks = childPages('/for').map(link);
export const companyLinks = [getPage('/pricing'), getPage('/how-it-works'), getPage('/blog'), getPage('/about'), getPage('/security'), getPage('/contact')].map(link);

/** Filled in when the owner supplies them. Empty means nothing is shown: we never link to accounts that do not exist. */
export const social: { name: string; href: string }[] = [];
export const whatsapp: string | null = null;
/** Both show as "coming soon" on the contact page until they are filled in here (WhatsApp numbers can also be added per region in the CMS) */
export const email: string | null = null;

export const regions = [
  { code: 'gb', name: 'United Kingdom', currency: '£ GBP', symbol: '£' },
  { code: 'pk', name: 'Pakistan', currency: '₨ PKR', symbol: '₨' },
  { code: 'sa', name: 'Saudi Arabia', currency: 'SAR', symbol: 'SAR' },
  { code: 'tr', name: 'Türkiye', currency: '₺ TRY', symbol: '₺' },
  { code: 'in', name: 'India', currency: '₹ INR', symbol: '₹' },
] as const;

/** The Play Store address goes here when the owner supplies it. Until then the button opens the web app, which works on Android too. */
export const androidApp: string = getStarted.href;

/** Which menu item is lit for an address. Home lights Product, as in the approved picture. */
export function activeItem(path: string) {
  if (path.startsWith('/for/')) return 'Solutions';
  if (path === '/pricing') return 'Pricing';
  if (path.startsWith('/blog')) return 'Blog';
  return path === '/' || path.startsWith('/features') || path === '/how-it-works' ? 'Product' : null;
}
