// @vitest-environment happy-dom
// The left-hand controls: switching type and level must update the panel without errors.

import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { GENERATORS } from '../src/generators/index';
import { ProblemBank } from '../src/lib/bank';
import { Controls } from '../src/ui/controls';

describe('controls', () => {
  let controls: Controls;

  beforeAll(() => {
    const html = readFileSync('index.html', 'utf8');
    document.body.innerHTML = /<body>([\s\S]*)<\/body>/.exec(html)![1].replace(/<script[\s\S]*?<\/script>/g, '');
    const bank = new ProblemBank([], GENERATORS);
    controls = new Controls(bank, { type: 'math', difficulty: 2, category: null }, {
      typeChanged() {},
      categoryChanged() {},
      difficultyChanged() {},
      draw() {},
    });
  });

  it('switches type and level', () => {
    controls.setType('cs');
    controls.setDifficulty(6);
    expect(controls.selectedType).toBe('cs');
    expect(controls.difficulty).toBe(6);
    expect(document.querySelector('.plate.selected')?.getAttribute('data-type')).toBe('cs');
    expect(document.querySelector('#level-text')?.textContent).toContain('Hard+');
  });

  it('clamps levels to 1–10', () => {
    controls.setDifficulty(14);
    expect(controls.difficulty).toBe(10);
    controls.setDifficulty(-3);
    expect(controls.difficulty).toBe(1);
  });
});
