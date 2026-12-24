import type { ShapeName } from './shapes';

export const hero = {
  title: 'Every visit turns\ninto gold',
  text: 'The loyalty platform for local shops. Customers tap, collect gold and come back.',
};

export const tap = {
  title: 'One tap starts a customer’s gold',
  text: 'A customer taps the tag at your counter, asks for points after paying £8.40, and 80 gold drops into their ingot. When it is full, a free coffee and cake is ready.',
  objects: [
    { shape: 'ind-cafe', at: 'cafe' }, { shape: 'glass-ring', at: 'ring' }, { shape: 'ind-restaurant', at: 'dome' },
    { shape: 'ind-hotel', at: 'key' }, { shape: 'ind-retail', at: 'bag' }, { shape: 'ind-beauty', at: 'bottle' },
  ] satisfies { shape: ShapeName; at: string }[],
  words: [{ text: 'Restaurants', at: 'word-a' }, { text: '2×', at: 'word-b' }],
  card: { title: 'Reward ready', text: 'Free coffee & cake' },
};

export const steps = {
  title: 'How it works at the counter',
  list: [
    { label: 'Tap', title: 'Customer\ntaps', text: 'They hold their phone to the tag, or scan the code. Your shop page opens. No app needed.', color: '#e9e6fb', screen: 'shop' },
    { label: 'Approve', title: 'Approve\nin one tap', text: 'The request appears on your screen. Your staff enter the amount and say yes, and the gold is theirs.', color: '#fbe3a6', screen: 'counter' },
    { label: 'Return', title: 'They\ncome back', text: 'Gold builds up in their vault. They can see how close the next reward is, and so they return.', color: '#e0f4ea', screen: 'vault' },
  ],
} as const;

export const closing = { title: 'Give your regulars\na reason to return', text: 'See it working at a counter like yours.' };

export const film = {
  title: 'See it before you try it', text: 'One visit, one tap, one ingot filling with gold.',
  card: 'The launch film',
  length: '1 min 36, sound on', caption: 'The launch film, sound on',
  end: 'Ready to see it at your counter?',
  /** In public/film. Browsers keep these for a year, so a new film needs new file names. Captions are part of the picture. */
  large: '/film/launch-film-1080.mp4', small: '/film/launch-film-720.mp4', preview: '/film/launch-preview.mp4', still: '/film/launch-film.jpg',
  seconds: 96, uploaded: '2026-12-24',
} as const;
/** Every word spoken in the film, for screen readers and search. Apart from the rest, so that it stays out of the browser's code. */
export const filmWords = 'Nine stamps. One lost card. And a regular you never see again. What if every visit turned to gold? Meet Moz Rewards. Tap the tag, or scan the code. No plastic. No password. No app to download. Buy a coffee. The shop approves it. And your vault fills, right in front of you. Fill the ingot, and your reward unlocks. Show the code. Enjoy the coffee. Every shop you love, in one beautiful wallet. Daily drops. Happy hours. Offers worth walking in for. Time to kill? Stack some gold. Clear a shelf. Find a bargain. Loved it? Didn\u2019t? Say so. Publicly or privately, it\u2019s your choice. Now, step behind the counter. See who\u2019s in today. Who\u2019s close to a reward. And who\u2019s gone quiet. Winning them back? The offer\u2019s already drafted. And behind it all, a team watching for fraud, and keeping things fair. In your pocket. On the counter. Moz Rewards. Bring your regulars back, beautifully.';

export const split = {
  title: 'Good for the shop.\nLovely for the customer.',
  text: 'Your staff stay in charge of every point. Your customers get something worth coming back for.',
  shop: { tag: 'For your shop', title: 'Every point approved', text: 'Requests, offers, staff and feedback in one calm place.', pill: 'See the dashboard', href: '/features/shop-dashboard' },
  customer: { tag: 'For your customers', title: 'Gold they can see growing', text: 'A vault that fills a little more with every visit.', pill: 'Get the app', href: '/get-the-app' },
  tiles: [['Requests', '2 waiting'], ['Happy hour', '2× until 5'], ['Staff', '4 on today'], ['Feedback', '3 new'], ['Regulars', '148'], ['Offers', '3 live'], ['Daily Drop', 'At noon'], ['Limits', 'On']],
} as const;

export const statement = [['First visits', 'are easy.'], ['Second ones', 'are earned,'], ['in three', 'small steps.']] as const;

export const industries = {
  title: 'Made for the places\npeople come back to', text: 'The counter changes from trade to trade. The idea stays the same: a visit should count.',
  cards: [
    { href: '/for/cafes', name: 'Cafés', shape: 'ind-cafe', line: 'Gold on every morning cup', more: 'Tap while the milk steams. The queue keeps moving.' },
    { href: '/for/restaurants', name: 'Restaurants', shape: 'ind-restaurant', line: 'A reason to book midweek', more: 'Scan the table tent and collect with the bill.' },
    { href: '/for/retail', name: 'Retail', shape: 'ind-retail', line: 'Reward regulars, not only sales', more: 'Daily Drops bring people in without a discount day.' },
    { href: '/for/beauty', name: 'Beauty', shape: 'ind-beauty', line: 'Each appointment counts', more: 'Gold builds towards the next treatment.' },
    { href: '/for/hotels', name: 'Hotels', shape: 'ind-hotel', line: 'One vault for every counter', more: 'Front desk, bar and spa, all in one stay.' },
  ],
  last: { href: '/how-it-works', name: 'See how it works' },
} as const;

export const regionCards = {
  title: 'At home on your high street,\nwherever that is', text: 'Prices in your own currency. We start in the United Kingdom, and four more regions are coming soon.',
  /** Greetings must be checked by a native speaker before launch */
  cards: [
    { code: 'gb', soon: false, alt: 'An old brick shopfront in London', hello: 'Hello' }, { code: 'pk', soon: true, alt: 'Quaid-e-Azam House in Karachi, with its fountain', hello: 'السلام علیکم' }, { code: 'sa', soon: true, alt: 'Naseef House in the old town of Jeddah', hello: 'مرحبًا' },
    { code: 'tr', soon: true, alt: 'Old wooden houses in Kuzguncuk, Istanbul', hello: 'Merhaba' }, { code: 'in', soon: true, alt: 'A lake pavilion at Jal Mahal, Jaipur', hello: 'नमस्ते' },
  ],
} as const;

export const counter = {
  title: 'Live at the counter', text: 'A request comes in, a member of staff approves it, and the gold arrives. Offers, rewards and birthday treats appear in the same place.',
  bubbles: ['Happy hour, 2× until 5\u00a0pm', 'Reward ready: free coffee & cake', 'Birthday treat to review'],
} as const;

export const why = {
  title: 'Why shops choose it',
  rows: [
    { title: 'Every point approved by your staff', text: 'A customer asks, your team says yes. Nothing is added without someone at the counter.', tint: 'honey', screen: 'requests' },
    { title: 'Offers and happy hours in minutes', text: 'Pick a template, write a line, choose the hours. It is live before the kettle boils.', tint: 'lilac', screen: 'offers' },
    { title: 'See who comes back', text: 'Regulars, new faces and quiet days, shown simply enough to act on.', tint: 'mint', screen: 'customers' },
    { title: 'Honest reviews, fair by design', text: 'Every customer sees the same two choices, whatever rating they give.', tint: 'pearl', screen: 'feedback' },
    { title: 'No app needed to join', text: 'A tap or a scan opens your page in the phone’s own browser.', tint: 'honey', screen: 'kit' },
  ],
  line: 'One place for the whole counter, on a tablet or a phone.',
} as const;

export const calculator = { title: 'What are more\nvisits worth?', label: 'Extra sales a month if this happened', note: 'This is your own estimate, not a promise of results.' };
