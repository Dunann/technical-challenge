// Tests for the problem generators. The trickier generators are checked by reading the
// generated statement back (matrix, graph, grid, code, numbers) and solving it again with
// separate code, so a mismatch between statement and answer is caught.

import { generatorWeight } from '../lib/bank';
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '../lib/answer';
import { Rng } from '../lib/rng';
import { CATEGORIES } from '../lib/types';
import { ARITHMETIC_GENERATORS } from './arithmetic';
import { COUNTING_GENERATORS, diceSumProbability, latticePathsBlocked, wordArrangements } from './counting';
import { CS_ALGORITHM_GENERATORS, dijkstraShortestPath, gridShortestPath, hashTableProbing } from './cs-algorithms';
import { CS_BITS_GENERATORS } from './cs-bits';
import { CS_TRACING_GENERATORS, postfixEvaluation, pythonOutputTrace } from './cs-tracing';
import { GENERATORS } from './index';
import { determinantGenerator, integerEigenvalues, LINEAR_ALGEBRA_GENERATORS } from './linear-algebra';
import { factorialTrailingZeros, inclusionExclusionMultiples, lastDigitsOfPower, modularInverseGenerator, NUMBER_THEORY_GENERATORS } from './number-theory';
import { PROBABILITY_GENERATORS } from './probability';
import type { GeneratedProblem, ProblemGenerator } from './types';

const BASE_GENERATORS: ProblemGenerator[] = [
  ...ARITHMETIC_GENERATORS,
  ...NUMBER_THEORY_GENERATORS,
  ...COUNTING_GENERATORS,
  ...LINEAR_ALGEBRA_GENERATORS,
  ...PROBABILITY_GENERATORS,
  ...CS_BITS_GENERATORS,
  ...CS_TRACING_GENERATORS,
  ...CS_ALGORITHM_GENERATORS,
];

/** Problems from a generator at one level, for seeds 1..count. */
function samples(generator: ProblemGenerator, level: number, count = 40): GeneratedProblem[] {
  return Array.from({ length: count }, (_, i) => generator.generate(new Rng(1_000_003 * (i + 1) + level), level));
}

/** Parse a number written for KaTeX, e.g. "12{,}345" or "-7". */
const texInt = (s: string) => Number(s.replace(/\{,\}/g, '').replace(/,/g, ''));

const codeBlocks = (text: string, language: string) => [...text.matchAll(new RegExp('```' + language + '\\n([\\s\\S]*?)\\n```', 'g'))].map((x) => x[1]);

function parseMatrix(statement: string): number[][] {
  const body = /A = \\begin\{pmatrix\} (.*?) \\end\{pmatrix\}/.exec(statement)![1];
  return body.split(' \\\\ ').map((row) => row.split(' & ').map(texInt));
}

/** Exact determinant by fraction-free (Bareiss) elimination; independent of the generator's cofactor expansion. */
function bareissDeterminant(matrix: number[][]): bigint {
  const a = matrix.map((row) => row.map(BigInt));
  const n = a.length;
  let sign = 1n;
  let previous = 1n;
  for (let k = 0; k < n - 1; k++) {
    if (a[k][k] === 0n) {
      const swap = a.findIndex((row, i) => i > k && row[k] !== 0n);
      if (swap < 0) return 0n;
      [a[k], a[swap]] = [a[swap], a[k]];
      sign = -sign;
    }
    for (let i = k + 1; i < n; i++) {
      for (let j = k + 1; j < n; j++) a[i][j] = (a[i][j] * a[k][k] - a[i][k] * a[k][j]) / previous;
    }
    previous = a[k][k];
  }
  return sign * a[n - 1][n - 1];
}

function bigPowMod(base: bigint, exponent: bigint, modulus: bigint): bigint {
  let result = 1n;
  let b = base % modulus;
  for (let e = exponent; e > 0n; e /= 2n) {
    if (e % 2n === 1n) result = (result * b) % modulus;
    b = (b * b) % modulus;
  }
  return result;
}

// ---------- Registry ----------

describe('registry', () => {
  it('has unique kebab-case ids, valid categories and positive weights', () => {
    const ids = GENERATORS.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const g of GENERATORS) {
      expect(g.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(Object.keys(CATEGORIES[g.type])).toContain(g.category);
      for (const level of g.difficulties) expect(generatorWeight(g, level)).toBeGreaterThan(0);
    }
  });

  it('registers every level of every generator exactly once', () => {
    for (const base of BASE_GENERATORS) {
      const entries = GENERATORS.filter((g) => g.id === base.id || g.id.startsWith(`${base.id}-l`));
      const levels = entries.flatMap((g) => g.difficulties).sort((x, y) => x - y);
      expect(levels, base.id).toEqual([...base.difficulties].sort((x, y) => x - y));
    }
  });

  it('gives generated problems the intended share of draws', () => {
    const handWritten: Record<'math' | 'cs', Record<number, number>> = { math: { 1: 12, 2: 25, 3: 30, 4: 30 }, cs: { 1: 12, 2: 20, 3: 25 } };
    const targets: Record<'math' | 'cs', Record<number, [number, number]>> = {
      math: { 1: [0.4, 0.5], 2: [0.2, 0.3], 3: [0.1, 0.15], 4: [0.1, 0.15] },
      cs: { 1: [0.3, 0.4], 2: [0.15, 0.25], 3: [0.08, 0.13] },
    };
    for (const type of ['math', 'cs'] as const) {
      for (const [level, count] of Object.entries(handWritten[type])) {
        const weight = GENERATORS.filter((g) => g.type === type && g.difficulties.includes(Number(level))).reduce((acc, g) => acc + generatorWeight(g, Number(level)), 0);
        const share = weight / (weight + count);
        const [low, high] = targets[type][Number(level)];
        expect(share, `${type} level ${level}`).toBeGreaterThanOrEqual(low);
        expect(share, `${type} level ${level}`).toBeLessThanOrEqual(high);
      }
    }
  });
});

// ---------- Every generator ----------

describe('every generator', () => {
  for (const generator of BASE_GENERATORS) {
    it(`${generator.id} produces complete, checkable problems`, () => {
      for (const level of generator.difficulties) {
        for (const p of samples(generator, level, 30)) {
          expect(p.title.length).toBeLessThanOrEqual(60);
          expect(p.answer).toBeTruthy();
          expect(p.accept?.length).toBeGreaterThan(0);
          expect(p.hints?.length ?? 0).toBeGreaterThanOrEqual(1);
          expect(p.hints?.length ?? 0).toBeLessThanOrEqual(2);
          expect(p.solution).toBeTruthy();
          expect(p.time).toMatch(/^\d+ min$/);
          expect(p.tags?.length).toBeGreaterThan(0);
          for (const accepted of p.accept!) expect(checkAnswer(accepted, p)).toBe('correct');
          // A plain numeric answer, typed as shown, is accepted too.
          if (/^\$-?\d+\$$|^\$-?\\frac\{\d+\}\{\d+\}\$$/.test(p.answer!)) expect(checkAnswer(p.answer!, p)).toBe('correct');
          // No hint gives the answer away verbatim.
          for (const hint of p.hints ?? []) expect(hint.includes(`= ${p.accept![0]}.`)).toBe(false);
        }
      }
    });
  }
});

// ---------- Eigenvalues ----------

describe('integer-eigenvalues', () => {
  it('2 x 2: the answer is the pair of roots of the characteristic polynomial', () => {
    for (const p of samples(integerEigenvalues, 3, 60)) {
      const [[a, b], [c, d]] = parseMatrix(p.statement);
      const trace = a + d;
      const det = a * d - b * c;
      const root = Math.sqrt(trace * trace - 4 * det);
      expect(Number.isInteger(root)).toBe(true);
      const [l1, l2] = [(trace - root) / 2, (trace + root) / 2];
      expect(p.accept![0]).toBe(`${l1},${l2}`);
      expect(checkAnswer(`${l2}, ${l1}`, p)).toBe('correct');
      expect(checkAnswer(`${l1}, ${l2 + 1}`, p)).toBe('incorrect');
    }
  });

  it('level 4: 3 x 3 eigenvalues make A - lambda I singular, and A^n entries match a direct power', () => {
    for (const p of samples(integerEigenvalues, 4, 60)) {
      const a = parseMatrix(p.statement);
      if (a.length === 3) {
        const values = p.accept![0].split(',').map(Number);
        expect(new Set(values).size).toBe(3);
        for (const lambda of values) {
          const shifted = a.map((row, i) => row.map((x, j) => (i === j ? x - lambda : x)));
          expect(bareissDeterminant(shifted)).toBe(0n);
        }
        expect(values.reduce((x, y) => x + y, 0)).toBe(a[0][0] + a[1][1] + a[2][2]);
      } else {
        const n = Number(/A\^\{(\d+)\}/.exec(p.statement)![1]);
        let power = [
          [1n, 0n],
          [0n, 1n],
        ];
        const big = a.map((row) => row.map(BigInt));
        for (let k = 0; k < n; k++) {
          power = [
            [power[0][0] * big[0][0] + power[0][1] * big[1][0], power[0][0] * big[0][1] + power[0][1] * big[1][1]],
            [power[1][0] * big[0][0] + power[1][1] * big[1][0], power[1][0] * big[0][1] + power[1][1] * big[1][1]],
          ];
        }
        expect(p.accept![0]).toBe(power[0][1].toString());
      }
    }
  });
});

describe('determinant', () => {
  it('matches Bareiss elimination', () => {
    for (const level of [2, 3, 4]) {
      for (const p of samples(determinantGenerator, level)) {
        expect(p.accept![0]).toBe(bareissDeterminant(parseMatrix(p.statement)).toString());
      }
    }
  });
});

// ---------- Dijkstra ----------

describe('dijkstra-shortest-path', () => {
  it('matches Bellman-Ford on the printed edge list', () => {
    for (const level of [2, 3]) {
      for (const p of samples(dijkstraShortestPath, level, 60)) {
        const edges = codeBlocks(p.statement, 'text')[0]
          .split('\n')
          .map((line) => {
            const [, a, b, w] = /^([A-Z]) - ([A-Z])\s+(\d+)$/.exec(line)!;
            return { a, b, w: Number(w) };
          });
        const target = /from A to ([A-Z])\?/.exec(p.statement)![1];
        const dist = new Map<string, number>([['A', 0]]);
        for (let round = 0; round < 20; round++) {
          for (const { a, b, w } of edges) {
            for (const [x, y] of [[a, b], [b, a]]) {
              const dx = dist.get(x);
              if (dx !== undefined && dx + w < (dist.get(y) ?? Infinity)) dist.set(y, dx + w);
            }
          }
        }
        expect(p.accept![0]).toBe(String(dist.get(target)));
      }
    }
  });
});

// ---------- BFS on a grid ----------

describe('grid-bfs-shortest-path', () => {
  it('matches distances found by repeated relaxation, and a path always exists', () => {
    for (const level of [2, 3]) {
      for (const p of samples(gridShortestPath, level, 60)) {
        const grid = codeBlocks(p.statement, 'text')[0].split('\n').map((row) => row.split(' '));
        const cells = grid.flatMap((row, r) => row.map((ch, c) => ({ ch, r, c })));
        expect(cells.filter((x) => x.ch === 'S')).toHaveLength(1);
        expect(cells.filter((x) => x.ch === 'E')).toHaveLength(1);
        const s = cells.find((x) => x.ch === 'S')!;
        const e = cells.find((x) => x.ch === 'E')!;
        const dist = grid.map((row) => row.map(() => Infinity));
        dist[s.r][s.c] = 0;
        for (let changed = true; changed; ) {
          changed = false;
          for (const { ch, r, c } of cells) {
            if (ch === '#') continue;
            for (const [nr, nc] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
              if (grid[nr]?.[nc] !== undefined && dist[nr][nc] + 1 < dist[r][c]) {
                dist[r][c] = dist[nr][nc] + 1;
                changed = true;
              }
            }
          }
        }
        expect(Number.isFinite(dist[e.r][e.c])).toBe(true);
        expect(p.accept![0]).toBe(String(dist[e.r][e.c]));
        expect(dist[e.r][e.c]).toBeGreaterThanOrEqual(Math.abs(e.r - s.r) + Math.abs(e.c - s.c));
      }
    }
  });
});

// ---------- Snippet tracing ----------

const floorDiv = (a: number, b: number) => Math.floor(a / b);
const floorMod = (a: number, b: number) => a - b * Math.floor(a / b);

/** Recompute the output of a generated Python snippet, recognizing each template by its shape. */
function traceSnippet(code: string): string | null {
  let mt: RegExpExecArray | null;
  if ((mt = /^total = 0\nfor i in range\((\d+), (\d+)\):\n {4}if i % (\d+) == (\d+):\n {8}total \+= i\nprint\(total\)$/.exec(code))) {
    const [a, b, mod, r] = mt.slice(1).map(Number);
    let total = 0;
    for (let i = a; i < b; i++) if (i % mod === r) total += i;
    return String(total);
  }
  if ((mt = /^n = (\d+)\ns = 0\nwhile n > 0:/.exec(code))) {
    return String(mt[1].split('').reduce((acc, d) => acc + Number(d), 0));
  }
  if ((mt = /^n = (\d+)\nr = 0\nwhile n > 0:/.exec(code))) {
    return String(Number(mt[1].split('').reverse().join('')));
  }
  if ((mt = /^xs = \[([\d, ]+)\]\nxs\.append\((\d+)\)\nxs\[(\d+)\] = xs\[(\d+)\] \+ xs\[-1\]\nprint\(xs\[(\d+):(\d+)\]\)$/.exec(code))) {
    const xs = mt[1].split(', ').map(Number);
    const [v, i, j, start, stop] = mt.slice(2).map(Number);
    xs.push(v);
    xs[i] = xs[j] + xs[xs.length - 1];
    return `[${xs.slice(start, stop).join(', ')}]`;
  }
  if ((mt = /^a, b = 0, 1\nfor _ in range\((\d+)\):\n {4}a, b = b, a \+ b\nprint\(a\)$/.exec(code))) {
    const fib = [0, 1];
    for (let k = 2; k <= Number(mt[1]); k++) fib.push(fib[k - 1] + fib[k - 2]);
    return String(fib[Number(mt[1])]);
  }
  if ((mt = /^count = 0\nfor i in range\((\d+)\):\n {4}for j in range\(i \+ 1, \d+\):\n {8}if \(i \+ j\) % (\d+) == 0:/.exec(code))) {
    const [n, k] = mt.slice(1).map(Number);
    let count = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if ((i + j) % k === 0) count++;
    return String(count);
  }
  if ((mt = /return n \+ (\d+)\n {4}return f\(n - 1\) \+ (\d+) \* f\(n - 2\)\n\nprint\(f\((\d+)\)\)$/.exec(code))) {
    const [c, a, top] = mt.slice(1).map(Number);
    const f = (n: number): number => (n <= 1 ? n + c : f(n - 1) + a * f(n - 2));
    return String(f(top));
  }
  if ((mt = /^n = (\d+)\nsteps = 0\n/.exec(code))) {
    let n = Number(mt[1]);
    let steps = 0;
    while (n !== 1) {
      n = n % 2 === 0 ? n / 2 : 3 * n + 1;
      steps++;
    }
    return String(steps);
  }
  if ((mt = /^s = "(\w+)"\nt = ""\nfor i, ch in enumerate\(s\):/.exec(code))) {
    const chars = mt[1].split('');
    const front = chars.filter((_, i) => i % 2 === 0).reverse();
    const back = chars.filter((_, i) => i % 2 === 1);
    return [...front, ...back].join('');
  }
  if ((mt = /^text = "(\w+)"\ncounts = \{\}/.exec(code))) {
    const letters = mt[1].split('');
    const distinct = new Set(letters);
    const most = Math.max(...[...distinct].map((ch) => letters.filter((x) => x === ch).length));
    return `${distinct.size} ${most}`;
  }
  if ((mt = /^a = \[(\d+), (\d+), (\d+)\]\nb = a\nc = a\[:\]\nb\.append\((\d+)\)\nc\.append\((\d+)\)\na\[0\] = (\d+)\nprint\(sum\(a\), sum\(c\)\)$/.exec(code))) {
    const [x, y, z, p, q, r] = mt.slice(1).map(Number);
    return `${r + y + z + p} ${x + y + z + q}`;
  }
  if ((mt = /^x = (-\d+)\nprint\(x \/\/ (\d+), x % \2, -x \/\/ \2, x % -\2\)$/.exec(code))) {
    const [x, a] = [Number(mt[1]), Number(mt[2])];
    return [floorDiv(x, a), floorMod(x, a), floorDiv(-x, a), floorMod(x, -a)].join(' ');
  }
  if ((mt = /^total = 0\nfor i in range\(1, (\d+)\):\n {4}if i % (\d+) == 0:\n {8}continue\n {4}if total > (\d+):\n {8}break\n {4}total \+= i\nprint\(total\)$/.exec(code))) {
    const [n, a, limit] = mt.slice(1).map(Number);
    let total = 0;
    for (let i = 1; i < n && !(i % a !== 0 && total > limit); i++) if (i % a !== 0) total += i;
    return String(total);
  }
  if ((mt = /^xs = \[x \* x % (\d+) for x in range\(1, (\d+)\) if x % 2 == 1\]\nprint\(len\(set\(xs\)\), max\(xs\)\)$/.exec(code))) {
    const [mod, n] = mt.slice(1).map(Number);
    const xs: number[] = [];
    for (let x = 1; x < n; x += 2) xs.push((x * x) % mod);
    return `${new Set(xs).size} ${Math.max(...xs)}`;
  }
  if ((mt = /print\(g\((\d+), (\d+)\)\)$/.exec(code))) {
    const g = (a: number, b: number): [number, number] => {
      if (b === 0) return [a, 0];
      const [d, k] = g(b, a % b);
      return [d, k + 1];
    };
    const [d, k] = g(Number(mt[1]), Number(mt[2]));
    return `(${d}, ${k})`;
  }
  return null;
}

describe('python-output-trace', () => {
  it('matches an independent trace of every template', () => {
    for (const level of [1, 2, 3]) {
      for (const p of samples(pythonOutputTrace, level, 120)) {
        const code = codeBlocks(p.statement, 'python')[0];
        const output = traceSnippet(code);
        expect(output, `unrecognized snippet:\n${code}`).not.toBeNull();
        expect(p.accept![0]).toBe(output);
      }
    }
  });
});

describe('postfix-evaluation', () => {
  it('matches a fresh stack evaluation of the printed tokens', () => {
    for (const level of [1, 2, 3]) {
      for (const p of samples(postfixEvaluation, level, 60)) {
        const tokens = codeBlocks(p.statement, 'text')[0].split(' ');
        const stack: number[] = [];
        for (const token of tokens) {
          if (/^\d+$/.test(token)) stack.push(Number(token));
          else {
            const right = stack.pop()!;
            const left = stack.pop()!;
            if (token === '/') expect(left % right === 0).toBe(true);
            stack.push(token === '+' ? left + right : token === '-' ? left - right : token === '*' ? left * right : left / right);
          }
        }
        expect(stack).toHaveLength(1);
        expect(p.accept![0]).toBe(String(stack[0]));
      }
    }
  });
});

// ---------- Inclusion-exclusion ----------

describe('inclusion-exclusion-multiples', () => {
  it('matches a brute-force count of the stated condition', () => {
    for (const level of [2, 3, 4]) {
      for (const p of samples(inclusionExclusionMultiples, level, 60)) {
        const n = texInt(/from \$1\$ to \$([\d{},]+)\$/.exec(p.statement)![1]);
        const numbers = [...p.statement.matchAll(/\$(\d+)\$/g)].map((x) => Number(x[1])).filter((x) => x !== 1 && x !== n);
        let count = 0;
        if (p.title === 'Multiples of One or the Other') {
          const [a, b] = numbers;
          for (let k = 1; k <= n; k++) if (k % a === 0 || k % b === 0) count++;
        } else if (p.title === 'Divisible by Exactly One') {
          const [a, b, c] = numbers;
          for (let k = 1; k <= n; k++) if ([a, b, c].filter((d) => k % d === 0).length === 1) count++;
        } else {
          const [a, b, c] = numbers;
          for (let k = 1; k <= n; k++) if ((k % a === 0 || k % b === 0) && k % c !== 0) count++;
        }
        expect(p.accept![0], p.statement).toBe(String(count));
        expect(p.solution).toContain(`= ${count}`);
      }
    }
  });
});

// ---------- Other number theory and counting checks ----------

describe('number theory', () => {
  it('last digits match a direct modular power', () => {
    for (const level of [2, 3, 4]) {
      for (const p of samples(lastDigitsOfPower, level)) {
        const tower = /\$(\d+)\^\{(\d+)\^\{(\d+)\}\}\$/.exec(p.statement);
        const plain = /\$(\d+)\^\{([\d{},]+)\}\$/.exec(p.statement)!;
        const [a, e] = tower ? [BigInt(tower[1]), BigInt(tower[2]) ** BigInt(tower[3])] : [BigInt(plain[1]), BigInt(texInt(plain[2]))];
        const modulus = level === 2 ? 10n : 100n;
        expect(Number(p.accept![0])).toBe(Number(bigPowMod(a, e, modulus)));
      }
    }
  });

  it('factorial zeros match the digits of n!', () => {
    const factorial = (n: number) => {
      let f = 1n;
      for (let i = 2n; i <= BigInt(n); i++) f *= i;
      return f;
    };
    const trailing = (x: bigint, base: bigint) => {
      let count = 0;
      while (x % base === 0n) {
        x /= base;
        count++;
      }
      return count;
    };
    for (const level of [2, 3, 4]) {
      for (const p of samples(factorialTrailingZeros, level, 25)) {
        const answer = Number(p.accept![0]);
        if (p.title === 'Trailing Zeros of a Factorial') {
          const n = texInt(/\$([\d{},]+)!\$/.exec(p.statement)![1]);
          expect(answer).toBe(trailing(factorial(n), 10n));
        } else if (p.title === 'Prime Power Dividing a Factorial') {
          const [, prime, n] = /\$(\d+)\^k\$ divides \$(\d+)!\$/.exec(p.statement)!;
          expect(answer).toBe(trailing(factorial(Number(n)), BigInt(prime)));
        } else if (p.title === 'Trailing Zeros in Another Base') {
          const [, n, base] = /When \$(\d+)!\$ is written in base \$(\d+)\$/.exec(p.statement)!;
          expect(answer).toBe(trailing(factorial(Number(n)), BigInt(base)));
        } else {
          const k = Number(/exactly \$(\d+)\$ zeros/.exec(p.statement)![1]);
          expect(trailing(factorial(answer), 10n)).toBe(k);
          expect(trailing(factorial(answer - 1), 10n)).toBeLessThan(k);
        }
      }
    }
  });

  it('modular inverses and linear congruences check out', () => {
    for (const level of [3, 4]) {
      for (const p of samples(modularInverseGenerator, level)) {
        const [, a, b, mod] = /\$(\d+)x \\equiv (\d+) \\pmod\{(\d+)\}\$/.exec(p.statement)!.map(Number);
        const x = Number(p.accept![0]);
        expect(x).toBeGreaterThanOrEqual(0);
        expect(x).toBeLessThan(mod);
        expect((a * x) % mod).toBe(b % mod);
      }
    }
  });
});

describe('counting', () => {
  it('lattice paths match a recursive count', () => {
    for (const level of [2, 3, 4]) {
      for (const p of samples(latticePathsBlocked, level)) {
        const [w, h] = /to \$\((\d+), (\d+)\)\$ is a sequence/.exec(p.statement)!.slice(1).map(Number);
        const points = [...p.statement.matchAll(/point \$\((\d+), (\d+)\)\$|neither \$\((\d+), (\d+)\)\$ nor \$\((\d+), (\d+)\)\$/g)].flatMap((x) =>
          x[1] !== undefined ? [[Number(x[1]), Number(x[2])]] : [[Number(x[3]), Number(x[4])], [Number(x[5]), Number(x[6])]],
        );
        const through = p.title === 'Lattice Paths Through a Point';
        const memo = new Map<string, number>();
        const paths = (x: number, y: number, required: boolean): number => {
          if (x > w || y > h) return 0;
          const onPoint = points.some(([px, py]) => px === x && py === y);
          if (onPoint && !through) return 0;
          const done = required || (through && onPoint);
          if (x === w && y === h) return through ? (done ? 1 : 0) : 1;
          const key = `${x},${y},${done}`;
          if (!memo.has(key)) memo.set(key, paths(x + 1, y, done) + paths(x, y + 1, done));
          return memo.get(key)!;
        };
        expect(p.accept![0], p.statement).toBe(String(paths(0, 0, false)));
      }
    }
  });

  it('dice probabilities match enumeration of all outcomes', () => {
    for (const level of [2, 3, 4]) {
      for (const p of samples(diceSumProbability, level)) {
        const dice = /Two fair/.test(p.statement) ? 2 : /Three fair/.test(p.statement) ? 3 : 4;
        let outcomes: number[][] = [[]];
        for (let i = 0; i < dice; i++) outcomes = outcomes.flatMap((o) => [1, 2, 3, 4, 5, 6].map((f) => [...o, f]));
        const total = (o: number[]) => o.reduce((x, y) => x + y, 0);
        let event: (o: number[]) => boolean;
        const value = Number(/(?:sum is|at least|exactly) (\d+)/.exec(p.statement)?.[1]);
        if (/largest number rolled is exactly/.test(p.statement)) event = (o) => Math.max(...o) === value;
        else if (/sum is at least/.test(p.statement)) event = (o) => total(o) >= value;
        else if (/a prime number/.test(p.statement)) event = (o) => [2, 3, 5, 7, 11].includes(total(o));
        else if (/a multiple of 3/.test(p.statement)) event = (o) => total(o) % 3 === 0;
        else if (/a multiple of 4/.test(p.statement)) event = (o) => total(o) % 4 === 0;
        else if (/a perfect square/.test(p.statement)) event = (o) => [4, 9].includes(total(o));
        else event = (o) => total(o) === value;
        const favorable = outcomes.filter(event).length;
        expect(checkAnswer(`${favorable}/${outcomes.length}`, p), p.statement).toBe('correct');
      }
    }
  });

  it('word arrangements match enumeration of distinct permutations', () => {
    const permutations = (letters: string[]): string[] => {
      if (letters.length <= 1) return [letters.join('')];
      const out: string[] = [];
      for (const ch of new Set(letters)) {
        const rest = [...letters];
        rest.splice(rest.indexOf(ch), 1);
        for (const tail of permutations(rest)) out.push(ch + tail);
      }
      return out;
    };
    for (const level of [2, 3]) {
      for (const p of samples(wordArrangements, level, 12)) {
        const word = /letters of (?:the word )?([A-Z]+)/.exec(p.statement)![1];
        let all = permutations(word.split(''));
        const letter = /two ([A-Z])'s|all \d+ ([A-Z])'s|end with ([A-Z])\?/.exec(p.statement);
        const ch = letter ? letter[1] ?? letter[2] ?? letter[3] : '';
        if (p.title === 'Arrangements With the Vowels Together') all = all.filter((s) => /^[^AEIOU]*[AEIOU]+[^AEIOU]*$/.test(s));
        if (p.title === 'Arrangements With No Two Letters Adjacent') all = all.filter((s) => !s.includes(ch + ch));
        if (p.title === 'Arrangements With Repeated Letters Together') all = all.filter((s) => new RegExp(`^[^${ch}]*${ch}+[^${ch}]*$`).test(s));
        if (p.title === 'Arrangements With Fixed Ends') all = all.filter((s) => s.startsWith(ch) && s.endsWith(ch));
        expect(p.accept![0], p.statement).toBe(String(all.length));
      }
    }
  });
});

// ---------- Arithmetic: evaluate the printed expression ----------

/** Turn the TeX of a simple arithmetic expression into JavaScript. */
function texToJs(tex: string): string {
  let s = tex.replace(/\{,\}/g, '').replace(/\\big|\\left|\\right/g, '');
  for (let i = 0; i < 3; i++) s = s.replace(/\^\{([^{}]*)\}/g, '**($1)');
  s = s.replace(/\^(\d)/g, '**$1');
  for (let i = 0; i < 3; i++) s = s.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))');
  return s.replace(/\\times/g, '*').replace(/\\div/g, '/').replace(/\[/g, '(').replace(/\]/g, ')');
}

const fractionValue = (s: string) => (s.includes('/') ? Number(s.split('/')[0]) / Number(s.split('/')[1]) : Number(s));

describe('arithmetic', () => {
  const generators = ARITHMETIC_GENERATORS.filter((g) => ['mental-multiplication', 'squares-near-base', 'powers', 'order-of-operations', 'fraction-arithmetic', 'exact-division'].includes(g.id));
  for (const generator of generators) {
    it(`${generator.id}: the answer equals the printed expression`, () => {
      for (const level of generator.difficulties) {
        for (const p of samples(generator, level)) {
          const display = /\$\$\n([\s\S]*?)\n\$\$/.exec(p.statement)?.[1];
          const tex = display ?? /\$([^$]+)\$/.exec(p.statement)![1];
          const value = Function(`return ${texToJs(tex)}`)() as number;
          const expected = fractionValue(p.accept![0]);
          expect(Math.abs(value - expected), `${tex} -> ${texToJs(tex)}`).toBeLessThanOrEqual(1e-9 * Math.max(1, Math.abs(value)));
        }
      }
    });
  }
});

describe('matrix-rank', () => {
  it('matches the size of the largest nonzero minor', () => {
    const combinations = (n: number, k: number): number[][] =>
      k === 0 ? [[]] : Array.from({ length: n }, (_, i) => i).flatMap((i) => combinations(n, k - 1).filter((c) => c.every((x) => x > i)).map((c) => [i, ...c]));
    const matrixRank = LINEAR_ALGEBRA_GENERATORS.find((g) => g.id === 'matrix-rank')!;
    for (const level of [2, 3, 4]) {
      for (const p of samples(matrixRank, level, 30)) {
        const a = parseMatrix(p.statement);
        let rank = 0;
        for (let k = 1; k <= Math.min(a.length, a[0].length); k++) {
          const nonzero = combinations(a.length, k).some((rows) => combinations(a[0].length, k).some((cols) => bareissDeterminant(rows.map((r) => cols.map((c) => a[r][c]))) !== 0n));
          if (nonzero) rank = k;
        }
        const expected = p.title === 'Dimension of a Null Space' ? a[0].length - rank : rank;
        expect(p.accept![0]).toBe(String(expected));
      }
    }
  });
});

describe('divisor-count', () => {
  it('matches a brute-force list of divisors', () => {
    const divisorCount = NUMBER_THEORY_GENERATORS.find((g) => g.id === 'divisor-count')!;
    for (const level of [2, 3]) {
      for (const p of samples(divisorCount, level)) {
        const n = texInt(/(?:does|of) \$([\d{},]+)(?:\^2)?\$/.exec(p.statement)![1]);
        const target = /\^2\$ have/.test(p.statement) ? BigInt(n) * BigInt(n) : BigInt(n);
        const all: bigint[] = [];
        for (let d = 1n; d * d <= target; d++) {
          if (target % d === 0n) {
            all.push(d);
            if (d * d !== target) all.push(target / d);
          }
        }
        const k = /multiples of \$(\d+)\$/.exec(p.statement);
        let expected: bigint;
        if (p.title === 'Perfect Square Divisors') expected = BigInt(all.filter((d) => Number.isInteger(Math.sqrt(Number(d)))).length);
        else if (p.title === 'Even Divisors') expected = BigInt(all.filter((d) => d % 2n === 0n).length);
        else if (p.title === 'Sum of Divisors') expected = all.reduce((x, y) => x + y, 0n);
        else if (k) expected = BigInt(all.filter((d) => d % BigInt(k[1]) === 0n).length);
        else expected = BigInt(all.length);
        expect(p.accept![0], p.statement).toBe(expected.toString());
      }
    }
  });
});

describe('base-conversion', () => {
  it('matches the built-in base conversion', () => {
    const baseConversion = NUMBER_THEORY_GENERATORS.find((g) => g.id === 'base-conversion')!;
    for (const level of [2, 3]) {
      for (const p of samples(baseConversion, level)) {
        let mt: RegExpExecArray | null;
        let expected: string;
        if ((mt = /decimal number \$([\d{},]+)\$ in base \$(\d)\$/.exec(p.statement))) expected = texInt(mt[1]).toString(Number(mt[2]));
        else if ((mt = /Write \$(\d+)_\{(\d)\}\$ as a decimal number/.exec(p.statement))) expected = String(parseInt(mt[1], Number(mt[2])));
        else if ((mt = /Write \$(\d+)_\{(\d)\}\$ in base \$(\d)\$/.exec(p.statement))) expected = parseInt(mt[1], Number(mt[2])).toString(Number(mt[3]));
        else {
          mt = /Compute \$(\d+)_\{(\d)\} (\\times|\+) (\d+)_\{\d\}\$/.exec(p.statement)!;
          const base = Number(mt[2]);
          const [x, y] = [parseInt(mt[1], base), parseInt(mt[4], base)];
          expected = (mt[3] === '+' ? x + y : x * y).toString(base);
        }
        expect(p.accept![0], p.statement).toBe(expected);
      }
    }
  });
});

describe('stars-and-bars', () => {
  it('matches a brute-force count of solutions', () => {
    const starsAndBars = COUNTING_GENERATORS.find((g) => g.id === 'stars-and-bars')!;
    for (const level of [2, 3, 4]) {
      for (const p of samples(starsAndBars, level, 30)) {
        const candies = /(\d+) identical candies be given to (\d+) children/.exec(p.statement);
        const [n, k] = candies ? [Number(candies[1]), Number(candies[2])] : [Number(/= (\d+)\$/.exec(p.statement)![1]), Number(/ordered (\d+)-tuples/.exec(p.statement)![1])];
        const lows = Array.from({ length: k }, (_, i) => Number(new RegExp(`x_${i + 1} \\\\ge (\\d+)`).exec(p.statement)?.[1] ?? 0));
        const upper = Number(/\\le x_i \\le (\d+)/.exec(p.statement)?.[1] ?? n);
        const count = (i: number, rest: number): number => {
          if (i === k) return rest === 0 ? 1 : 0;
          let total = 0;
          for (let x = lows[i]; x <= Math.min(upper, rest); x++) total += count(i + 1, rest - x);
          return total;
        };
        expect(p.accept![0], p.statement).toBe(String(count(0, n)));
      }
    }
  });
});

describe('hash-table-probing', () => {
  it('matches a fresh simulation of the stated probing rule', () => {
    for (const level of [2, 3]) {
      for (const p of samples(hashTableProbing, level, 60)) {
        const keys = /in the order ([\d, ]+) into/.exec(p.statement)![1].split(', ').map(Number);
        const size = Number(/\\ldots, (\d+)\$/.exec(p.statement)![1]) + 1;
        const step = /d\(k\) = (\d+) -/.exec(p.statement);
        const table = new Array<number | null>(size).fill(null);
        let slot = -1;
        for (const key of keys) {
          for (let i = 0; ; i++) {
            const offset = p.statement.includes('linear probing') ? i : p.statement.includes('quadratic') ? i * i : i * (Number(step![1]) - (key % Number(step![1])));
            slot = (key + offset) % size;
            if (table[slot] === null) break;
          }
          table[slot] = key;
        }
        expect(p.accept![0]).toBe(String(slot));
      }
    }
  });
});
