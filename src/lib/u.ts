import type { CSSProperties } from 'react';

/** Lengths in design pixels. The approved pictures are drawn at 1440 × 900 (390 × 844 on phones); --u is one of those
 *  pixels at the current window size, so a whole scene keeps its proportions on every screen. */
export const u = (n: number) => `calc(${n} * var(--u))`;

/** CSS custom properties are not in React's style type */
export const vars = (v: Record<`--${string}`, string | number>) => v as CSSProperties;
