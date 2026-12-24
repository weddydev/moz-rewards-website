import { Shape } from '@/components/Shape';
import type { ShapeName } from '@/content/shapes';

/** BIG NUMBER. One shape shown twice: once behind the letters and once, cut in half, in front of them. */
export function BigNumber({ line, text, shape, size = 1, cut = 50, tint = 'honey' }: { line: string; text: string; shape: ShapeName; /** Smaller for solid shapes, so the letters stay readable */ size?: number; /** How far down the front copy begins, in per cent of the shape */ cut?: number; tint?: 'honey' | 'lilac' | 'mint' | 'canvas' }) {
  const sizes = `(max-width: 899px) ${Math.round(84 * size)}vw, 46vw`;
  return (
    <section className={`big is-${tint}`} data-big style={{ '--size': size, '--cut': cut } as React.CSSProperties}>
      <div className="big__stage">
        <div className="big__line">
          <div className="big__shape" data-big-shape aria-hidden><Shape name={shape} sizes={sizes} /></div>
          <h2>{line}</h2>
          <div className="big__shape is-front" data-big-shape aria-hidden><Shape name={shape} sizes={sizes} /></div>
        </div>
        <p className="soft" data-reveal="lines">{text}</p>
      </div>
    </section>
  );
}
