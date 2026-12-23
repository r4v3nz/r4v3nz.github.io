/** O nome r4v3nz montado com pacotes: entram em fila, se afastam do cursor e voltam. */
const GLYPHS: Record<string, string[]> = {
  r: ['.....', '.....', '#.##.', '##..#', '#....', '#....', '#....'],
  '4': ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
  v: ['.....', '.....', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
  '3': ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'],
  n: ['.....', '.....', '#.##.', '##..#', '#...#', '#...#', '#...#'],
  z: ['.....', '.....', '#####', '...#.', '..#..', '.#...', '#####'],
  '.': ['.', '.', '.', '.', '.', '.', '#'],
};
const REACH = 120; // alcance do cursor, em pixels
type Packet = { col: number; row: number; dot: boolean; x: number; y: number; vx: number; vy: number; wait: number };

/** Posição de cada pacote na grade, com cada ponto da letra dividido em 2 x 2. */
function layout(lines: string[]) {
  const cells: { col: number; row: number; dot: boolean }[] = [];
  let cols = 0;
  lines.forEach((line, l) => {
    let at = 0;
    for (const char of line) {
      const glyph = GLYPHS[char];
      glyph.forEach((bits, y) =>
        [...bits].forEach((bit, x) => {
          if (bit !== '#') return;
          for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]])
            cells.push({ col: (at + x) * 2 + dx, row: (l * 9 + y) * 2 + dy, dot: char === '.' });
        }),
      );
      at += glyph[0].length + 1;
    }
    cols = Math.max(cols, (at - 1) * 2);
  });
  return { cells, cols, rows: (lines.length * 9 - 2) * 2 };
}

export function mountMark(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: -9999, y: -9999 };
  let packets: Packet[] = [];
  let w = 0, h = 0, cell = 0, left = 0, top = 0, narrow: boolean | null = null;
  let ink = '#000', visible = true, frame = 0, last = 0;

  const home = (p: Packet) => ({ x: left + (p.col + 0.5) * cell, y: top + (p.row + 0.5) * cell });

  function measure() {
    const box = canvas.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio, 2);
    w = box.width;
    h = box.height;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ink = getComputedStyle(canvas).color;
    const small = w < 700;
    const { cells, cols, rows } = layout(small ? ['r4v', '3nz.'] : ['r4v3nz.']);
    const pad = parseFloat(getComputedStyle(canvas.parentElement!).paddingLeft);
    cell = Math.min((w - pad * 2) / cols, (h * 0.86) / rows);
    left = pad;
    top = (h - rows * cell) / 2;
    if (small !== narrow) {
      narrow = small;
      packets = cells.map((c) => ({ ...c, x: 0, y: 0, vx: 0, vy: 0, wait: (c.col / cols) * 0.7 + Math.random() * 0.25 }));
      for (const p of packets) {
        const to = home(p);
        p.x = calm ? to.x : -40 - Math.random() * 200;
        p.y = calm ? to.y : top + rows * cell * 0.5 + (Math.random() - 0.5) * cell * 6;
      }
    }
    if (calm) for (const p of packets) Object.assign(p, home(p));
    draw();
  }

  function move(dt: number) {
    for (const p of packets) {
      if ((p.wait -= dt) > 0) continue;
      const to = home(p);
      const dx = p.x - pointer.x, dy = p.y - pointer.y;
      const far = Math.hypot(dx, dy) || 1;
      const push = far < REACH ? (1 - far / REACH) * 5200 : 0;
      p.vx += ((to.x - p.x) * 62 + (dx / far) * push) * dt;
      p.vy += ((to.y - p.y) * 62 + (dy / far) * push) * dt;
      const drag = Math.exp(-dt * 11);
      p.vx *= drag;
      p.vy *= drag;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const s = cell * 0.78;
    for (const p of packets) {
      ctx.fillStyle = p.dot ? '#fff' : ink;
      ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    }
  }

  function loop(now: number) {
    move(Math.min(0.033, (now - last) / 1000));
    last = now;
    draw();
    frame = requestAnimationFrame(loop);
  }

  measure();
  new ResizeObserver(measure).observe(canvas);
  if (calm) return;
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    cancelAnimationFrame(frame);
    last = performance.now();
    if (visible) frame = requestAnimationFrame(loop);
  }).observe(canvas);
  canvas.addEventListener('pointermove', (e) => {
    pointer.x = e.offsetX;
    pointer.y = e.offsetY;
  });
  for (const end of ['pointerleave', 'pointercancel', 'pointerup'])
    canvas.addEventListener(end, () => (pointer.x = pointer.y = -9999));
  canvas.addEventListener('pointerdown', (e) => {
    for (const p of packets) {
      const dx = p.x - e.offsetX, dy = p.y - e.offsetY;
      const far = Math.hypot(dx, dy) || 1;
      const kick = 1500 * Math.exp(-far / 220);
      p.vx += (dx / far) * kick;
      p.vy += (dy / far) * kick;
    }
  });
}
