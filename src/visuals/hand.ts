import { Rng } from '../lib/rng';

// Pen strokes with a little irregularity: a loop drawn around a word, an
// underline. Each call with a new seed gives a slightly different stroke.

/** FNV-1a hash of a string, for seeding drawings from a problem id. */
export function hashString(text: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function pathFrom(points: [number, number][]): string {
  return `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')}`;
}

/**
 * A loose loop around a w × h box, as a pen draws it: it starts anywhere,
 * wobbles a little, and overshoots its start. Coordinates are relative to the box.
 */
export function loopAround(seed: number, w: number, h: number): string {
  const rng = new Rng(seed);
  const cx = w / 2 + (rng.next() - 0.5) * 4;
  const cy = h / 2 + (rng.next() - 0.5) * 2;
  const rx = w / 2 + 7 + rng.next() * 4;
  const ry = h / 2 + 4 + rng.next() * 3;
  const start = rng.next() * Math.PI * 2;
  const turn = Math.PI * 2 * (1.1 + rng.next() * 0.12);
  const tilt = (rng.next() - 0.5) * 0.1;
  const drift = 0.04 + rng.next() * 0.06;
  const phases = [rng.next() * 6.3, rng.next() * 6.3];
  const points: [number, number][] = [];
  const steps = 90;
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const t = start + f * turn;
    const wobble = 1 + 0.025 * Math.sin(2 * t + phases[0]) + 0.018 * Math.sin(5 * t + phases[1]);
    const grow = 1 + drift * f;
    const x = rx * grow * wobble * Math.cos(t);
    const y = ry * grow * wobble * Math.sin(t);
    points.push([cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)]);
  }
  return pathFrom(points);
}

/** A quick underline of width w, slightly curved and slanted, ending in a small flick. */
export function underline(seed: number, w: number): string {
  const rng = new Rng(seed);
  const rise = (rng.next() - 0.5) * 3;
  const sag = 1 + rng.next() * 2;
  const points: [number, number][] = [];
  const steps = 30;
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    points.push([-3 + f * (w + 6), 3 + rise * f + sag * Math.sin(Math.PI * f)]);
  }
  const [lastX, lastY] = points[points.length - 1];
  points.push([lastX - 5 - rng.next() * 4, lastY - 2.5 - rng.next() * 2]);
  return pathFrom(points);
}
