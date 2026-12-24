import Image from 'next/image';
import { LinkJSXConverter, RichText, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react';
import { Button } from '@/components/Button';
import { Shape } from '@/components/Shape';
import { bookDemo } from '@/content/nav';
import type { Article } from '@/lib/posts';
import { tone } from '@/lib/tone';
import type { Media } from '@/payload-types';

type Tree = Article['body'];
const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref: ({ linkNode }) => { const v = linkNode.fields.doc?.value; return typeof v === 'object' ? `/blog/${(v as { slug?: string }).slug}` : '/blog'; } }),
  upload: ({ node }) => { const m = node.value as Media | number; return typeof m === 'object' && m.url ? <span className="toned is-soft"><Image src={m.url.replace(/^https?:\/\/[^/]+/, '')} alt={m.alt} width={m.width ?? 1200} height={m.height ?? 800} sizes="(max-width: 899px) 92vw, 680px" quality={75} style={tone(m)} /></span> : null; },
});

/** The article in two halves, with one invitation between them. It is cut before the heading nearest the middle. */
export function Body({ body }: { body: Tree }) {
  const all = body.root.children, middle = all.length / 2;
  const cut = all.map((n, i) => ({ n, i })).filter(({ n, i }) => n.type === 'heading' && i > 1).sort((a, b) => Math.abs(a.i - middle) - Math.abs(b.i - middle))[0]?.i ?? all.length;
  const part = (from: number, to?: number): Tree => ({ ...body, root: { ...body.root, children: all.slice(from, to) } });
  return (
    <>
      <RichText data={part(0, cut) as never} converters={converters} className="prose-body" />
      <aside className="post-demo"><Shape name="disc-spiral" sizes="(max-width: 899px) 63vw, 520px" /><div className="glass"><h2>See it at your own counter</h2><p>A short demo, with your shop in mind.</p><Button href={bookDemo.href}>{bookDemo.name}</Button></div></aside>
      {cut < all.length && <RichText data={part(cut) as never} converters={converters} className="prose-body" />}
    </>
  );
}
