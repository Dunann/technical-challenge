import { Rng } from '../lib/rng';
import type { Problem } from '../lib/types';
import { hashString } from './hand';

// A small drawing for each problem, seeded by its id, so every sheet has its
// own figure: curves for mathematics, structures for computer science, and
// plots of data for projects. Drawn on a 160 × 160 grid.

interface Figure {
  body: string;
  caption: string;
}

const SIZE = 160;

function polyline(points: [number, number][], className: string): string {
  return `<path d="M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')}" class="${className}" />`;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

// ---- Mathematics ----

function harmonograph(rng: Rng): Figure {
  const [a, b] = rng.pick([[1, 2], [2, 3], [3, 4], [3, 5], [1, 3], [2, 5], [4, 5]] as const);
  const detune = 0.004 + rng.next() * 0.012;
  const phase = rng.next() * Math.PI * 2;
  const damping = 0.012 + rng.next() * 0.012;
  const points: [number, number][] = [];
  for (let i = 0; i <= 2400; i++) {
    const t = i * 0.05;
    const decay = Math.exp(-damping * t);
    points.push([80 + 68 * decay * Math.sin((a + detune) * t + phase), 80 + 68 * decay * Math.sin(b * t)]);
  }
  return { body: polyline(points, 'fig-ink thin'), caption: `harmonograph, ${a} : ${b}` };
}

function timesTable(rng: Rng): Figure {
  const n = rng.int(60, 150);
  let k = rng.int(2, 52);
  if (k % n === 1) k++;
  const point = (i: number): string => {
    const angle = (2 * Math.PI * i) / n - Math.PI / 2;
    return `${(80 + 70 * Math.cos(angle)).toFixed(1)} ${(80 + 70 * Math.sin(angle)).toFixed(1)}`;
  };
  const chords: string[] = [];
  for (let i = 0; i < n; i++) chords.push(`M${point(i)} L${point((i * k) % n)}`);
  return {
    body: `<circle cx="80" cy="80" r="70" class="fig-faint" /><path d="${chords.join(' ')}" class="fig-ink thin" />`,
    caption: `times table, ×${k} mod ${n}`,
  };
}

function hypotrochoid(rng: Rng): Figure {
  const big = rng.int(5, 13);
  let small = rng.int(2, big - 1);
  if (big % small === 0) small = big - 1;
  const pen = small * (0.5 + rng.next() * 0.9);
  const scale = 68 / (big - small + pen);
  const turns = small / gcd(big, small);
  const points: [number, number][] = [];
  const steps = 360 * turns;
  for (let i = 0; i <= steps; i++) {
    const t = (i / 360) * Math.PI * 2;
    const ratio = (big - small) / small;
    points.push([
      80 + scale * ((big - small) * Math.cos(t) + pen * Math.cos(ratio * t)),
      80 + scale * ((big - small) * Math.sin(t) - pen * Math.sin(ratio * t)),
    ]);
  }
  return { body: polyline(points, 'fig-ink thin'), caption: `hypotrochoid, R = ${big}, r = ${small}` };
}

// ---- Computer science ----

function sortingNetwork(rng: Rng): Figure {
  const wires = rng.int(5, 8);
  const gap = 120 / (wires - 1);
  const parts: string[] = [];
  for (let w = 0; w < wires; w++) parts.push(`<path d="M8 ${20 + w * gap} H152" class="fig-faint" />`);
  // Odd-even transposition sort: `wires` rounds of neighbouring comparators.
  const columnWidth = 136 / wires;
  let comparators = 0;
  for (let round = 0; round < wires; round++) {
    for (let w = round % 2; w + 1 < wires; w += 2) {
      const x = 16 + round * columnWidth + (w % 4) * 2 + rng.next() * 3;
      const y1 = 20 + w * gap;
      const y2 = y1 + gap;
      parts.push(`<path d="M${x.toFixed(1)} ${y1} V${y2}" class="fig-ink" />`);
      parts.push(`<circle cx="${x.toFixed(1)}" cy="${y1}" r="2.2" class="fig-dot" /><circle cx="${x.toFixed(1)}" cy="${y2}" r="2.2" class="fig-dot" />`);
      comparators++;
    }
  }
  return { body: parts.join(''), caption: `sorting network, ${wires} wires, ${comparators} comparators` };
}

function searchTree(rng: Rng): Figure {
  const count = rng.int(11, 19);
  const keys = rng.shuffle(Array.from({ length: count }, (_, i) => i));
  const left = new Map<number, number>();
  const right = new Map<number, number>();
  const depth = new Map<number, number>([[keys[0], 0]]);
  for (const key of keys.slice(1)) {
    let node = keys[0];
    let d = 1;
    for (;;) {
      const side = key < node ? left : right;
      const child = side.get(node);
      if (child === undefined) {
        side.set(node, key);
        depth.set(key, d);
        break;
      }
      node = child;
      d++;
    }
  }
  const height = Math.max(...depth.values());
  const x = (key: number) => 10 + (key * 140) / (count - 1);
  const y = (key: number) => 14 + (depth.get(key)! * 132) / Math.max(1, height);
  const edges: string[] = [];
  for (const [parent, child] of [...left, ...right]) edges.push(`M${x(parent).toFixed(1)} ${y(parent).toFixed(1)} L${x(child).toFixed(1)} ${y(child).toFixed(1)}`);
  const nodes = keys.map((k) => `<circle cx="${x(k).toFixed(1)}" cy="${y(k).toFixed(1)}" r="3.4" class="${k === keys[0] ? 'fig-dot' : 'fig-node'}" />`);
  return {
    body: `<path d="${edges.join(' ')}" class="fig-ink" />${nodes.join('')}`,
    caption: `search tree from ${count} random keys, height ${height}`,
  };
}

function maze(rng: Rng): Figure {
  const n = rng.int(7, 11);
  const cell = 140 / n;
  // Depth-first search carves passages; `open` holds removed walls as "a-b".
  const open = new Set<string>();
  const visited = new Set<number>([0]);
  const parent = new Map<number, number>();
  const stack = [0];
  while (stack.length > 0) {
    const current = stack[stack.length - 1];
    const r = Math.floor(current / n);
    const c = current % n;
    const neighbours = [
      [r - 1, c],
      [r + 1, c],
      [r, c - 1],
      [r, c + 1],
    ]
      .filter(([rr, cc]) => rr >= 0 && rr < n && cc >= 0 && cc < n && !visited.has(rr * n + cc))
      .map(([rr, cc]) => rr * n + cc);
    if (neighbours.length === 0) {
      stack.pop();
      continue;
    }
    const next = rng.pick(neighbours);
    open.add(`${Math.min(current, next)}-${Math.max(current, next)}`);
    visited.add(next);
    parent.set(next, current);
    stack.push(next);
  }
  const walls: string[] = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const id = r * n + c;
      const x = 10 + c * cell;
      const y = 10 + r * cell;
      if (c + 1 < n && !open.has(`${id}-${id + 1}`)) walls.push(`M${(x + cell).toFixed(1)} ${y.toFixed(1)} v${cell.toFixed(1)}`);
      if (r + 1 < n && !open.has(`${id}-${id + n}`)) walls.push(`M${x.toFixed(1)} ${(y + cell).toFixed(1)} h${cell.toFixed(1)}`);
    }
  }
  // The unique path from the top-left cell to the bottom-right one.
  const route: [number, number][] = [];
  for (let id: number | undefined = n * n - 1; id !== undefined; id = parent.get(id)) {
    route.push([10 + (id % n) * cell + cell / 2, 10 + Math.floor(id / n) * cell + cell / 2]);
  }
  return {
    body: `<rect x="10" y="10" width="140" height="140" class="fig-wall" /><path d="${walls.join(' ')}" class="fig-wall" />${polyline(route, 'fig-ink route')}`,
    caption: `maze, ${n} × ${n}, path of ${route.length - 1} steps`,
  };
}

// ---- Projects ----

function axes(): string {
  return `<path d="M14 8 V146 H154" class="fig-axis" />`;
}

function lossCurves(rng: Rng): Figure {
  const epochs = 60;
  const floor = 0.15 + rng.next() * 0.2;
  const tau = 6 + rng.next() * 10;
  const turn = 22 + rng.int(0, 22);
  const train: [number, number][] = [];
  const valid: [number, number][] = [];
  let best = Infinity;
  let bestEpoch = 0;
  for (let e = 0; e <= epochs; e++) {
    const base = floor + (1 - floor) * Math.exp(-e / tau);
    const t = base * (0.9 - 0.12 * (e / epochs)) + (rng.next() - 0.5) * 0.03;
    const v = base + Math.max(0, e - turn) * 0.006 + (rng.next() - 0.5) * 0.045;
    const px = 16 + (e / epochs) * 136;
    train.push([px, 146 - t * 130]);
    valid.push([px, 146 - v * 130]);
    if (v < best) {
      best = v;
      bestEpoch = e;
    }
  }
  const bx = 16 + (bestEpoch / epochs) * 136;
  return {
    body: `${axes()}${polyline(train, 'fig-faint-line')}${polyline(valid, 'fig-ink')}
      <path d="M${bx.toFixed(1)} 146 V${(146 - best * 130).toFixed(1)}" class="fig-guide" /><circle cx="${bx.toFixed(1)}" cy="${(146 - best * 130).toFixed(1)}" r="2.6" class="fig-dot" />`,
    caption: `training and validation loss, best at epoch ${bestEpoch}`,
  };
}

function leastSquares(rng: Rng): Figure {
  const n = rng.int(24, 48);
  const slope = (rng.next() - 0.3) * 1.6;
  const noise = 0.1 + rng.next() * 0.25;
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i < n; i++) {
    const x = rng.next();
    xs.push(x);
    ys.push(0.5 + slope * (x - 0.5) * 0.7 + noise * (rng.next() + rng.next() + rng.next() - 1.5));
  }
  const mx = xs.reduce((s, v) => s + v, 0) / n;
  const my = ys.reduce((s, v) => s + v, 0) / n;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
    syy += (ys[i] - my) ** 2;
  }
  const b = sxy / sxx;
  const r = sxy / Math.sqrt(sxx * syy);
  const px = (x: number) => 18 + x * 132;
  const py = (y: number) => 146 - Math.min(1.05, Math.max(-0.05, y)) * 130;
  const dots = xs.map((x, i) => `<circle cx="${px(x).toFixed(1)}" cy="${py(ys[i]).toFixed(1)}" r="2" class="fig-node" />`);
  return {
    body: `${axes()}${dots.join('')}<path d="M${px(0)} ${py(my - b * mx).toFixed(1)} L${px(1)} ${py(my + b * (1 - mx)).toFixed(1)}" class="fig-ink" />`,
    caption: `least squares, n = ${n}, r = ${r.toFixed(2)}`,
  };
}

function poissonSample(rng: Rng): Figure {
  const lambda = rng.pick([1.5, 2, 3, 4, 5, 6.5]);
  const draws = rng.pick([100, 200, 400, 1000]);
  const counts = new Array(14).fill(0);
  for (let i = 0; i < draws; i++) {
    // Knuth's method.
    let k = 0;
    let p = rng.next();
    while (p > Math.exp(-lambda)) {
      p *= rng.next();
      k++;
    }
    counts[Math.min(k, 13)]++;
  }
  const pmf = counts.map((_, k) => {
    let f = 1;
    for (let j = 2; j <= k; j++) f *= j;
    return (Math.exp(-lambda) * lambda ** k) / f;
  });
  const top = Math.max(...counts.map((c) => c / draws), ...pmf) * 1.1;
  const barWidth = 136 / counts.length;
  const bars = counts.map((c, k) => {
    const h = ((c / draws) / top) * 136;
    return `<rect x="${(16 + k * barWidth + 1.5).toFixed(1)}" y="${(146 - h).toFixed(1)}" width="${(barWidth - 3).toFixed(1)}" height="${h.toFixed(1)}" class="fig-bar" />`;
  });
  const curve = pmf.map((p, k) => [16 + (k + 0.5) * barWidth, 146 - (p / top) * 136] as [number, number]);
  const marks = curve.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.8" class="fig-dot" />`);
  return {
    body: `${axes()}${bars.join('')}${polyline(curve, 'fig-ink')}${marks.join('')}`,
    caption: `${draws} draws from Poisson(${lambda})`,
  };
}

const MAKERS = {
  math: [harmonograph, timesTable, hypotrochoid],
  cs: [sortingNetwork, searchTree, maze],
  project: [lossCurves, leastSquares, poissonSample],
} as const;

/** The figure for a problem, the same on every visit. */
export function problemFigure(problem: Pick<Problem, 'id' | 'type'>): string {
  const rng = new Rng(hashString(problem.id));
  const figure = rng.pick(MAKERS[problem.type])(rng);
  return `<svg class="plate-figure" viewBox="0 0 ${SIZE} ${SIZE}" role="img" aria-label="${figure.caption}">
    <title>${figure.caption}</title>
    <g class="fig-ghost">${figure.body}</g>
    <g class="fig-main">${figure.body}</g>
  </svg>`;
}
