'use client';
import { useRef, useState } from 'react';
import { Lines } from '@/components/Lines';

/** The frame of the game. The game itself (motion/stack-game.ts) is fetched only when somebody presses Play. */
export function StackGame() {
  const canvas = useRef<HTMLCanvasElement>(null), game = useRef<{ play: () => void; drop: () => void } | null>(null);
  const [state, set] = useState({ on: false, height: 0, left: 10, best: 0, over: false });
  const start = async () => {
    const { stackGame } = await import('@/motion/stack-game');
    game.current ??= stackGame(canvas.current!, (s) => set((old) => ({ ...old, ...s, best: Math.max(old.best, s.height) })));
    game.current.play(); canvas.current!.focus({ preventScroll: true });
  };
  return (
    <section className="game" id="play">
      <div className="game__words">
        <h2 data-reveal="words"><Lines text={'Stack as high\nas you can'} /></h2>
        <p className="soft">Tap the stage, or press Space, to drop each bar. What hangs over the edge is cut off.</p>
        <dl><div><dt>Height</dt><dd aria-live="polite">{state.height}</dd></div><div><dt>Seconds left</dt><dd>{state.left}</dd></div><div><dt>Your best</dt><dd>{state.best}</dd></div></dl>
      </div>
      <div className="game__stage">
        <canvas ref={canvas} tabIndex={0} role="application" aria-label="Stack the Gold. Press Space to drop a bar." onPointerDown={(e) => { if (state.on) { e.preventDefault(); game.current?.drop(); } }} onKeyDown={(e) => { if (state.on && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); game.current?.drop(); } }} />
        {!state.on && <div className="game__cover">{state.over && <p>{state.height} {state.height === 1 ? 'bar' : 'bars'}</p>}<button type="button" className="btn btn-gold" onClick={start}>{state.over ? 'Play again' : 'Play'}</button></div>}
      </div>
    </section>
  );
}
