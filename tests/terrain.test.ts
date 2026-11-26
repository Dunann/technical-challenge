// @vitest-environment happy-dom
// The background terrain must finish every frame quickly at every difficulty.

import { describe, expect, it, vi } from 'vitest';
import { Terrain } from '../src/visuals/terrain';

class FakePath {
  segments = 0;
  moveTo() {
    this.segments++;
  }
  lineTo() {}
}

function fakeCanvas(): HTMLCanvasElement {
  const ctx = {
    setTransform() {},
    clearRect() {},
    stroke() {},
    lineCap: 'round',
    lineWidth: 1,
    strokeStyle: '',
  };
  const canvas = document.createElement('canvas');
  canvas.getContext = (() => ctx) as unknown as HTMLCanvasElement['getContext'];
  return canvas;
}

describe('terrain', () => {
  vi.stubGlobal('Path2D', FakePath);
  window.matchMedia = ((query: string) => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia;

  it('draws a frame quickly at every level, during and after a level change', () => {
    Object.defineProperty(window, 'innerWidth', { value: 1500, configurable: true });
    Object.defineProperty(window, 'innerHeight', { value: 900, configurable: true });
    const terrain = new Terrain(fakeCanvas());
    const frame = (terrain as unknown as { frame(now: number): void }).frame.bind(terrain);
    let now = 1000;
    for (const level of [1, 2, 5, 6, 7, 10, 3]) {
      terrain.setDifficulty(level);
      for (let i = 0; i < 40; i++) {
        now += 100;
        const start = performance.now();
        frame(now);
        expect(performance.now() - start).toBeLessThan(400);
      }
    }
  });
});
