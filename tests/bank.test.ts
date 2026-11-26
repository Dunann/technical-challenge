import { describe, expect, it } from 'vitest';
import type { ProblemGenerator } from '../src/generators/types';
import { ProblemBank } from '../src/lib/bank';
import { Rng } from '../src/lib/rng';
import type { Problem } from '../src/lib/types';

function problem(id: string, type: Problem['type'], difficulty: number, category = 'competition'): Problem {
  return { id, type, difficulty, category, title: id, tags: [], statement: 'x', hints: [] };
}

const doubler: ProblemGenerator = {
  id: 'double',
  type: 'math',
  category: 'arithmetic',
  difficulties: [1],
  weight: 2,
  generate(rng) {
    const n = rng.int(2, 99);
    return { title: 'Double', statement: `Compute $2 \\times ${n}$.`, answer: `$${2 * n}$`, accept: [String(2 * n)] };
  },
};

const bank = new ProblemBank(
  [
    problem('a', 'math', 5),
    problem('b', 'math', 5),
    problem('c', 'cs', 5, 'competitive'),
    problem('d', 'math', 1, 'brainteaser'),
  ],
  [doubler],
);

describe('ProblemBank.draw', () => {
  it('prefers unseen problems', () => {
    for (let seed = 1; seed < 50; seed++) {
      const result = bank.draw({ type: 'math', difficulty: 5, category: null, seen: new Set(['a']) }, new Rng(seed));
      expect(result?.problem.id).toBe('b');
    }
  });

  it('never repeats the current problem, and says when everything has been seen', () => {
    const result = bank.draw(
      { type: 'math', difficulty: 5, category: null, seen: new Set(['a', 'b']), currentId: 'a' },
      new Rng(3),
    );
    expect(result?.problem.id).toBe('b');
    expect(result?.note).toMatch(/seen every problem/);
  });

  it('moves to the nearest level when a level is empty', () => {
    const result = bank.draw({ type: 'cs', difficulty: 8, category: null, seen: new Set() }, new Rng(1));
    expect(result?.problem.id).toBe('c');
    expect(result?.note).toMatch(/level 5/);
  });

  it('respects the category filter', () => {
    const result = bank.draw({ type: 'math', difficulty: 1, category: 'brainteaser', seen: new Set() }, new Rng(9));
    expect(result?.problem.id).toBe('d');
  });

  it('rebuilds generated problems from their id', () => {
    let generated: Problem | undefined;
    for (let seed = 1; seed < 100 && !generated; seed++) {
      const result = bank.draw({ type: 'math', difficulty: 1, category: 'arithmetic', seen: new Set() }, new Rng(seed));
      if (result?.problem.generated) generated = result.problem;
    }
    expect(generated).toBeDefined();
    const again = bank.get(generated!.id);
    expect(again?.statement).toBe(generated!.statement);
    expect(again?.answer).toBe(generated!.answer);
  });

  it('draws every available type when the type is random', () => {
    const types = new Set<string>();
    for (let seed = 1; seed < 200; seed++) {
      const result = bank.draw({ type: 'random', difficulty: 5, category: null, seen: new Set() }, new Rng(seed));
      if (result) types.add(result.problem.type);
    }
    expect(types).toEqual(new Set(['math', 'cs']));
  });
});
