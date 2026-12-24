import type { CSSProperties } from 'react';

/** What the CMS measures when a picture is uploaded: how light and how colourful it is, each from 0 to 1 */
export type Measured = { light?: number | null; colour?: number | null; focalX?: number | null; focalY?: number | null };
const between = (low: number, n: number, high: number) => Math.round(Math.min(high, Math.max(low, n)) * 100) / 100;

/** Makes any picture belong here. Dark ones are lifted, loud ones are calmed, and the styles for `.toned` then tint it in the
 *  colour of its card. The uploaded file is never changed, so a different recipe later needs no new uploads. */
export function tone({ light, colour, focalX, focalY }: Measured): CSSProperties {
  return {
    '--lift': between(0.94, (0.5 / Math.max(0.05, light ?? 0.42)) ** 0.7, 2.3),
    '--sat': between(0.22, 0.72 * (0.26 / Math.max(0.05, colour ?? 0.26)) ** 0.8, 0.85),
    objectPosition: `${focalX ?? 50}% ${focalY ?? 50}%`,
  } as CSSProperties;
}
