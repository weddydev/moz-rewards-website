import type { CSSProperties } from 'react';

/** The signature corner. Draws itself when it comes on screen (motion/draw.ts). */
export function Bracket({ className = '', style, color = 'var(--color-gold)', turn = 0 }: { className?: string; style?: CSSProperties; color?: string; turn?: 0 | 90 | 180 | 270 }) {
  return (
    <svg className={`bracket ${className}`} style={{ ...style, rotate: `${turn}deg` }} viewBox="0 0 116 116" fill="none" aria-hidden>
      <path data-draw pathLength={1} d="M6 110V44Q6 6 44 6H110" stroke={color} strokeWidth={12} strokeLinecap="round" />
    </svg>
  );
}
