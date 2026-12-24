import { Urbanist } from 'next/font/google';

/** Variable, one file. Only "latin" is preloaded; Turkish letters come from latin-ext when a page uses them. */
export const urbanist = Urbanist({ subsets: ['latin'], display: 'swap', variable: '--font-urbanist' });
