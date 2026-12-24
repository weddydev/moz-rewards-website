'use client';
import { useEffect, useRef } from 'react';

type Api = { render: (el: HTMLElement, o: { sitekey: string; appearance: 'interaction-only'; theme: 'light' }) => string; reset: (id: string) => void };
const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY, src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

/** Cloudflare's check for robots. It loads when somebody begins to fill in the form, never before, and only when the owner's key is set. */
export function Turnstile({ attempt }: { attempt: unknown }) {
  const box = useRef<HTMLDivElement>(null), id = useRef<string>(undefined);
  const api = () => (window as unknown as { turnstile?: Api }).turnstile;
  useEffect(() => {
    const form = box.current?.closest('form');
    if (!key || !form) return;
    const draw = () => { if (box.current && !id.current) id.current = api()?.render(box.current, { sitekey: key, appearance: 'interaction-only', theme: 'light' }); };
    const load = () => {
      if (api()) return draw();
      const s = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`) ?? document.head.appendChild(Object.assign(document.createElement('script'), { src, async: true }));
      s.addEventListener('load', draw, { once: true });
    };
    form.addEventListener('focusin', load, { once: true });
    return () => form.removeEventListener('focusin', load);
  }, []);
  // A token works once, so ask for a new one after each answer from the server
  useEffect(() => { if (id.current) api()?.reset(id.current); }, [attempt]);
  return key ? <div ref={box} /> : null;
}
