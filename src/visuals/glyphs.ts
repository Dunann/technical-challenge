import type { TypeChoice } from '../lib/bank';

// Small line drawings for the four problem types, drawn on a 48 × 48 grid.
// Paths with class "draw" animate in when their plate is selected.

function rosePath(): string {
  // Three-petal rose r = cos(3θ), traced over θ ∈ [0, π].
  const points: string[] = [];
  for (let step = 0; step <= 180; step++) {
    const theta = (step / 180) * Math.PI;
    const r = 17 * Math.cos(3 * theta);
    points.push(`${(24 + r * Math.cos(theta)).toFixed(2)} ${(24 - r * Math.sin(theta)).toFixed(2)}`);
  }
  return `M${points.join(' L')}`;
}

const math = `
  <circle cx="24" cy="24" r="19.5" class="faint" />
  <path d="M4 24 H44 M24 4 V44" class="faint" />
  <path d="${rosePath()}" class="draw" pathLength="1" />`;

const treeNodes: [number, number][] = [[24, 9], [14, 22], [34, 22], [9, 37], [19, 37], [29, 37], [39, 37]];
const cs = `
  <path d="M24 9 L14 22 M14 22 L9 37 M14 22 L19 37 M34 22 L39 37" class="faint" />
  <path d="M24 9 L34 22 L29 37" class="draw" pathLength="1" />
  ${treeNodes.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="2.6" class="${[0, 2, 5].includes(i) ? 'node on' : 'node'}" />`).join('')}`;

const layers: [number, number][][] = [
  [[9, 16], [9, 32]],
  [[24, 9], [24, 24], [24, 39]],
  [[39, 24]],
];
const networkEdges: string[] = [];
for (let l = 0; l < layers.length - 1; l++) {
  for (const [x1, y1] of layers[l]) for (const [x2, y2] of layers[l + 1]) networkEdges.push(`M${x1} ${y1} L${x2} ${y2}`);
}
const project = `
  <path d="${networkEdges.join(' ')}" class="draw" pathLength="1" />
  ${layers.flat().map(([x, y]) => `<rect x="${x - 2.6}" y="${y - 2.6}" width="5.2" height="5.2" class="node" />`).join('')}`;

// Galton board: pegs, one ball's path, and the binomial pile it feeds.
const pegs: string[] = [];
for (let row = 0; row < 4; row++) {
  for (let i = 0; i <= row; i++) pegs.push(`<circle cx="${24 + (i - row / 2) * 8}" cy="${9 + row * 6.5}" r="1.3" class="peg" />`);
}
const bins = [1, 4, 6, 4, 1].map((count, i) => {
  const height = count * 1.6;
  return `<rect x="${8.6 + i * 6.6}" y="${44 - height}" width="4.6" height="${height}" class="bin" />`;
});
const random = `
  ${pegs.join('')}
  <path d="M24 3 L24 6.5 L20 11 L24 17.5 L28 24 L24 30.5 L24 36" class="draw" pathLength="1" />
  ${bins.join('')}`;

const GLYPHS: Record<TypeChoice, string> = { math, cs, project, random };

export function glyph(type: TypeChoice): string {
  return `<svg class="glyph" viewBox="0 0 48 48" aria-hidden="true">${GLYPHS[type]}</svg>`;
}

/** The site's mark: a square of contour lines with one summit. */
export function logoMark(): string {
  return `<svg class="logo-mark" viewBox="0 0 32 32" aria-hidden="true">
    <rect x="1" y="1" width="30" height="30" rx="1" class="frame" />
    <path d="M4 25 C9 24 10 17 15 16 C19 15.2 20 21 24 21 C26.5 21 27 19 28 18.5" />
    <path d="M4 20 C8 19 10 11.5 15 10.5 C18.5 9.8 19.5 14 22 14.5" />
    <path d="M9 14 C11 11 12.5 6.5 15 6" />
    <path d="M13.2 13.6 L15 10.5 L16.8 13.6 Z" class="peak" />
  </svg>`;
}
