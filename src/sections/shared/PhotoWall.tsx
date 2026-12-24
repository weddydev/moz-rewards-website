import { Lines } from '@/components/Lines';
import { Shape } from '@/components/Shape';
import type { ShapeName } from '@/content/shapes';

/** PHOTO WALL. Pictures at three depths that drift apart. Shapes on coloured ground until the owner's photos arrive. */
export function PhotoWall({ title, text, pictures }: { title: string; text?: string; pictures: { shape: ShapeName; name: string; tint: string }[] }) {
  return (
    <section className="wall">
      <div className="wall__words"><h2 data-reveal="words"><Lines text={title} /></h2>{text && <p className="soft" data-reveal="lines">{text}</p>}</div>
      <ul className="wall__list">
        {pictures.map((p, i) => <li key={p.name} className={`wall__pic is-${i + 1}`} data-speed={[0.85, 1.12, 1, 0.85, 1.12, 1][i % 6]}><div className={`is-${p.tint}`}><Shape name={p.shape} sizes="(max-width: 899px) 50vw, 26vw" /><span className="glass">{p.name}</span></div></li>)}
      </ul>
    </section>
  );
}
