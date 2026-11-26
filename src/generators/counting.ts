// math / competition: counting and probability drills (lattice paths, stars and bars,
// word arrangements, dice sums, series).

import type { ProblemGenerator } from './types';
import {
  binom,
  display,
  factorial,
  frac,
  fracAnswer,
  fracTex,
  intAnswer,
  isPrime,
  m,
  minutes,
  mulF,
  powF,
  ratioTex,
  subF,
  texNumber,
} from './helpers';

const t = texNumber;

// ---------- Lattice paths around blocked points ----------

type Point = [number, number];

/** Number of up/right paths from (0, 0) to (width, height) that avoid every blocked point. */
export function countLatticePaths(width: number, height: number, blocked: Point[]): number {
  const ways: number[][] = [];
  for (let x = 0; x <= width; x++) {
    ways.push([]);
    for (let y = 0; y <= height; y++) {
      if (blocked.some(([bx, by]) => bx === x && by === y)) ways[x][y] = 0;
      else if (x === 0 && y === 0) ways[x][y] = 1;
      else ways[x][y] = (x > 0 ? ways[x - 1][y] : 0) + (y > 0 ? ways[x][y - 1] : 0);
    }
  }
  return ways[width][height];
}

/** Paths from p to q (q must be up and to the right of p). */
const pathsBetween = (p: Point, q: Point) => (q[0] >= p[0] && q[1] >= p[1] ? binom(q[0] - p[0] + q[1] - p[1], q[0] - p[0]) : 0);
const pathsTex = (p: Point, q: Point) => `\\binom{${q[0] - p[0] + q[1] - p[1]}}{${q[0] - p[0]}}`;
const pointTex = (p: Point) => `(${p[0]}, ${p[1]})`;

export const latticePathsBlocked: ProblemGenerator = {
  id: 'lattice-paths-blocked',
  type: 'math',
  category: 'competition',
  difficulties: [2, 3, 4],
  generate(rng, difficulty) {
    const [low, high] = difficulty === 2 ? [3, 5] : difficulty === 3 ? [4, 7] : [5, 8];
    const width = rng.int(low, high);
    const height = rng.int(low, high);
    const origin: Point = [0, 0];
    const end: Point = [width, height];
    const interior = (): Point => [rng.int(1, width - 1), rng.int(1, height - 1)];
    const total = pathsBetween(origin, end);
    const setup = `A lattice path from ${m('(0, 0)')} to ${m(pointTex(end))} is a sequence of unit steps, each one unit to the right or one unit up.`;
    const base = { tags: ['counting', 'lattice paths', 'binomial coefficients'], time: minutes(difficulty === 2 ? 4 : difficulty === 3 ? 6 : 10) };

    if (difficulty === 2 && rng.chance(0.5)) {
      const p = interior();
      const through = pathsBetween(origin, p) * pathsBetween(p, end);
      return {
        ...base,
        title: 'Lattice Paths Through a Point',
        statement: `${setup} How many such paths pass through the point ${m(pointTex(p))}?`,
        ...intAnswer(through),
        hints: ['Count the paths to the point and the paths from the point separately.'],
        solution: `A path to ${m(pointTex(p))} has ${m(String(p[0] + p[1]))} steps, ${m(String(p[0]))} of them to the right, and a path from there to the end has ${m(String(width - p[0] + height - p[1]))} steps. So the count is ${m(`${pathsTex(origin, p)} \\cdot ${pathsTex(p, end)} = ${pathsBetween(origin, p)} \\cdot ${pathsBetween(p, end)} = ${t(through)}`)}.`,
      };
    }

    if (difficulty <= 3) {
      const p = interior();
      const through = pathsBetween(origin, p) * pathsBetween(p, end);
      const answer = countLatticePaths(width, height, [p]);
      return {
        ...base,
        title: 'Lattice Paths Around a Blocked Point',
        statement: `${setup} How many such paths do not pass through the point ${m(pointTex(p))}?`,
        ...intAnswer(answer),
        hints: ['Count all paths, then subtract the paths through the blocked point.', 'A path through the point is a path to the point followed by a path from it.'],
        solution: `There are ${m(`${pathsTex(origin, end)} = ${t(total)}`)} paths in all. Of these, ${m(`${pathsTex(origin, p)} \\cdot ${pathsTex(p, end)} = ${pathsBetween(origin, p)} \\cdot ${pathsBetween(p, end)} = ${t(through)}`)} pass through ${m(pointTex(p))}. So ${m(`${t(total)} - ${t(through)} = ${t(answer)}`)} paths avoid it.`,
      };
    }

    // Level 4: two blocked points, at least sometimes on a common path.
    let p = interior();
    let q = interior();
    for (let attempt = 0; attempt < 1000; attempt++) {
      const comparable = (p[0] <= q[0] && p[1] <= q[1]) || (q[0] <= p[0] && q[1] <= p[1]);
      const distinct = p[0] !== q[0] || p[1] !== q[1];
      if (distinct && (comparable || rng.chance(0.3))) break;
      [p, q] = [interior(), interior()];
    }
    // Order so that p comes first when one point can be visited before the other.
    if (q[0] <= p[0] && q[1] <= p[1]) [p, q] = [q, p];
    const answer = countLatticePaths(width, height, [p, q]);
    const throughP = pathsBetween(origin, p) * pathsBetween(p, end);
    const throughQ = pathsBetween(origin, q) * pathsBetween(q, end);
    const both = pathsBetween(origin, p) * pathsBetween(p, q) * pathsBetween(q, end);
    const bothText =
      both > 0
        ? `Paths through both visit ${m(pointTex(p))} first: ${m(`${pathsTex(origin, p)} \\cdot ${pathsTex(p, q)} \\cdot ${pathsTex(q, end)} = ${t(both)}`)}.`
        : `No path passes through both points, since neither is up and to the right of the other.`;
    return {
      ...base,
      title: 'Lattice Paths Around Two Blocked Points',
      statement: `${setup} How many such paths pass through neither ${m(pointTex(p))} nor ${m(pointTex(q))}?`,
      ...intAnswer(answer),
      hints: ['Use inclusion-exclusion on the paths through each blocked point.', 'Can a single path pass through both points?'],
      solution: `There are ${m(`${pathsTex(origin, end)} = ${t(total)}`)} paths in all. Through ${m(pointTex(p))}: ${m(`${pathsTex(origin, p)} \\cdot ${pathsTex(p, end)} = ${t(throughP)}`)}. Through ${m(pointTex(q))}: ${m(`${pathsTex(origin, q)} \\cdot ${pathsTex(q, end)} = ${t(throughQ)}`)}. ${bothText} By inclusion-exclusion, ${m(`${t(total)} - ${t(throughP)} - ${t(throughQ)} + ${t(both)} = ${t(answer)}`)}.`,
    };
  },
};

// ---------- Stars and bars ----------

/** Number of integer solutions of x_1 + ... + x_k = n with low_i <= x_i <= high_i (by dynamic programming). */
export function countBoundedSolutions(n: number, lows: number[], highs: number[]): number {
  let ways = new Array(n + 1).fill(0);
  ways[0] = 1;
  lows.forEach((low, i) => {
    const next = new Array(n + 1).fill(0);
    for (let s = 0; s <= n; s++) {
      if (ways[s] === 0) continue;
      for (let x = low; x <= highs[i] && s + x <= n; x++) next[s + x] += ways[s];
    }
    ways = next;
  });
  return ways[n];
}

export const starsAndBars: ProblemGenerator = {
  id: 'stars-and-bars',
  type: 'math',
  category: 'competition',
  difficulties: [2, 3, 4],
  generate(rng, difficulty) {
    const k = rng.int(3, difficulty === 4 ? 4 : 5);
    const vars = Array.from({ length: k }, (_, i) => `x_${i + 1}`).join(' + ');
    const base = { tags: ['counting', 'stars and bars'], time: minutes(difficulty === 2 ? 3 : difficulty === 3 ? 5 : 10) };

    if (difficulty === 2) {
      const n = rng.int(5, 15);
      const answer = countBoundedSolutions(n, new Array(k).fill(0), new Array(k).fill(n));
      const candies = rng.chance(0.5);
      return {
        ...base,
        title: candies ? 'Distributing Identical Candies' : 'Nonnegative Integer Solutions',
        statement: candies
          ? `In how many ways can ${n} identical candies be given to ${k} children? (A child may get no candy.)`
          : `How many ordered ${k}-tuples of nonnegative integers satisfy ${m(`${vars} = ${n}`)}?`,
        ...intAnswer(answer),
        hints: [`Line up ${n} stars and ${k - 1} bars; each arrangement is one distribution.`],
        solution: `Each solution corresponds to an arrangement of ${m(String(n))} stars and ${m(String(k - 1))} bars, so the count is ${m(`\\binom{${n + k - 1}}{${k - 1}} = ${t(answer)}`)}.`,
      };
    }

    if (difficulty === 3) {
      const lows = Array.from({ length: k }, () => rng.int(0, 3));
      if (!lows.some((l) => l > 0)) lows[0] = 2;
      const minimum = lows.reduce((a, b) => a + b, 0);
      const n = minimum + rng.int(5, 14);
      const answer = countBoundedSolutions(n, lows, new Array(k).fill(n));
      const conditions = lows.map((l, i) => `x_${i + 1} \\ge ${l}`).join(', \\ ');
      const shifted = n - minimum;
      return {
        ...base,
        title: 'Integer Solutions With Lower Bounds',
        statement: `How many ordered ${k}-tuples of integers satisfy ${m(`${vars} = ${n}`)} with ${m(conditions)}?`,
        ...intAnswer(answer),
        hints: [`Substitute ${m('y_i = x_i - (\\text{lower bound})')} to get nonnegative variables.`],
        solution: `With ${m('y_i = x_i - \\ell_i \\ge 0')}, the equation becomes ${m(`y_1 + \\cdots + y_${k} = ${n} - ${minimum} = ${shifted}`)}. By stars and bars the count is ${m(`\\binom{${shifted + k - 1}}{${k - 1}} = ${t(answer)}`)}.`,
      };
    }

    // Level 4: an upper bound on every variable, by inclusion-exclusion.
    const u = rng.int(3, 8);
    const n = rng.int(u + 2, k * u - 2);
    const answer = countBoundedSolutions(n, new Array(k).fill(0), new Array(k).fill(u));
    const terms: string[] = [];
    const values: number[] = [];
    for (let j = 0; j <= k && n - j * (u + 1) >= 0; j++) {
      const top = n - j * (u + 1) + k - 1;
      terms.push(`${j === 0 ? '' : j % 2 === 1 ? '- ' : '+ '}\\binom{${k}}{${j}}\\binom{${top}}{${k - 1}}`);
      values.push((j % 2 === 1 ? -1 : 1) * binom(k, j) * binom(top, k - 1));
    }
    return {
      ...base,
      title: 'Integer Solutions With Upper Bounds',
      statement: `How many ordered ${k}-tuples of integers satisfy ${m(`${vars} = ${n}`)} with ${m(`0 \\le x_i \\le ${u}`)} for every ${m('i')}?`,
      ...intAnswer(answer),
      hints: ['Count without the upper bound, then subtract the solutions where some variable exceeds it.', `If ${m(`x_i \\ge ${u + 1}`)}, substitute ${m(`x_i' = x_i - ${u + 1}`)}; use inclusion-exclusion over the set of violating variables.`],
      solution: `Let ${m('j')} variables be forced above ${m(String(u))}. Inclusion-exclusion gives\n\n${display(`${terms.join(' ')} = ${values.map((v, i) => (i === 0 ? t(v) : v < 0 ? `- ${t(-v)}` : `+ ${t(v)}`)).join(' ')} = ${t(answer)}`)}`,
    };
  },
};

// ---------- Word arrangements ----------

const WORDS_SHORT = ['BANANA', 'BALLOON', 'LETTER', 'COFFEE', 'TOMATO', 'PEPPER', 'MAMMAL', 'CANNON', 'ALABAMA', 'ADDRESS', 'SUCCESS', 'CALCULUS', 'PARALLEL', 'COMMITTEE', 'TENNESSEE', 'REFERENCE'];
const WORDS_LONG = ['STATISTICS', 'BOOKKEEPER', 'ASSESSMENT', 'MISSISSIPPI'];
const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

export function letterCounts(word: string): Map<string, number> {
  const counts = new Map<string, number>();
  for (const ch of word) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  return counts;
}

/** Number of distinct arrangements of a multiset with the given letter counts. */
export function multinomial(counts: number[]): number {
  const n = counts.reduce((a, b) => a + b, 0);
  return counts.reduce((acc, c) => acc / factorial(c), factorial(n));
}

function multinomialTex(counts: Map<string, number>): string {
  const n = [...counts.values()].reduce((a, b) => a + b, 0);
  const repeated = [...counts.entries()].filter(([, c]) => c > 1);
  if (repeated.length === 0) return `${n}!`;
  return `\\frac{${n}!}{${repeated.map(([, c]) => `${c}!`).join('\\,')}}`;
}

function describeCounts(counts: Map<string, number>): string {
  const repeated = [...counts.entries()].filter(([, c]) => c > 1).map(([ch, c]) => `${c} ${ch}'s`);
  return repeated.length ? repeated.join(', ') : 'all different';
}

export const wordArrangements: ProblemGenerator = {
  id: 'word-arrangements',
  type: 'math',
  category: 'competition',
  difficulties: [2, 3],
  generate(rng, difficulty) {
    const base = { tags: ['counting', 'permutations'], time: minutes(difficulty === 2 ? 3 : 6) };
    if (difficulty === 2) {
      const word = rng.pick(WORDS_SHORT);
      const counts = letterCounts(word);
      const answer = multinomial([...counts.values()]);
      return {
        ...base,
        title: 'Arrangements of a Word',
        statement: `How many distinct arrangements of the letters of the word ${word} are there?`,
        ...intAnswer(answer),
        hints: ['Divide the number of orderings of all the letters by the orderings of each repeated letter among themselves.'],
        solution: `${word} has ${m(String(word.length))} letters with ${describeCounts(counts)}, so the count is ${m(`${multinomialTex(counts)} = ${t(answer)}`)}.`,
      };
    }

    const variant = rng.pick(['vowels-together', 'not-adjacent', 'together', 'same-ends']);
    const words = [...WORDS_SHORT, ...WORDS_LONG];
    const counts = (w: string) => letterCounts(w);
    const repeatedLetters = (w: string) => [...counts(w).entries()].filter(([, c]) => c >= 2).map(([ch]) => ch);

    if (variant === 'vowels-together') {
      const candidates = words.filter((w) => {
        const v = [...w].filter((ch) => VOWELS.has(ch)).length;
        return v >= 3 && w.length - v >= 2;
      });
      const word = rng.pick(candidates);
      const vowelCounts = letterCounts([...word].filter((ch) => VOWELS.has(ch)).join(''));
      const consonantCounts = letterCounts([...word].filter((ch) => !VOWELS.has(ch)).join(''));
      const blockCounts = new Map(consonantCounts);
      blockCounts.set('[vowels]', 1);
      const outer = multinomial([...blockCounts.values()]);
      const inner = multinomial([...vowelCounts.values()]);
      return {
        ...base,
        title: 'Arrangements With the Vowels Together',
        statement: `How many distinct arrangements of the letters of ${word} have all the vowels next to each other? (The vowels are A, E, I, O and U.)`,
        ...intAnswer(outer * inner),
        hints: ['Glue the vowels into one block.', 'Count arrangements of the block with the consonants, then arrangements inside the block.'],
        solution: `Treat the vowels as one block. The consonants (${describeCounts(consonantCounts)}) and the block can be arranged in ${m(`${multinomialTex(blockCounts)} = ${t(outer)}`)} ways. Inside the block the vowels (${describeCounts(vowelCounts)}) can be arranged in ${m(`${multinomialTex(vowelCounts)} = ${t(inner)}`)} ways. The total is ${m(`${t(outer)} \\cdot ${t(inner)} = ${t(outer * inner)}`)}.`,
      };
    }

    if (variant === 'not-adjacent') {
      const word = rng.pick(words.filter((w) => repeatedLetters(w).some((ch) => 2 * counts(w).get(ch)! <= w.length + 1)));
      const letter = rng.pick(repeatedLetters(word).filter((ch) => 2 * counts(word).get(ch)! <= word.length + 1));
      const c = counts(word).get(letter)!;
      const others = letterCounts(word.split(letter).join(''));
      const arrangeOthers = multinomial([...others.values()]);
      const gaps = word.length - c + 1;
      const answer = arrangeOthers * binom(gaps, c);
      return {
        ...base,
        title: 'Arrangements With No Two Letters Adjacent',
        statement: `How many distinct arrangements of the letters of ${word} have no two ${letter}'s next to each other?`,
        ...intAnswer(answer),
        hints: [`Arrange the other letters first, then place the ${letter}'s in the gaps.`],
        solution: `Arrange the ${m(String(word.length - c))} letters other than ${letter} (${describeCounts(others)}): ${m(`${multinomialTex(others)} = ${t(arrangeOthers)}`)} ways. They leave ${m(String(gaps))} gaps (including both ends), and the ${m(String(c))} ${letter}'s go into distinct gaps: ${m(`\\binom{${gaps}}{${c}} = ${binom(gaps, c)}`)} ways. The total is ${m(`${t(arrangeOthers)} \\cdot ${binom(gaps, c)} = ${t(answer)}`)}.`,
      };
    }

    if (variant === 'together') {
      const word = rng.pick(words.filter((w) => repeatedLetters(w).some((ch) => counts(w).get(ch)! >= 3) || repeatedLetters(w).length >= 2));
      const letter = rng.pick(repeatedLetters(word));
      const c = counts(word).get(letter)!;
      const blockCounts = letterCounts(word.split(letter).join(''));
      blockCounts.set(`[${letter}]`, 1);
      const answer = multinomial([...blockCounts.values()]);
      return {
        ...base,
        title: 'Arrangements With Repeated Letters Together',
        statement: `How many distinct arrangements of the letters of ${word} have ${c === 2 ? `the two ${letter}'s next to each other` : `all ${c} ${letter}'s in one consecutive block`}?`,
        ...intAnswer(answer),
        hints: [`Glue the ${letter}'s into a single block; the block has only one internal arrangement.`],
        solution: `Gluing the ${letter}'s into one block leaves ${m(String(word.length - c + 1))} items to arrange, with ${describeCounts(blockCounts)}: ${m(`${multinomialTex(blockCounts)} = ${t(answer)}`)}.`,
      };
    }

    // Begins and ends with the same given letter.
    const word = rng.pick(words.filter((w) => repeatedLetters(w).length > 0));
    const letter = rng.pick(repeatedLetters(word));
    const middle = new Map(counts(word));
    middle.set(letter, middle.get(letter)! - 2);
    if (middle.get(letter) === 0) middle.delete(letter);
    const answer = multinomial([...middle.values()]);
    return {
      ...base,
      title: 'Arrangements With Fixed Ends',
      statement: `How many distinct arrangements of the letters of ${word} begin and end with ${letter}?`,
      ...intAnswer(answer),
      hints: [`Fix an ${letter} at each end and arrange the rest.`],
      solution: `With an ${letter} at each end, the middle ${m(String(word.length - 2))} letters (${describeCounts(middle)}) can be arranged in ${m(`${multinomialTex(middle)} = ${t(answer)}`)} ways.`,
    };
  },
};

// ---------- Dice sums ----------

/** Distribution of the sum of `count` fair dice with `sides` faces: ways[s] = number of outcomes with sum s. */
export function diceSumWays(count: number, sides = 6): number[] {
  let ways = [1];
  for (let i = 0; i < count; i++) {
    const next = new Array(ways.length + sides).fill(0);
    ways.forEach((w, s) => {
      for (let face = 1; face <= sides; face++) next[s + face] += w;
    });
    ways = next;
  }
  return ways;
}

export const diceSumProbability: ProblemGenerator = {
  id: 'dice-sum-probability',
  type: 'math',
  category: 'competition',
  difficulties: [2, 3, 4],
  generate(rng, difficulty) {
    const base = { tags: ['probability', 'dice', 'counting'], time: minutes(difficulty === 2 ? 3 : difficulty === 3 ? 6 : 10) };
    const listCounts = (ways: number[], sums: number[]) =>
      `${sums.map((s) => ways[s]).join(' + ')} = ${sums.reduce((acc, s) => acc + ways[s], 0)}`;

    if (difficulty === 2) {
      const ways = diceSumWays(2);
      const variant = rng.pick(['equals', 'at-least', 'property']);
      let sums: number[];
      let event: string;
      if (variant === 'equals') {
        const s = rng.int(3, 11);
        sums = [s];
        event = `the sum is ${s}`;
      } else if (variant === 'at-least') {
        const s = rng.int(8, 11);
        sums = Array.from({ length: 13 - s }, (_, i) => s + i);
        event = `the sum is at least ${s}`;
      } else {
        const [name, test] = rng.pick<[string, (n: number) => boolean]>([
          ['a prime number', isPrime],
          ['a multiple of 3', (n) => n % 3 === 0],
          ['a multiple of 4', (n) => n % 4 === 0],
          ['a perfect square', (n) => n === 4 || n === 9],
        ]);
        sums = Array.from({ length: 11 }, (_, i) => i + 2).filter(test);
        event = `the sum is ${name}`;
      }
      const favorable = sums.reduce((acc, s) => acc + ways[s], 0);
      const p = frac(favorable, 36);
      return {
        ...base,
        title: 'Probability With Two Dice',
        statement: `Two fair six-sided dice are rolled. What is the probability that ${event}? Give the answer as a fraction in lowest terms.`,
        ...fracAnswer(p),
        hints: [`There are ${m('36')} equally likely outcomes. A sum of ${m('s')} can be rolled in ${m('6 - |s - 7|')} ways.`],
        solution: `The favorable sums are ${m(sums.join(', '))}, rolled in ${m(sums.length > 1 ? listCounts(ways, sums) : String(favorable))} ways. So the probability is ${m(`${ratioTex(favorable, 36)}`)}.`,
      };
    }

    if (difficulty === 3) {
      const ways = diceSumWays(3);
      const s = rng.int(5, 16);
      const favorable = ways[s];
      const p = frac(favorable, 216);
      const terms = [0, 1, 2].filter((j) => s - 6 * j - 1 >= 2);
      const formula = terms.map((j) => `${j === 0 ? '' : j % 2 === 1 ? '- ' : '+ '}${j === 0 ? '' : `${binom(3, j)}`}\\binom{${s - 6 * j - 1}}{2}`).join(' ');
      return {
        ...base,
        title: 'Probability With Three Dice',
        statement: `Three fair six-sided dice are rolled. What is the probability that the sum is ${s}? Give the answer as a fraction in lowest terms.`,
        ...fracAnswer(p),
        hints: [`Count solutions of ${m(`a + b + c = ${s}`)} with ${m('1 \\le a, b, c \\le 6')}.`, 'Use stars and bars, then subtract the solutions where a die shows more than 6.'],
        solution: `The number of solutions of ${m(`a + b + c = ${s}`)} with ${m('1 \\le a, b, c \\le 6')} is ${m(`${formula} = ${favorable}`)} (stars and bars with inclusion-exclusion on the dice above 6). So the probability is ${m(`${ratioTex(favorable, 216)}`)}.`,
      };
    }

    const variant = rng.pick(['four-dice', 'max-of-three', 'three-at-least']);
    if (variant === 'four-dice') {
      const ways = diceSumWays(4);
      const s = rng.int(8, 20);
      const favorable = ways[s];
      const p = frac(favorable, 1296);
      const terms = [0, 1, 2, 3].filter((j) => s - 6 * j - 1 >= 3);
      const formula = terms.map((j) => `${j === 0 ? '' : j % 2 === 1 ? '- ' : '+ '}${j === 0 ? '' : `${binom(4, j)}`}\\binom{${s - 6 * j - 1}}{3}`).join(' ');
      return {
        ...base,
        title: 'Probability With Four Dice',
        statement: `Four fair six-sided dice are rolled. What is the probability that the sum is ${s}? Give the answer as a fraction in lowest terms.`,
        ...fracAnswer(p),
        hints: [`Count solutions of ${m(`a + b + c + d = ${s}`)} with every variable between ${m('1')} and ${m('6')}.`, 'Use stars and bars with inclusion-exclusion on the dice that exceed 6.'],
        solution: `By stars and bars with inclusion-exclusion, the number of outcomes is ${m(`${formula} = ${favorable}`)}. So the probability is ${m(`${ratioTex(favorable, 1296)}`)}.`,
      };
    }
    if (variant === 'max-of-three') {
      const k = rng.int(2, 6);
      let favorable = 0;
      for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) for (let c = 1; c <= 6; c++) if (Math.max(a, b, c) === k) favorable++;
      const p = frac(favorable, 216);
      return {
        ...base,
        title: 'Maximum of Three Dice',
        statement: `Three fair six-sided dice are rolled. What is the probability that the largest number rolled is exactly ${k}? Give the answer as a fraction in lowest terms.`,
        ...fracAnswer(p),
        hints: [`Count outcomes where every die is at most ${m(String(k))}.`, `Subtract those where every die is at most ${m(String(k - 1))}.`],
        solution: `The maximum is at most ${m(String(k))} in ${m(`${k}^3`)} outcomes and at most ${m(String(k - 1))} in ${m(`${k - 1}^3`)} outcomes. So it equals ${m(String(k))} in ${m(`${k ** 3} - ${(k - 1) ** 3} = ${favorable}`)} outcomes, and the probability is ${m(`${ratioTex(favorable, 216)}`)}.`,
      };
    }
    const ways = diceSumWays(3);
    const s = rng.int(12, 16);
    const sums = Array.from({ length: 19 - s }, (_, i) => s + i);
    const favorable = sums.reduce((acc, x) => acc + ways[x], 0);
    const p = frac(favorable, 216);
    return {
      ...base,
      title: 'Probability With Three Dice',
      statement: `Three fair six-sided dice are rolled. What is the probability that the sum is at least ${s}? Give the answer as a fraction in lowest terms.`,
      ...fracAnswer(p),
      hints: ['Replacing each die value x by 7 - x maps sum s to 21 - s.', `So the count for sum ${m('s')} equals the count for sum ${m('21 - s')}, which is easier to find with stars and bars.`],
      solution: `By the symmetry ${m('x \\mapsto 7 - x')}, the number of outcomes with sum ${m('s')} equals the number with sum ${m('21 - s')}, which is ${m('\\binom{20 - s}{2}')} for ${m('21 - s \\le 8')}. For sums ${m(sums.join(', '))} the counts are ${m(listCounts(ways, sums))}. So the probability is ${m(`${ratioTex(favorable, 216)}`)}.`,
    };
  },
};

// ---------- Series sums ----------

export const seriesSum: ProblemGenerator = {
  id: 'series-sum',
  type: 'math',
  category: 'competition',
  difficulties: [2, 3],
  generate(rng, difficulty) {
    const base = { tags: ['algebra', 'series'], time: minutes(difficulty === 2 ? 3 : 6) };
    const variant = rng.pick(difficulty === 2 ? ['arithmetic', 'geometric', 'multiples'] : ['two-terms', 'infinite-geometric', 'arithmetico-geometric']);

    if (variant === 'arithmetic') {
      const a = rng.int(1, 20);
      const d = rng.int(2, 9);
      const n = rng.int(15, 60);
      const last = a + (n - 1) * d;
      let total = 0;
      for (let k = 0; k < n; k++) total += a + k * d;
      return {
        ...base,
        title: 'Sum of an Arithmetic Series',
        statement: `Compute ${m(`${a} + ${a + d} + ${a + 2 * d} + \\cdots + ${last}`)}, where consecutive terms differ by ${m(String(d))}.`,
        ...intAnswer(total),
        hints: ['Find the number of terms first.', 'The sum is the number of terms times the average of the first and last terms.'],
        solution: `There are ${m(`\\frac{${last} - ${a}}{${d}} + 1 = ${n}`)} terms, so the sum is ${m(`\\frac{${n}(${a} + ${last})}{2} = ${t(total)}`)}.`,
      };
    }
    if (variant === 'geometric') {
      const a = rng.int(1, 5);
      const r = rng.pick([2, 3]);
      const n = r === 2 ? rng.int(7, 12) : rng.int(5, 8);
      let total = 0;
      for (let k = 0; k < n; k++) total += a * r ** k;
      const terms = [0, 1, 2].map((k) => t(a * r ** k)).join(' + ');
      return {
        ...base,
        title: 'Sum of a Geometric Series',
        statement: `Compute ${m(`${terms} + \\cdots + ${t(a * r ** (n - 1))}`)}, where each term is ${m(String(r))} times the previous one.`,
        ...intAnswer(total),
        hints: [m('a + ar + \\cdots + ar^{n-1} = a\\frac{r^n - 1}{r - 1}') + '.'],
        solution: `The last term is ${m(`${a} \\cdot ${r}^{${n - 1}}`)}, so there are ${m(String(n))} terms and the sum is ${m(`${a} \\cdot \\frac{${r}^{${n}} - 1}{${r} - 1} = ${a} \\cdot \\frac{${t(r ** n)} - 1}{${r - 1}} = ${t(total)}`)}.`,
      };
    }
    if (variant === 'multiples') {
      const k = rng.int(3, 13);
      const low = rng.int(50, 200);
      const high = rng.int(300, 1000);
      const first = Math.ceil(low / k) * k;
      const last = Math.floor(high / k) * k;
      const n = (last - first) / k + 1;
      let total = 0;
      for (let x = first; x <= last; x += k) total += x;
      return {
        ...base,
        title: 'Sum of Multiples in a Range',
        statement: `What is the sum of all multiples of ${m(String(k))} between ${m(String(low))} and ${m(t(high))}, inclusive?`,
        ...intAnswer(total),
        hints: ['Find the smallest and largest multiples in the range.', 'They form an arithmetic series.'],
        solution: `The multiples run from ${m(String(first))} to ${m(String(last))} in steps of ${m(String(k))}: that is ${m(`\\frac{${last} - ${first}}{${k}} + 1 = ${n}`)} terms. Their sum is ${m(`\\frac{${n}(${first} + ${last})}{2} = ${t(total)}`)}.`,
      };
    }
    if (variant === 'two-terms') {
      const a = rng.int(-20, 30);
      let d = rng.int(-7, 9);
      while (d === 0) d = rng.int(-7, 9);
      const p = rng.int(2, 8);
      const q = p + rng.int(3, 12);
      const n = rng.int(q + 2, 40);
      const term = (i: number) => a + (i - 1) * d;
      let total = 0;
      for (let i = 1; i <= n; i++) total += term(i);
      return {
        ...base,
        title: 'Arithmetic Sequence From Two Terms',
        statement: `In an arithmetic sequence, the ${p}th term is ${m(String(term(p)))} and the ${q}th term is ${m(String(term(q)))}. What is the sum of the first ${n} terms?`,
        ...intAnswer(total),
        hints: ['The two given terms determine the common difference.', 'Then find the first term and use the sum formula.'],
        solution: `The common difference is ${m(`d = \\frac{${term(q)} - ${term(p) < 0 ? `(${term(p)})` : term(p)}}{${q} - ${p}} = ${d}`)} and the first term is ${m(`a_1 = ${term(p)} - ${p - 1} \\cdot ${d < 0 ? `(${d})` : d} = ${a}`)}. Then ${m(`a_{${n}} = ${term(n)}`)} and the sum is ${m(`\\frac{${n}(a_1 + a_{${n}})}{2} = \\frac{${n}(${a} + ${term(n) < 0 ? `(${term(n)})` : term(n)})}{2} = ${t(total)}`)}.`,
      };
    }
    if (variant === 'infinite-geometric') {
      const den = rng.int(2, 5);
      const num = rng.int(1, den - 1);
      const sign = rng.chance(0.5) ? -1 : 1;
      const r = frac(sign * num, den);
      const first = frac(rng.int(2, 30) * den);
      const total = mulF(first, frac(r.den, r.den - r.num));
      const terms = [0, 1, 2].map((k) => mulF(first, powF(r, k)));
      const shown = terms.map((x, i) => (i === 0 ? fracTex(x) : x.num < 0 ? `- ${fracTex(frac(-x.num, x.den))}` : `+ ${fracTex(x)}`)).join(' ');
      return {
        ...base,
        title: 'Infinite Geometric Series',
        statement: `Compute the sum of the infinite geometric series ${m(`${shown} ${terms[2].num * r.num < 0 ? '-' : '+'} \\cdots`)}.`,
        ...fracAnswer(total),
        hints: ['Find the common ratio.', m('a + ar + ar^2 + \\cdots = \\frac{a}{1 - r}') + ' for ' + m('|r| < 1') + '.'],
        solution: `The ratio is ${m(`r = ${fracTex(r)}`)}, so the sum is ${m(`\\frac{${fracTex(first)}}{1 - (${fracTex(r)})} = \\frac{${fracTex(first)}}{${fracTex(subF(frac(1), r))}} = ${fracTex(total)}`)}.`,
      };
    }
    // Arithmetico-geometric: sum of k x^k with x = 1/b or p/q.
    const b = rng.int(2, 6);
    const x = frac(1, b);
    // sum_{k>=1} k x^k = x / (1 - x)^2
    const oneMinus = subF(frac(1), x);
    const total = mulF(x, frac(oneMinus.den * oneMinus.den, oneMinus.num * oneMinus.num));
    // Sanity check against a long partial sum.
    let partial = 0;
    for (let k = 1; k <= 200; k++) partial += k / b ** k;
    if (Math.abs(partial - total.num / total.den) > 1e-9) throw new Error('series check failed');
    return {
      ...base,
      title: 'Arithmetico-Geometric Series',
      statement: `Compute ${m(`\\displaystyle\\sum_{k=1}^{\\infty} \\frac{k}{${b}^k} = \\frac{1}{${b}} + \\frac{2}{${b * b}} + \\frac{3}{${b ** 3}} + \\cdots`)}.`,
      ...fracAnswer(total),
      hints: [`Call the sum ${m('S')} and subtract ${m(`\\tfrac{1}{${b}}S`)} from it.`],
      solution: `${m(`S - \\frac{1}{${b}}S = \\frac{1}{${b}} + \\frac{1}{${b}^2} + \\frac{1}{${b}^3} + \\cdots = \\frac{1}{${b - 1}}`)}. So ${m(`\\frac{${b - 1}}{${b}} S = \\frac{1}{${b - 1}}`)} and ${m(`S = ${fracTex(total)}`)}.`,
    };
  },
};

export const COUNTING_GENERATORS = [latticePathsBlocked, starsAndBars, wordArrangements, diceSumProbability, seriesSum];
