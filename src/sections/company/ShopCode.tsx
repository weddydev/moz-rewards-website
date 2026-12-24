'use client';
import { useRef, useState } from 'react';
import { Lines } from '@/components/Lines';

/** PLAY. Six boxes that move on by themselves and accept a pasted code. */
export function ShopCode() {
  const form = useRef<HTMLFormElement>(null), [error, setError] = useState('');
  const boxes = () => [...form.current!.querySelectorAll<HTMLInputElement>('input')];
  const fill = (from: number, text: string) => {
    const list = boxes(), letters = [...text.toUpperCase().replace(/[^A-Z0-9]/g, '')].slice(0, 6 - from);
    letters.forEach((c, i) => { list[from + i].value = c; }); setError('');
    if (letters.length) list[Math.min(5, from + letters.length)].focus();
  };
  return (
    <section className="code" id="code"><div className="code__panel">
      <h2 data-reveal="words"><Lines text={'Have a shop’s code?'} /></h2><p className="soft">It is printed on the poster and the table tent. Six letters and numbers.</p>
      <form ref={form} action="/api/shop-code" onSubmit={(e) => { const i = boxes().findIndex((b) => !b.value); if (i >= 0) { e.preventDefault(); setError('Enter all six letters and numbers.'); boxes()[i].focus(); } }}>
        <fieldset className="code__boxes"><legend className="sr-only">Shop code</legend>
          {Array.from({ length: 6 }, (_, i) => <input key={i} name="c" aria-label={`Character ${i + 1} of 6`} maxLength={i ? 1 : 6} autoComplete="off" autoCapitalize="characters" spellCheck={false} onFocus={(e) => e.target.select()}
            onChange={(e) => { const v = e.target.value; e.target.value = ''; fill(i, v); }} onPaste={(e) => { e.preventDefault(); fill(i, e.clipboardData.getData('text')); }}
            onKeyDown={(e) => { if (e.key === 'Backspace' && !e.currentTarget.value && i) boxes()[i - 1].focus(); if (e.key === 'ArrowLeft' && i) { e.preventDefault(); boxes()[i - 1].focus(); } if (e.key === 'ArrowRight' && i < 5) { e.preventDefault(); boxes()[i + 1].focus(); } }} />)}
        </fieldset>
        <p className="code__error" role="alert">{error}</p>
        <button type="submit" className="btn btn-ink">Open the shop</button>
      </form>
    </div></section>
  );
}
