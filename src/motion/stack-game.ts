type State = { on: boolean; height: number; over: boolean };
type Bar = { x: number; w: number; cream: boolean };

/** Plain canvas. Each bar slides across; dropping it trims what hangs over, and a bar that misses ends the game. No library, no sound, no tracking. */
export function stackGame(canvas: HTMLCanvasElement, tell: (s: State) => void) {
  const c = canvas.getContext('2d')!, H = 46, IDLE = 20_000 /* a game somebody walked away from stops by itself */;
  let missed = false, W = 0, V = 0, bars: Bar[] = [], now: Bar, way = 1, camera = 0, end = Infinity, frame = 0, last = 0, falling: (Bar & { y: number; v: number })[] = [];

  const size = () => { const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio); W = r.width; V = r.height; canvas.width = W * d; canvas.height = V * d; c.setTransform(d, 0, 0, d, 0, 0); };
  const next = () => { const top = bars[bars.length - 1]; way = bars.length % 2 ? 1 : -1; now = { x: way > 0 ? -top.w : W, w: top.w, cream: bars.length % 3 === 2 }; };

  function draw(b: Bar, y: number) {
    const g = c.createLinearGradient(b.x, y, b.x + b.w, y + H), t = Math.min(14, b.w / 4);
    (b.cream ? ['#fffdf6', '#efe3cc', '#d8c7a4'] : ['#ffe7a3', '#e9b13b', '#b97f14']).forEach((col, i) => g.addColorStop(i / 2, col));
    c.fillStyle = g; c.beginPath(); c.moveTo(b.x + t, y); c.lineTo(b.x + b.w - t, y); c.lineTo(b.x + b.w, y + H - 3); c.lineTo(b.x, y + H - 3); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(b.x + t, y, Math.max(0, b.w - 2 * t), 3);
  }
  function loop(t: number) {
    const dt = Math.min(0.04, (t - last) / 1000); last = t;
    now.x += way * dt * (W * 0.62 + bars.length * 16);
    if (now.x > W - now.w * 0.4) way = -1; if (now.x < -now.w * 0.6) way = 1;
    const target = Math.max(0, bars.length * H - V * 0.5); camera += (target - camera) * Math.min(1, dt * 6);
    c.clearRect(0, 0, W, V);
    const y = (i: number) => V - 30 - (i + 1) * H + camera;
    bars.forEach((b, i) => draw(b, y(i))); if (!missed) draw(now, y(bars.length) - 14);
    falling = falling.filter((f) => f.y < V + 60); falling.forEach((f) => { f.v += dt * 1600; f.y += f.v * dt; draw(f, f.y); });
    if (t >= end) return stop();
    frame = requestAnimationFrame(loop);
  }
  function stop() { cancelAnimationFrame(frame); tell({ on: false, height: bars.length - 1, over: true }); }

  return {
    play() {
      size(); cancelAnimationFrame(frame); camera = 0; falling = []; const w = Math.min(230, W * 0.55);
      bars = [{ x: (W - w) / 2, w, cream: false }]; next(); last = performance.now(); end = last + IDLE; missed = false;
      tell({ on: true, height: 0, over: false }); frame = requestAnimationFrame(loop);
    },
    drop() {
      if (missed) return;
      const top = bars[bars.length - 1], from = Math.max(top.x, now.x), to = Math.min(top.x + top.w, now.x + now.w), y = V - 30 - (bars.length + 1) * H + camera - 14;
      if (to - from < 12) { falling.push({ ...now, y, v: 0 }); missed = true; end = performance.now() + 700; return; }
      end = performance.now() + IDLE;
      if (now.w - (to - from) > 2) falling.push(now.x < from ? { x: now.x, w: from - now.x, cream: now.cream, y, v: 0 } : { x: to, w: now.x + now.w - to, cream: now.cream, y, v: 0 });
      bars.push({ x: from, w: to - from, cream: now.cream }); next(); tell({ on: true, height: bars.length - 1, over: false });
    },
  };
}
