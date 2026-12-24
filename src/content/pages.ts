/** Every address on the site, with its search title, description and first words.
 *  Titles are the drafts from docs/06-SEO.md. Blog posts are added by the CMS in phase 5. */
export type Page = {
  path: string;
  /** Short name for menus and breadcrumbs */
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Date the words last changed, used in the sitemap */
  updated: string;
  noindex?: boolean;
};

const updated = '2026-12-24';

export const pages = [
  { path: '/', name: 'Home', updated, title: 'Loyalty Rewards Platform for Local Shops | Moz Rewards',
    description: 'Moz Rewards is a loyalty platform for local shops. Customers tap or scan at the counter, collect gold and unlock rewards. Book a demo to see it.',
    h1: 'Every visit turns into gold', intro: 'A loyalty platform for shops, cafés, restaurants, salons and hotels. Customers tap or scan, collect gold and unlock rewards.' },
  { path: '/pricing', name: 'Pricing', updated, title: 'Loyalty Programme Pricing by Region | Moz Rewards',
    description: 'See what a Moz Rewards loyalty programme costs in your region. Shops pay for the product, customers use it free. Compare monthly and lifetime plans.',
    h1: 'One plan. Pay your way.', intro: 'Shops pay for the product. Customers use it free. Choose monthly or lifetime, priced for your region.' },
  { path: '/how-it-works', name: 'How it works', updated, title: 'How a Digital Loyalty Programme Works | Moz Rewards',
    description: 'How a digital loyalty programme works, step by step: a customer taps or scans, your staff approve the points, and gold builds up to a reward.',
    h1: 'A loop that brings people back', intro: 'A customer taps, your staff approve, and gold builds up towards the next reward.' },
  { path: '/book-a-demo', name: 'Book a demo', updated, title: 'Book a Demo | Moz Rewards',
    description: 'Book a demo of Moz Rewards and see how tap or scan loyalty would work at your own counter. Tell us about your shop and we will be in touch.',
    h1: 'See it at your counter', intro: 'Tell us about your shop and we will show you how Moz Rewards works.' },
  { path: '/contact', name: 'Contact', updated, title: 'Contact Moz Rewards: Sales and Support',
    description: 'Contact Moz Rewards about sales, support for your shop, or help with your own gold and rewards. Choose the right team and send us a short message.',
    h1: 'Talk to us', intro: 'Sales, shop support and customer help, each with its own way in.' },

  { path: '/features', name: 'Features', updated, title: 'Loyalty Programme Features | Moz Rewards',
    description: 'Explore the loyalty programme features in Moz Rewards: Gold Vault, NFC and QR joining, offers, feedback, the shop dashboard and Stack the Gold.',
    h1: 'Loyalty features your counter can use', intro: 'Six parts that work together, from the first tap to the reward.' },
  { path: '/features/gold-vault', name: 'Gold Vault', updated, title: 'A Better Digital Stamp Card: Gold Vault | Moz Rewards',
    description: 'Gold Vault is a digital alternative to the paper stamp card. Customers watch an ingot fill with gold after each purchase, with rewards on the way.',
    h1: 'The stamp card, made of gold', intro: 'Each approved purchase adds gold. Customers watch the ingot fill, with a reward at each milestone.' },
  { path: '/features/qr-nfc', name: 'NFC and QR', updated, title: 'NFC and QR Code Loyalty Programme | Moz Rewards',
    description: 'Let customers join your loyalty programme with an NFC tap or a QR code scan at the counter. They need no app to join, just their phone.',
    h1: 'One tap. They’re in.', intro: 'Customers tap the tag or scan the code with their own phone. No app is needed to join.' },
  { path: '/features/offers', name: 'Offers', updated, title: 'Shop Offers and Happy Hour Promotions | Moz Rewards',
    description: 'Create shop offers, happy hours, Daily Drops and private offers in minutes, and give customers a good reason to visit when the shop is quiet.',
    h1: 'Turn a quiet Tuesday into a busy one', intro: 'Shop offers, Daily Drops, happy hours and private offers, ready in minutes.' },
  { path: '/features/reviews', name: 'Reviews', updated, title: 'Customer Feedback and Google Reviews | Moz Rewards',
    description: 'After a visit, customers can post a Google review or send feedback privately to the shop. Everyone sees the same two choices, whatever they rate.',
    h1: 'Honest feedback, without the awkward ask', intro: 'Customers rate their visit, then choose where to share it. The same two choices, every time.' },
  { path: '/features/shop-dashboard', name: 'Shop dashboard', updated, title: 'Loyalty Dashboard for Shop Owners | Moz Rewards',
    description: 'Approve points, set staff limits, manage staff and see which customers come back, all from one loyalty dashboard made for busy shop owners.',
    h1: 'Your counter, under control', intro: 'Requests, limits, customers and staff in one place.' },
  { path: '/features/stack-the-gold', name: 'Stack the Gold', updated, title: 'Stack the Gold: Loyalty Game for Shops | Moz Rewards',
    description: 'Stack the Gold is a quick, free loyalty game inside Moz Rewards. Customers stack gold bars until one misses, and see how high their tower can go.',
    h1: 'One tower. How high?', intro: 'A quick stacking game for your customers. Free to play, just for fun.' },

  { path: '/for/cafes', name: 'Cafés', updated, title: 'Loyalty App for Cafés and Coffee Shops | Moz Rewards',
    description: 'A loyalty app for cafés and coffee shops. Regulars tap while the coffee is made, collect gold on every cup and come back for the one on you.',
    h1: 'The tenth coffee tastes better', intro: 'Loyalty for cafés and coffee shops that keeps pace with the morning queue.' },
  { path: '/for/restaurants', name: 'Restaurants', updated, title: 'Restaurant Loyalty Programme | Moz Rewards',
    description: 'A restaurant loyalty programme that starts at the table. Diners scan the table tent, collect gold with the bill and have a reason to book midweek.',
    h1: 'Bring diners back midweek', intro: 'Loyalty for restaurants, from the table tent to the bill.' },
  { path: '/for/retail', name: 'Retail', updated, title: 'Loyalty Programme for Retail Shops | Moz Rewards',
    description: 'A loyalty programme for small retail shops. Reward repeat buyers with gold and share Daily Drops, instead of running one more discount day.',
    h1: 'A better reason to return than a sale', intro: 'Loyalty for independent retail shops that would rather reward than discount.' },
  { path: '/for/beauty', name: 'Beauty', updated, title: 'Loyalty Programme for Salons and Beauty | Moz Rewards',
    description: 'A loyalty programme for salons and beauty businesses. Clients collect gold with each appointment and work towards a treatment as their reward.',
    h1: 'Every appointment counts towards the next', intro: 'Loyalty for salons, barbers and beauty studios built on rebooking.' },
  { path: '/for/hotels', name: 'Hotels', updated, title: 'Loyalty Programme for Independent Hotels | Moz Rewards',
    description: 'A loyalty programme for independent hotels. Guests can collect gold at the front desk, the bar and the spa, and have a reason to stay with you again.',
    h1: 'One key to every counter', intro: 'Loyalty for independent hotels, across the desk, the bar and the spa.' },

  { path: '/about', name: 'About', updated, title: 'About Moz Rewards',
    description: 'Moz Rewards builds loyalty tools for local shops, cafés, restaurants, salons and hotels. Read why we chose gold and which regions we work in.',
    h1: 'Why gold', intro: 'We build loyalty tools for the places people come back to.' },
  { path: '/security', name: 'Security', updated, title: 'Security and Data Protection | Moz Rewards',
    description: 'How Moz Rewards helps protect loyalty data: sign-in, staff approval, limits and backups, with a plain explanation of who controls which data.',
    h1: 'Kept safe, layer by layer', intro: 'Sign-in, approvals, limits and backups, explained in plain English.' },
  { path: '/get-the-app', name: 'Get the app', updated, title: 'Get Moz Rewards on Android and iPhone',
    description: 'Open Moz Rewards on Android, or add the web app to your iPhone home screen in three steps. It is free for customers, with every shop in one vault.',
    h1: 'Your gold, in your pocket', intro: 'On iPhone, Moz Rewards is a web app you add to your home screen.' },
  { path: '/blog', name: 'Blog', updated, title: 'Customer Loyalty Blog for Shop Owners | Moz Rewards',
    description: 'Practical advice on customer loyalty for shop owners: running a loyalty programme, bringing regulars back, and staying fair and legal in the UK.',
    h1: 'Ideas for busier shops', intro: 'Practical advice on customer loyalty, written for shop owners.' },

  { path: '/legal/privacy', name: 'Privacy', updated, noindex: true, title: 'Privacy Policy | Moz Rewards',
    description: 'The Moz Rewards privacy policy for this website. This page is a draft and is awaiting legal review before the site is launched to the public.',
    h1: 'Privacy policy', intro: 'Draft, awaiting legal review.' },
  { path: '/legal/terms', name: 'Terms', updated, noindex: true, title: 'Terms of Use | Moz Rewards',
    description: 'The Moz Rewards terms of use for this website. This page is a draft and is awaiting legal review before the site is launched to the public.',
    h1: 'Terms of use', intro: 'Draft, awaiting legal review.' },
  { path: '/legal/cookies', name: 'Cookies', updated, noindex: true, title: 'Cookie Policy | Moz Rewards',
    description: 'The Moz Rewards cookie policy for this website. This page is a draft and is awaiting legal review before the site is launched to the public.',
    h1: 'Cookie policy', intro: 'Draft, awaiting legal review.' },
  { path: '/legal/image-credits', name: 'Image credits', updated, noindex: true, title: 'Image Credits and Licences | Moz Rewards',
    description: 'Who took the photos on the Moz Rewards website, where each one came from, the free licence it carries and the date on which we checked it.',
    h1: 'Image credits', intro: 'Who took each photo, and the licence it carries.' },
] as const satisfies readonly Page[];

export type PagePath = (typeof pages)[number]['path'];

export function getPage(path: PagePath): Page {
  return pages.find((p) => p.path === path)!;
}

/** Pages one level below a section, for example "/features" gives the six features */
export function childPages(section: '/features' | '/for' | '/legal'): Page[] {
  return pages.filter((p) => p.path.startsWith(`${section}/`));
}

/** Looks a page up from its last address part. Unknown addresses give undefined, so the route can answer 404. */
export function findChild(section: '/features' | '/for' | '/legal', slug: string): Page | undefined {
  return childPages(section).find((p) => p.path === `${section}/${slug}`);
}
export const childSlugs = (section: '/features' | '/for' | '/legal') => childPages(section).map((p) => p.path.slice(section.length + 1));
