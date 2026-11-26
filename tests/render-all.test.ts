// @vitest-environment happy-dom
// Renders every problem through the real problem sheet, to catch slow or broken rendering.

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { GENERATORS } from '../src/generators/index';
import { ProblemBank } from '../src/lib/bank';
import { parseProblemFile } from '../src/lib/parse';
import type { Problem } from '../src/lib/types';
import { Sheet } from '../src/ui/sheet';

function loadAll(): Problem[] {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith('.md')) files.push(path);
    }
  };
  walk('content');
  return files.flatMap((file) => parseProblemFile(readFileSync(file, 'utf8'), file).problems);
}

describe('problem sheet', () => {
  const problems = loadAll();
  const bank = new ProblemBank(problems, GENERATORS);
  const events = { solved() {}, revealed() {}, next() {}, drawFrom() {} };

  /** A fresh sheet in a fresh element, so the DOM from earlier problems can be freed. */
  function freshSheet(): { root: HTMLElement; sheet: Sheet } {
    document.body.innerHTML = '';
    const root = document.createElement('article');
    document.body.append(root);
    return { root, sheet: new Sheet(root, bank, events) };
  }

  it('renders every problem quickly, with hints and solution', () => {
    const slow: string[] = [];
    let { root, sheet } = freshSheet();
    problems.forEach((problem, index) => {
      if (index % 25 === 0) ({ root, sheet } = freshSheet());
      const start = performance.now();
      sheet.showProblem(problem, 1, undefined);
      for (let i = 0; i < problem.hints.length; i++) sheet.revealNextHint();
      sheet.toggleSolution();
      const ms = performance.now() - start;
      if (ms > 5000) slow.push(`${problem.id}: ${Math.round(ms)} ms`);
      expect(root.querySelector('.sheet-title')?.textContent?.length).toBeGreaterThan(0);
    });
    expect(slow).toEqual([]);
  }, 180_000);

  it('renders the landing page', () => {
    const { root, sheet } = freshSheet();
    sheet.showLanding([]);
    expect(root.querySelectorAll('.atlas-cell').length).toBe(30);
  });
});
