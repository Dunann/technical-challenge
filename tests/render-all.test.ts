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
  const root = document.createElement('article');
  document.body.append(root);
  const sheet = new Sheet(root, bank, { solved() {}, revealed() {}, next() {}, drawFrom() {} });

  it('renders every problem quickly, with hints and solution', () => {
    const slow: string[] = [];
    for (const problem of problems) {
      const start = performance.now();
      sheet.showProblem(problem, 1, undefined);
      for (let i = 0; i < problem.hints.length; i++) sheet.revealNextHint();
      sheet.toggleSolution();
      const ms = performance.now() - start;
      if (ms > 5000) slow.push(`${problem.id}: ${Math.round(ms)} ms`);
      expect(root.querySelector('.sheet-title')?.textContent?.length).toBeGreaterThan(0);
    }
    expect(slow).toEqual([]);
  }, 120_000);

  it('renders the landing page', () => {
    sheet.showLanding([]);
    expect(root.querySelectorAll('.atlas-cell').length).toBe(30);
  });
});
