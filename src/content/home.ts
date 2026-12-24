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
    { label: 'Approve', title: 'Approve\nin one tap', text: 'The request appears on your screen with the amount. Your staff say yes, and the gold is theirs.', color: '#fbe3a6', screen: 'counter' },
    { label: 'Return', title: 'They\ncome back', text: 'Gold builds up in their vault. They can see how close the next reward is, and so they return.', color: '#e0f4ea', screen: 'vault' },
  ],
} as const;

export const closing = { title: 'Give your regulars\na reason to return', text: 'See it working at a counter like yours.' };
