import { Rng } from '../lib/rng';

// The difficulty control: a range of ten summits that rise from level 1 to
// level 10, over a ruled scale with a sliding cursor. Click, drag, or use the
// arrow keys. The selected summit is hatched in the accent color.

const WIDTH = 400;
const BASELINE = 92;
const PAD = 14;
const SPACING = (WIDTH - 2 * PAD) / 10;

export const summitX = (level: number) => PAD + (level - 0.5) * SPACING;

function valueNoise(seed: number) {
  const rng = new Rng(seed);
  const lattice = Array.from({ length: 512 }, () => rng.next() * 2 - 1);
  return (x: number) => {
    const i = Math.floor(x);
    const f = x - i;
    const smooth = f * f * (3 - 2 * f);
    const a = lattice[((i % 512) + 512) % 512];
    const b = lattice[(((i + 1) % 512) + 512) % 512];
    return a + (b - a) * smooth;
  };
}

/** Fractal noise: several octaves of value noise. */
function fractal(noise: (x: number) => number, x: number, frequency: number, octaves: number): number {
  let total = 0;
  let amp = 1;
  let freq = frequency;
  for (let octave = 0; octave < octaves; octave++) {
    total += amp * noise(x * freq + octave * 31.7);
    amp *= 0.58;
    freq *= 2.15;
  }
  return total;
}

/**
 * Elevation profile: one summit per level, rising left to right. Low levels are
 * rounded hills; high levels are sharp, jagged peaks. `scale` and `shift` make
 * the fainter ridge behind.
 */
function buildProfile(seed: number, scale = 1, shift = 0): [number, number][] {
  const noise = valueNoise(seed);
  const points: [number, number][] = [];
  for (let x = 0; x <= WIDTH; x += 1) {
    let elevation = 0;
    let roughness = 0;
    for (let level = 1; level <= 10; level++) {
      const t = (level - 1) / 9;
      const height = (7 + 79 * Math.pow(t, 1.2)) * scale;
      const halfWidth = SPACING * (0.95 + 0.6 * t);
      const u = Math.abs(x - summitX(level) - shift) / halfWidth;
      if (u >= 1) continue;
      const hill = 0.5 * (1 + Math.cos(Math.PI * u));
      const peak = Math.pow(1 - u, 1.7);
      const shape = hill + (peak - hill) * t;
      if (height * shape > elevation) {
        elevation = height * shape;
        roughness = t;
      }
    }
    const jagged = fractal(noise, x, 0.07, 6);
    elevation += Math.pow(roughness, 1.4) * 7 * scale * jagged * (0.35 + elevation / 86);
    points.push([x, BASELINE - Math.max(0, elevation)]);
  }
  return points;
}

const PROFILE = buildProfile(42);
const FAR_RIDGE = buildProfile(7, 0.78, SPACING * 0.45);
const peakY = (level: number) => {
  const x0 = summitX(level) - SPACING * 0.35;
  const x1 = summitX(level) + SPACING * 0.35;
  return Math.min(...PROFILE.filter(([x]) => x >= x0 && x <= x1).map(([, y]) => y));
};

function pathOf(points: [number, number][]): string {
  return `M${points.map(([x, y]) => `${x} ${y.toFixed(2)}`).join(' L')}`;
}

function profilePath(): string {
  return pathOf(PROFILE);
}

function scaleMarks(): string {
  const marks: string[] = [];
  for (let level = 1; level <= 10; level++) {
    const x = summitX(level);
    marks.push(`<line x1="${x}" y1="${BASELINE}" x2="${x}" y2="${BASELINE + 9}" class="tick major" />`);
    marks.push(`<text x="${x}" y="${BASELINE + 23}" class="tick-label" data-level="${level}">${level}</text>`);
    if (level < 10) {
      for (let m = 1; m < 5; m++) {
        const xm = x + (m * SPACING) / 5;
        marks.push(`<line x1="${xm}" y1="${BASELINE}" x2="${xm}" y2="${BASELINE + (m === 2 || m === 3 ? 4 : 3)}" class="tick" />`);
      }
    }
  }
  return marks.join('');
}

export class DifficultyDial {
  private readonly root: HTMLElement;
  private readonly svg: SVGSVGElement;
  private level = 5;
  private onChange: (level: number) => void;

  constructor(root: HTMLElement, initial: number, onChange: (level: number) => void) {
    this.root = root;
    this.onChange = onChange;
    this.level = initial;
    const area = `${profilePath()} L${WIDTH} ${BASELINE} L0 ${BASELINE} Z`;
    root.innerHTML = `
      <svg class="dial" viewBox="0 0 ${WIDTH} 124" role="presentation">
        <defs>
          <pattern id="hatch-faint" width="6" height="3.2" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0.5" x2="6" y2="0.5" class="hatch-faint" />
          </pattern>
          <pattern id="hatch-accent" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
            <line x1="0" y1="0" x2="0" y2="3.4" class="hatch-accent" />
          </pattern>
          <clipPath id="summit-clip"><rect class="summit-window" x="${-SPACING / 2}" y="0" width="${SPACING}" height="${BASELINE}" /></clipPath>
        </defs>
        <path d="${pathOf(FAR_RIDGE)}" class="far-ridge" />
        <path d="${area}" class="summit-base" />
        <path d="${area}" fill="url(#hatch-faint)" />
        <g clip-path="url(#summit-clip)">
          <path d="${area}" class="summit-base" />
          <path d="${area}" fill="url(#hatch-accent)" class="summit-fill" />
          <path d="${profilePath()}" class="ridge ridge-selected" />
        </g>
        <path d="${profilePath()}" class="ridge" />
        <line x1="0" y1="${BASELINE}" x2="${WIDTH}" y2="${BASELINE}" class="baseline" />
        ${scaleMarks()}
        <g class="cursor">
          <line x1="0" y1="4" x2="0" y2="${BASELINE + 9}" class="hairline" />
          <rect x="-12" y="${BASELINE + 11}" width="24" height="17" class="cursor-window" />
        </g>
        <g class="benchmark">
          <path d="M-4.5 0 L0 -7.5 L4.5 0 Z" />
          <circle cx="0" cy="-2.6" r="0.9" class="benchmark-dot" />
        </g>
      </svg>`;
    this.svg = root.querySelector('svg')!;
    root.tabIndex = 0;
    root.setAttribute('role', 'slider');
    root.setAttribute('aria-label', 'Difficulty');
    root.setAttribute('aria-valuemin', '1');
    root.setAttribute('aria-valuemax', '10');
    this.attachEvents();
    this.render();
  }

  set(level: number, notify = false): void {
    const clamped = Math.min(10, Math.max(1, Math.round(level)));
    if (clamped === this.level && !notify) return;
    const changed = clamped !== this.level;
    this.level = clamped;
    this.render();
    if (notify && changed) this.onChange(clamped);
  }

  get value(): number {
    return this.level;
  }

  private render(): void {
    const x = summitX(this.level);
    this.svg.style.setProperty('--cursor-x', `${x}px`);
    const cursor = this.svg.querySelector<SVGGElement>('.cursor')!;
    const windowRect = this.svg.querySelector<SVGRectElement>('.summit-window')!;
    const benchmark = this.svg.querySelector<SVGGElement>('.benchmark')!;
    cursor.style.transform = `translateX(${x}px)`;
    windowRect.style.transform = `translateX(${x}px)`;
    benchmark.style.transform = `translate(${x}px, ${peakY(this.level) - 2}px)`;
    this.svg.querySelectorAll('.tick-label').forEach((label) => {
      label.classList.toggle('active', Number((label as SVGElement).dataset.level) === this.level);
    });
    this.root.setAttribute('aria-valuenow', String(this.level));
    this.root.setAttribute('aria-valuetext', `Level ${this.level} of 10`);
  }

  private levelAt(clientX: number): number {
    const box = this.svg.getBoundingClientRect();
    const x = ((clientX - box.left) / box.width) * WIDTH;
    return Math.min(10, Math.max(1, Math.floor((x - PAD) / SPACING) + 1));
  }

  private attachEvents(): void {
    let dragging = false;
    this.svg.addEventListener('pointerdown', (e) => {
      dragging = true;
      this.svg.setPointerCapture(e.pointerId);
      this.root.classList.add('dragging');
      this.set(this.levelAt(e.clientX), true);
    });
    this.svg.addEventListener('pointermove', (e) => {
      if (dragging) this.set(this.levelAt(e.clientX), true);
    });
    const stop = () => {
      dragging = false;
      this.root.classList.remove('dragging');
    };
    this.svg.addEventListener('pointerup', stop);
    this.svg.addEventListener('pointercancel', stop);

    this.root.addEventListener('keydown', (e) => {
      const steps: Record<string, number> = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -3, PageUp: 3 };
      if (e.key in steps) this.set(this.level + steps[e.key], true);
      else if (e.key === 'Home') this.set(1, true);
      else if (e.key === 'End') this.set(10, true);
      else return;
      e.preventDefault();
      e.stopPropagation();
    });
  }
}
