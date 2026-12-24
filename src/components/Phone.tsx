import type { CSSProperties, ReactNode } from 'react';
import { vars } from '@/lib/u';

type Props = {
  /** What the screen shows, in one sentence */
  label: string;
  /** Design pixels. The defaults are the small phone of the journey */
  width?: number; height?: number; radius?: number; pad?: number;
  className?: string; style?: CSSProperties; children: ReactNode;
};

/** Ink frame with a champagne outer line. The screen is real HTML, read out as one picture. */
export function Phone({ label, width = 252, height = 536, radius = 42, pad = 7, className = '', style, children }: Props) {
  return (
    <div className={`phone ${className}`} role="img" aria-label={label} style={{ ...vars({ '--pw': width, '--ph': height, '--pr': radius, '--pp': pad }), ...style }}>
      <div className="phone__screen" aria-hidden inert>
        {children}
        <i className="phone__island" />
      </div>
    </div>
  );
}

/** Same frame lying on its side, without the island */
export function Tablet({ label, width = 620, height = 520, className = '', style, children }: Omit<Props, 'radius' | 'pad'>) {
  return (
    <div className={`phone tablet ${className}`} role="img" aria-label={label} style={{ ...vars({ '--pw': width, '--ph': height, '--pr': 38, '--pp': 12 }), ...style }}>
      <div className="phone__screen" aria-hidden inert>{children}</div>
    </div>
  );
}
