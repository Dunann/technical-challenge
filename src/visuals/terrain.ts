import { createNoise3D } from './noise';

// The page background: contour lines of a slowly drifting height field, like a
// topographic map. Higher difficulty makes the terrain taller and more rugged.
// Lines are found with marching squares on a coarse grid.

interface Ripple {
  x: number;
  y: number;
  start: number;
}

const CONTOUR_INTERVAL = 0.085;
const INDEX_EVERY = 5; // every fifth contour is drawn heavier, as on survey maps
const OCTAVES = 5;

// Marching squares: for each corner pattern, the pairs of cell edges a contour crosses.
// Corner bits: 8 = top-left, 4 = top-right, 2 = bottom-right, 1 = bottom-left.
// Edges: 0 = top, 1 = right, 2 = bottom, 3 = left.
const SEGMENTS: number[][] = [
  [], [3, 2], [2, 1], [3, 1], [0, 1], [0, 1, 3, 2], [0, 2], [0, 3],
  [0, 3], [0, 2], [0, 3, 2, 1], [0, 1], [3, 1], [2, 1], [3, 2], [],
];

export class Terrain {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly noise = createNoise3D(1729);
  private readonly reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  private width = 0;
  private height = 0;
  private cell = 12;
  private cols = 0;
  private rows = 0;
  private field = new Float32Array(0);

  private difficulty = 5;
  private targetDifficulty = 5;
  private time = 0;
  private lastFrame = 0;
  private ripples: Ripple[] = [];
  private pointer = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, targetStrength: 0 };
  private colors = { line: 'rgba(0,0,0,0.08)', index: 'rgba(0,0,0,0.2)' };
  private needsDraw = true;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D is not available');
    this.ctx = ctx;
    this.resize();
    this.readColors();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('pointermove', (e) => {
      this.pointer.targetX = e.clientX;
      this.pointer.targetY = e.clientY;
      this.pointer.targetStrength = 1;
      if (this.pointer.strength === 0) {
        this.pointer.x = e.clientX;
        this.pointer.y = e.clientY;
      }
    });
    document.addEventListener('pointerleave', () => (this.pointer.targetStrength = 0));
  }

  setDifficulty(level: number): void {
    this.targetDifficulty = level;
    if (this.reducedMotion) this.difficulty = level;
    this.needsDraw = true;
  }

  /** Re-read line colors from CSS custom properties (call after a theme or accent change). */
  readColors(): void {
    const style = getComputedStyle(document.documentElement);
    this.colors.line = style.getPropertyValue('--terrain-line').trim() || this.colors.line;
    const accent = style.getPropertyValue('--accent').trim();
    const alpha = Number(style.getPropertyValue('--terrain-index-alpha')) || 0.3;
    this.colors.index = withAlpha(accent, alpha) ?? this.colors.index;
    this.needsDraw = true;
  }

  /** Send a ripple across the terrain from a point in viewport coordinates. */
  ripple(x: number, y: number): void {
    if (this.reducedMotion) return;
    this.ripples.push({ x, y, start: this.time });
  }

  start(): void {
    const loop = (now: number) => {
      requestAnimationFrame(loop);
      this.frame(now);
    };
    requestAnimationFrame(loop);
  }

  private resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Keep the grid near 12k cells so the cost stays flat on large screens.
    this.cell = Math.max(9, Math.sqrt((this.width * this.height) / 12000));
    this.cols = Math.ceil(this.width / this.cell) + 1;
    this.rows = Math.ceil(this.height / this.cell) + 1;
    this.field = new Float32Array((this.cols + 1) * (this.rows + 1));
    this.needsDraw = true;
  }

  private get isBusy(): boolean {
    return (
      this.ripples.length > 0 ||
      Math.abs(this.difficulty - this.targetDifficulty) > 0.01 ||
      Math.abs(this.pointer.strength - this.pointer.targetStrength) > 0.01 ||
      Math.abs(this.pointer.x - this.pointer.targetX) + Math.abs(this.pointer.y - this.pointer.targetY) > 1
    );
  }

  private frame(now: number): void {
    if (document.hidden) return;
    // ~30 fps while something is changing, ~12 fps for the slow drift.
    const minGap = this.isBusy ? 32 : 80;
    if (this.lastFrame && now - this.lastFrame < minGap) return;
    const dt = this.lastFrame ? Math.min(0.12, (now - this.lastFrame) / 1000) : 0;
    this.lastFrame = now;

    if (this.reducedMotion) {
      if (!this.needsDraw) return;
    } else {
      this.time += dt;
      const ease = 1 - Math.exp(-dt * 2.2);
      this.difficulty += (this.targetDifficulty - this.difficulty) * ease;
      const follow = 1 - Math.exp(-dt * 3);
      this.pointer.x += (this.pointer.targetX - this.pointer.x) * follow;
      this.pointer.y += (this.pointer.targetY - this.pointer.y) * follow;
      this.pointer.strength += (this.pointer.targetStrength - this.pointer.strength) * (1 - Math.exp(-dt * 1.5));
      this.ripples = this.ripples.filter((r) => this.time - r.start < 3.2);
    }

    this.computeField();
    this.draw();
    this.needsDraw = false;
  }

  private computeField(): void {
    const d = (this.difficulty - 1) / 9; // 0 at level 1, 1 at level 10
    const amplitude = 0.55 + 0.95 * d;
    const baseFrequency = (1 / 760) * (1 + 0.9 * d);
    const persistence = 0.4 + 0.17 * d;
    const activeOctaves = 1 + 3.3 * d;
    const z = this.time * 0.022;

    const weights: number[] = [];
    for (let k = 0; k < OCTAVES; k++) weights.push(Math.min(1, Math.max(0, activeOctaves - k)));

    const { cols, rows, cell, field, noise } = this;
    const pointer = this.pointer;
    const pointerRadius2 = 170 * 170;
    const ripples = this.ripples.map((r) => ({ ...r, age: this.time - r.start }));

    for (let j = 0; j <= rows; j++) {
      const y = j * cell;
      for (let i = 0; i <= cols; i++) {
        const x = i * cell;
        let value = 0;
        let amp = 1;
        let freq = baseFrequency;
        for (let k = 0; k < OCTAVES; k++) {
          if (weights[k] > 0) value += weights[k] * amp * noise(x * freq, y * freq, z + k * 17.31);
          amp *= persistence;
          freq *= 2.03;
        }
        value *= amplitude;

        if (pointer.strength > 0.001) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          value += 0.2 * pointer.strength * Math.exp(-(dx * dx + dy * dy) / pointerRadius2);
        }
        for (const r of ripples) {
          const distance = Math.hypot(x - r.x, y - r.y);
          const band = (distance - r.age * 540) / 80;
          if (band > -4 && band < 4) {
            const fadeIn = Math.min(1, r.age * 6);
            value += 0.3 * fadeIn * Math.exp(-r.age / 1.1) * Math.cos(band * 2.2) * Math.exp(-band * band * 0.5);
          }
        }
        field[j * (cols + 1) + i] = value;
      }
    }
  }

  private draw(): void {
    const { ctx, cols, rows, cell, field } = this;
    ctx.clearRect(0, 0, this.width, this.height);
    const regular = new Path2D();
    const index = new Path2D();
    const stride = cols + 1;
    const points = new Float32Array(8);

    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const tl = field[j * stride + i];
        const tr = field[j * stride + i + 1];
        const br = field[(j + 1) * stride + i + 1];
        const bl = field[(j + 1) * stride + i];
        const low = Math.min(tl, tr, br, bl);
        const high = Math.max(tl, tr, br, bl);
        const first = Math.ceil(low / CONTOUR_INTERVAL);
        const last = Math.floor(high / CONTOUR_INTERVAL);
        if (first > last) continue;

        const x0 = i * cell;
        const y0 = j * cell;
        for (let n = first; n <= last; n++) {
          const level = n * CONTOUR_INTERVAL;
          const pattern = (tl > level ? 8 : 0) | (tr > level ? 4 : 0) | (br > level ? 2 : 0) | (bl > level ? 1 : 0);
          const edges = SEGMENTS[pattern];
          if (edges.length === 0) continue;
          // Where the contour crosses each edge (linear interpolation).
          points[0] = x0 + (cell * (level - tl)) / (tr - tl);
          points[1] = y0;
          points[2] = x0 + cell;
          points[3] = y0 + (cell * (level - tr)) / (br - tr);
          points[4] = x0 + (cell * (level - bl)) / (br - bl);
          points[5] = y0 + cell;
          points[6] = x0;
          points[7] = y0 + (cell * (level - tl)) / (bl - tl);
          const path = n % INDEX_EVERY === 0 ? index : regular;
          for (let s = 0; s < edges.length; s += 2) {
            path.moveTo(points[edges[s] * 2], points[edges[s] * 2 + 1]);
            path.lineTo(points[edges[s + 1] * 2], points[edges[s + 1] * 2 + 1]);
          }
        }
      }
    }

    ctx.lineCap = 'round';
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = this.colors.line;
    ctx.stroke(regular);
    ctx.lineWidth = 1.15;
    ctx.strokeStyle = this.colors.index;
    ctx.stroke(index);
  }
}

/** "#2c4f7e" plus an alpha → "rgba(44, 79, 126, 0.3)". Returns null for other formats. */
function withAlpha(hex: string, alpha: number): string | null {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!match) return null;
  const n = parseInt(match[1], 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}
