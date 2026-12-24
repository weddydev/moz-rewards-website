import type { CSSProperties } from 'react';
import type { ShapeName } from '@/content/shapes';
import { Shape } from './Shape';

export type Level = 0 | 25 | 50 | 75 | 100;
const file: Record<Level, ShapeName> = { 0: 'ingot-glass', 25: 'ingot-25', 50: 'ingot-50', 75: 'ingot-75', 100: 'ingot-full' };

/** The glass ingot. Give it several levels and motion can melt from one to the next: they share one camera. */
export function Ingot({ levels, sizes = '220px', className = '', style, eager }: { levels: Level[]; sizes?: string; className?: string; style?: CSSProperties; eager?: boolean }) {
  return (
    <div className={`ingot ${className}`} style={style} aria-hidden>
      {levels.map((l) => <Shape key={l} name={file[l]} sizes={sizes} eager={eager} />)}
    </div>
  );
}
