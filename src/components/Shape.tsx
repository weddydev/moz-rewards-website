import Image from 'next/image';
import type { CSSProperties } from 'react';
import { shapes, type ShapeName } from '@/content/shapes';

type Props = { name: ShapeName; sizes: string; className?: string; style?: CSSProperties; /** For shapes in the first window */ eager?: boolean; 'data-speed'?: number; 'data-drop'?: string; 'data-film-shape'?: string };

/** One picture from the shape library. Always decoration, so its alt text is empty. */
export function Shape({ name, sizes, eager, ...rest }: Props) {
  const [width, height] = shapes[name];
  return <Image src={`/blobs/${name}.webp`} alt="" width={width} height={height} sizes={sizes} quality={eager ? 85 : 60} loading={eager ? 'eager' : 'lazy'} draggable={false} {...rest} />;
}
