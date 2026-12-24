/** Motion constants. Every number was measured from the reference video at 60 fps
 *  (docs/01-REFERENCE-VIDEO.md). Do not invent new durations or eases: import from here. */
export const EASE = 'ease';                    // registered below as cubic-bezier(.25,.1,.25,1), the house ease
export const DUR = {
  word: 0.5,        // one word fading up
  color: 0.5,       // stage background change
  fade: 0.45,       // screen cross-fade (tablet, phone)
  tab: 0.6,         // tab pill slide
  accordion: 0.65,  // FAQ open
  split: 0.95,      // split cards widening on hover
  slide: 0.95,      // blog carousel move
  slider: 1.1,      // region slider move + progress bar
  screen: 0.9,      // phone inner screen scrolling to the next step
  step: 5,          // seconds each step's bar takes to fill
} as const;
export const STAGGER = { word: 0.1, line: 0.12, card: 0.14, row: 0.09 } as const;
export const SCROLL = { lerp: 0.07 } as const; // decay of 0.935 per frame at 60 fps
export const JOURNEY = { phoneStart: 0.562, phoneEnd: 0.325 } as const; // phone top as a share of viewport height

export type Tier = 'full' | 'lite' | 'still';
/** full = everything · lite = mid-range phones: same choreography, cheaper paint · still = no movement */
export function getTier(): Tier {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return 'still';
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (n.connection?.saveData) return 'lite';
  const touch = matchMedia('(pointer: coarse)').matches;
  return touch || (n.deviceMemory ?? 8) <= 4 || (n.hardwareConcurrency ?? 8) <= 4 ? 'lite' : 'full';
}
