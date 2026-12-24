import type { CSSProperties } from 'react';

/** Three petal layers. Phones get the 800 px files whatever their screen density: the bloom is their largest paint. */
export function Bloom({ className = '', style, eager = false }: { className?: string; style?: CSSProperties; eager?: boolean }) {
  return (
    <div className={`bloom ${className}`} style={style} aria-hidden>
      {[0, 1, 2].map((i) => (
        <picture key={i}>
          <source media="(max-width: 640px)" type="image/avif" srcSet={`/blobs/bloom-layer-${i}-800.avif`} />
          <source media="(max-width: 640px)" srcSet={`/blobs/bloom-layer-${i}-800.webp`} />
          <source type="image/avif" srcSet={`/blobs/bloom-layer-${i}.avif`} />
          <img data-bloom src={`/blobs/bloom-layer-${i}.webp`} alt="" width={1600} height={1600} draggable={false}
            loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager && i === 2 ? 'high' : 'auto'} />
        </picture>
      ))}
    </div>
  );
}
