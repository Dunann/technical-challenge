// math / course: small linear algebra drills (determinants, integer eigenvalues, rank),
// built so that every number in the solution is an integer.

import type { Rng } from '../lib/rng';
import type { ProblemGenerator } from './types';
import { aligned, display, intAnswer, listAccept, m, minutes, paren, texNumber } from './helpers';

const t = texNumber;
export type Matrix = number[][];

// ---------- Matrix helpers ----------

export function matrixTex(a: Matrix, environment = 'pmatrix'): string {
  return `\\begin{${environment}} ${a.map((row) => row.map((x) => t(x)).join(' & ')).join(' \\\\ ')} \\end{${environment}}`;
}

export function multiply(a: Matrix, b: Matrix): Matrix {
  return a.map((row) => b[0].map((_, j) => row.reduce((acc, x, k) => acc + x * b[k][j], 0)));
}

/** Matrix with row i and column j removed. */
export function minor(a: Matrix, i: number, j: number): Matrix {
  return a.filter((_, r) => r !== i).map((row) => row.filter((_, c) => c !== j));
}

/** Exact integer determinant by cofactor expansion (fine for the small sizes used here). */
export function determinant(a: Matrix): number {
  if (a.length === 1) return a[0][0];
  if (a.length === 2) return a[0][0] * a[1][1] - a[0][1] * a[1][0];
  return a[0].reduce((acc, x, j) => (x === 0 ? acc : acc + (j % 2 === 0 ? 1 : -1) * x * determinant(minor(a, 0, j))), 0);
}

/** Inverse of an integer matrix with determinant 1 or -1 (adjugate divided by the determinant). */
export function unimodularInverse(a: Matrix): Matrix {
  const det = determinant(a);
  if (Math.abs(det) !== 1) throw new Error('matrix is not unimodular');
  const n = a.length;
  if (n === 2) return [[a[1][1] * det, -a[0][1] * det], [-a[1][0] * det, a[0][0] * det]];
  return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => ((i + j) % 2 === 0 ? 1 : -1) * determinant(minor(a, j, i)) * det));
}

/** Rank by exact fraction-free Gaussian elimination. */
export function rank(matrix: Matrix): number {
  const a = matrix.map((row) => row.map((x) => BigInt(x)));
  const rows = a.length;
  const cols = a[0].length;
  let r = 0;
  for (let c = 0; c < cols && r < rows; c++) {
    const pivot = a.findIndex((row, i) => i >= r && row[c] !== 0n);
    if (pivot < 0) continue;
    [a[r], a[pivot]] = [a[pivot], a[r]];
    for (let i = 0; i < rows; i++) {
      if (i === r || a[i][c] === 0n) continue;
      const f = a[i][c];
      const g = a[r][c];
      a[i] = a[i].map((x, j) => x * g - a[r][j] * f);
    }
    r++;
  }
  return r;
}

function randomMatrix(rng: Rng, n: number, low: number, high: number, zeros: number): Matrix {
  const a = Array.from({ length: n }, () => Array.from({ length: n }, () => rng.int(low, high)));
  for (let k = 0; k < zeros; k++) a[rng.int(0, n - 1)][rng.int(0, n - 1)] = 0;
  return a;
}

/** "a \cdot b" with negative factors in parentheses. */
const times = (x: number, y: number) => `${paren(x)} \\cdot ${paren(y)}`;

// ---------- Determinants ----------

export const determinantGenerator: ProblemGenerator = {
  id: 'determinant',
  type: 'math',
  category: 'course',
  difficulties: [2, 3, 4],
  generate(rng, difficulty) {
    // The matrix size equals the level: 2 x 2 at level 2, up to 4 x 4 at level 4.
    const n = difficulty;
    const bound = difficulty === 2 ? 9 : difficulty === 3 ? 5 : 3;
    const zeros = difficulty === 4 ? 5 : difficulty === 3 ? 1 : 0;
    // A nonzero determinant, and no row or column so sparse that the expansion is trivial.
    const tooSparse = (x: Matrix) => x.some((row, i) => row.filter((v) => v === 0).length > n - 2 || x.filter((r) => r[i] === 0).length > n - 2);
    let a = randomMatrix(rng, n, -bound, bound, zeros);
    while (determinant(a) === 0 || tooSparse(a)) a = randomMatrix(rng, n, -bound, bound, zeros);
    const det = determinant(a);
    const statement = `Compute ${m('\\det A')} for\n\n${display(`A = ${matrixTex(a)}`)}`;
    const base = { tags: ['linear algebra', 'determinants'], time: minutes(difficulty === 2 ? 2 : difficulty === 3 ? 5 : 10) };

    if (n === 2) {
      return {
        ...base,
        title: '2 × 2 Determinant',
        statement,
        ...intAnswer(det),
        hints: [m('\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc') + '.'],
        solution: m(`\\det A = ${times(a[0][0], a[1][1])} - ${times(a[0][1], a[1][0])} = ${a[0][0] * a[1][1]} - ${paren(a[0][1] * a[1][0])} = ${det}`) + '.',
      };
    }

    // Expand along the row or column with the most zeros.
    const zerosInRow = (i: number) => a[i].filter((x) => x === 0).length;
    const zerosInCol = (j: number) => a.filter((row) => row[j] === 0).length;
    let best = { kind: 'row' as 'row' | 'column', index: 0, zeros: zerosInRow(0) };
    for (let k = 0; k < n; k++) {
      if (zerosInRow(k) > best.zeros) best = { kind: 'row', index: k, zeros: zerosInRow(k) };
      if (zerosInCol(k) > best.zeros) best = { kind: 'column', index: k, zeros: zerosInCol(k) };
    }
    const symbolic: string[] = [];
    const numeric: string[] = [];
    for (let k = 0; k < n; k++) {
      const [i, j] = best.kind === 'row' ? [best.index, k] : [k, best.index];
      const entry = a[i][j];
      if (entry === 0) continue;
      const sign = (i + j) % 2 === 0 ? '+' : '-';
      const sub = minor(a, i, j);
      symbolic.push(`${sign} ${paren(entry)} ${matrixTex(sub, 'vmatrix')}`);
      numeric.push(`${sign} ${paren(entry)} \\cdot ${paren(determinant(sub))}`);
    }
    const strip = (terms: string[]) => terms.join(' ').replace(/^\+ /, '');
    const where = best.kind === 'row' ? `row ${best.index + 1}` : `column ${best.index + 1}`;
    return {
      ...base,
      title: `${n} × ${n} Determinant`,
      statement,
      ...intAnswer(det),
      hints: [
        best.zeros > 0 ? `Expand along ${where}, which has the most zeros.` : 'Use cofactor expansion along the first row.',
        `The sign of the cofactor in position ${m('(i, j)')} is ${m('(-1)^{i+j}')}.`,
      ],
      solution: `Expand along ${where}, skipping zero entries:\n\n${aligned([`\\det A &= ${strip(symbolic)}`, `&= ${strip(numeric)}`, `&= ${t(det)}`])}`,
    };
  },
};

// ---------- Integer eigenvalues ----------

/** A random 2x2 integer matrix with determinant 1. */
function unimodular2(rng: Rng): Matrix {
  const x = rng.int(-3, 3) || 1;
  const y = rng.int(-3, 3) || -1;
  const p = [
    [1 + x * y, x],
    [y, 1],
  ];
  return rng.chance(0.5) ? p : [p[1].slice().reverse(), p[0].slice().reverse()];
}

/** A random 3x3 integer matrix with determinant 1 (lower times upper unitriangular). */
function unimodular3(rng: Rng): Matrix {
  const e = () => rng.int(-2, 2);
  const lower = [
    [1, 0, 0],
    [e(), 1, 0],
    [e(), e(), 1],
  ];
  const upper = [
    [1, e(), e()],
    [0, 1, e()],
    [0, 0, 1],
  ];
  return multiply(lower, upper);
}

function diagonal(values: number[]): Matrix {
  return values.map((v, i) => values.map((_, j) => (i === j ? v : 0)));
}

/** A = P D P^{-1} with integer entries bounded by maxEntry and no zero off-diagonal pattern that makes it triangular. */
export function matrixWithEigenvalues(rng: Rng, eigenvalues: number[], maxEntry: number): { a: Matrix; p: Matrix; pInverse: Matrix } {
  for (let attempt = 0; attempt < 5000; attempt++) {
    const p = eigenvalues.length === 2 ? unimodular2(rng) : unimodular3(rng);
    const pInverse = unimodularInverse(p);
    const a = multiply(multiply(p, diagonal(eigenvalues)), pInverse);
    const n = a.length;
    const bounded = a.every((row) => row.every((x) => Math.abs(x) <= maxEntry));
    let below = 0;
    let above = 0;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i > j && a[i][j] !== 0) below++;
        if (i < j && a[i][j] !== 0) above++;
      }
    }
    if (bounded && below >= n - 1 && above >= n - 1) return { a, p, pInverse };
  }
  throw new Error('no matrix found');
}

function polynomialTex(coefficients: number[], variable = '\\lambda'): string {
  // coefficients from the highest degree down
  const degree = coefficients.length - 1;
  const parts: string[] = [];
  coefficients.forEach((c, i) => {
    const power = degree - i;
    if (c === 0) return;
    const abs = Math.abs(c);
    const body = power === 0 ? `${abs}` : `${abs === 1 ? '' : abs}${variable}${power > 1 ? `^${power}` : ''}`;
    if (parts.length === 0) parts.push(`${c < 0 ? '-' : ''}${body}`);
    else parts.push(`${c < 0 ? '-' : '+'} ${body}`);
  });
  return parts.join(' ');
}

const factorTex = (roots: number[]) => roots.map((r) => (r === 0 ? '\\lambda' : `(\\lambda ${r < 0 ? '+' : '-'} ${Math.abs(r)})`)).join('');

function permutations<T>(items: T[]): T[][] {
  if (items.length <= 1) return [items];
  return items.flatMap((x, i) => permutations([...items.slice(0, i), ...items.slice(i + 1)]).map((rest) => [x, ...rest]));
}

function eigenvalueAccept(values: number[]): string[] {
  const out: string[] = [];
  for (const order of permutations(values)) {
    out.push(...listAccept(order), `{${order.join(',')}}`, order.join(' and '));
  }
  return [...new Set(out)];
}

/** Exact power of a 2x2 integer matrix. */
function matrixPower(a: Matrix, n: number): bigint[][] {
  let result = [
    [1n, 0n],
    [0n, 1n],
  ];
  const b = a.map((row) => row.map(BigInt));
  for (let k = 0; k < n; k++) {
    result = result.map((row) => b[0].map((_, j) => row.reduce((acc, x, i) => acc + x * b[i][j], 0n)));
  }
  return result;
}

export const integerEigenvalues: ProblemGenerator = {
  id: 'integer-eigenvalues',
  type: 'math',
  category: 'course',
  difficulties: [3, 4],
  generate(rng, difficulty) {
    const base = { tags: ['linear algebra', 'eigenvalues'] };

    if (difficulty === 3) {
      const [l1, l2] = rng.sample([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 2).sort((x, y) => x - y);
      const { a } = matrixWithEigenvalues(rng, [l1, l2], 30);
      const trace = a[0][0] + a[1][1];
      const det = determinant(a);
      return {
        ...base,
        title: 'Eigenvalues of a 2 × 2 Matrix',
        statement: `Find both eigenvalues of\n\n${display(`A = ${matrixTex(a)}`)}\n\nList them separated by a comma.`,
        answer: m(`\\lambda = ${l1}, \\ ${l2}`),
        accept: eigenvalueAccept([l1, l2]),
        hints: ['The eigenvalues are the roots of the characteristic polynomial.', `For a ${m('2 \\times 2')} matrix it is ${m('\\lambda^2 - (\\operatorname{tr} A)\\lambda + \\det A')}.`],
        solution: `${m(`\\operatorname{tr} A = ${trace}`)} and ${m(`\\det A = ${times(a[0][0], a[1][1])} - ${times(a[0][1], a[1][0])} = ${det}`)}, so the characteristic polynomial is ${m(`${polynomialTex([1, -trace, det])} = ${factorTex([l1, l2])}`)}. The eigenvalues are ${m(`${l1}`)} and ${m(`${l2}`)}.`,
        time: minutes(5),
      };
    }

    if (rng.chance(0.5)) {
      const values = rng.sample([-3, -2, -1, 0, 1, 2, 3, 4, 5, 6], 3).sort((x, y) => x - y);
      const { a } = matrixWithEigenvalues(rng, values, 25);
      const trace = a[0][0] + a[1][1] + a[2][2];
      const principal = determinant(minor(a, 0, 0)) + determinant(minor(a, 1, 1)) + determinant(minor(a, 2, 2));
      const det = determinant(a);
      return {
        ...base,
        title: 'Eigenvalues of a 3 × 3 Matrix',
        statement: `The matrix\n\n${display(`A = ${matrixTex(a)}`)}\n\nhas three distinct integer eigenvalues. Find them, listed from smallest to largest and separated by commas.`,
        answer: m(`\\lambda = ${values.join(', \\ ')}`),
        accept: eigenvalueAccept(values),
        hints: [
          `The characteristic polynomial is ${m('\\lambda^3 - (\\operatorname{tr} A)\\lambda^2 + c\\lambda - \\det A')}, where ${m('c')} is the sum of the three principal ${m('2 \\times 2')} minors.`,
          'Integer roots divide the constant term.',
        ],
        solution: `${m(`\\operatorname{tr} A = ${trace}`)}, the principal ${m('2 \\times 2')} minors sum to ${m(String(principal))}, and ${m(`\\det A = ${det}`)}. So the characteristic polynomial is\n\n${display(`${polynomialTex([1, -trace, principal, -det])} = ${factorTex(values)}`)}\n\n(check: the roots sum to ${m(String(trace))} and multiply to ${m(String(det))}). The eigenvalues are ${m(values.join(', '))}.`,
        time: minutes(12),
      };
    }

    // A^n via diagonalization.
    const [l1, l2] = rng.pick([
      [1, 2],
      [-1, 2],
      [1, 3],
      [2, 3],
      [-1, 3],
      [-2, 1],
    ]);
    const n = rng.int(5, 10);
    const { a, p, pInverse } = matrixWithEigenvalues(rng, [l1, l2], 12);
    const power = matrixPower(a, n);
    const entry = power[0][1];
    const c1 = p[0][0] * pInverse[0][1];
    const c2 = p[0][1] * pInverse[1][1];
    const check = BigInt(c1) * BigInt(l1) ** BigInt(n) + BigInt(c2) * BigInt(l2) ** BigInt(n);
    if (check !== entry) throw new Error('diagonalization check failed');
    return {
      ...base,
      title: 'A Matrix Power by Diagonalization',
      statement: `Let\n\n${display(`A = ${matrixTex(a)}`)}\n\nFind the top-right entry of ${m(`A^{${n}}`)}.`,
      answer: m(texNumber(entry)),
      accept: [entry.toString()],
      hints: [`Find the eigenvalues of ${m('A')} (they are integers) and diagonalize: ${m('A = PDP^{-1}')}.`, `Then ${m(`A^{${n}} = PD^{${n}}P^{-1}`)}.`],
      solution: `The characteristic polynomial is ${m(`${polynomialTex([1, -(a[0][0] + a[1][1]), determinant(a)])} = ${factorTex([l1, l2])}`)}. With eigenvectors as columns, ${m(`P = ${matrixTex(p)}`)}, ${m(`P^{-1} = ${matrixTex(pInverse)}`)} and ${m(`A = P \\operatorname{diag}(${l1}, ${l2}) P^{-1}`)}. The top-right entry of ${m(`PD^{${n}}P^{-1}`)} is\n\n${display(`${paren(p[0][0])} \\cdot ${paren(pInverse[0][1])} \\cdot (${l1})^{${n}} + ${paren(p[0][1])} \\cdot ${paren(pInverse[1][1])} \\cdot (${l2})^{${n}} = ${texNumber(entry)}`)}`,
      time: minutes(12),
    };
  },
};

// ---------- Rank ----------

function combinationTex(terms: [number, string][]): string {
  const parts: string[] = [];
  for (const [c, name] of terms) {
    if (c === 0) continue;
    const abs = Math.abs(c);
    const body = `${abs === 1 ? '' : abs}${name}`;
    parts.push(parts.length === 0 ? `${c < 0 ? '-' : ''}${body}` : `${c < 0 ? '-' : '+'} ${body}`);
  }
  return parts.join(' ');
}

function* subsets(n: number, k: number, start = 0): Generator<number[]> {
  if (k === 0) {
    yield [];
    return;
  }
  for (let i = start; i <= n - k; i++) for (const rest of subsets(n, k - 1, i + 1)) yield [i, ...rest];
}

export const matrixRank: ProblemGenerator = {
  id: 'matrix-rank',
  type: 'math',
  category: 'course',
  difficulties: [2, 3, 4],
  generate(rng, difficulty) {
    const [rows, cols] = difficulty === 2 ? [3, 3] : difficulty === 3 ? rng.pick([[4, 4], [3, 4], [4, 3]]) : rng.pick([[4, 5], [5, 5], [5, 4]]);
    const targetRank = difficulty === 2 ? rng.pick([1, 2, 2, 3]) : difficulty === 3 ? rng.pick([2, 3]) : rng.pick([2, 3, 3]);
    const askNullity = difficulty === 4 && rng.chance(0.5);

    // Independent basis rows, then the other rows as small integer combinations of them.
    let basis: Matrix = [];
    for (let attempt = 0; attempt < 1000; attempt++) {
      basis = Array.from({ length: targetRank }, () => Array.from({ length: cols }, () => rng.int(-3, 3)));
      if (rank(basis) === targetRank) break;
    }
    const combos: number[][] = [];
    for (let i = targetRank; i < rows; i++) {
      let c = Array.from({ length: targetRank }, () => rng.int(-2, 2));
      while (c.every((x) => x === 0)) c = Array.from({ length: targetRank }, () => rng.int(-2, 2));
      combos.push(c);
    }
    const allRows = [...basis, ...combos.map((c) => basis[0].map((_, j) => c.reduce((acc, x, k) => acc + x * basis[k][j], 0)))];
    const order = rng.shuffle(allRows.map((_, i) => i));
    const a = order.map((i) => allRows[i]);
    const r = rank(a);
    if (r !== targetRank) throw new Error('rank check failed');
    // Position (0-based) in the displayed matrix of each original row.
    const position = (original: number) => order.indexOf(original);
    const label = (original: number) => `R_${position(original) + 1}`;

    // Certificate: a nonzero r x r minor in the basis rows, taken in display order.
    const basisPositions = basis.map((_, k) => position(k)).sort((x, y) => x - y);
    let certificate = '';
    for (const columns of subsets(cols, r)) {
      const d = determinant(basisPositions.map((i) => columns.map((j) => a[i][j])));
      if (d !== 0) {
        const rowNames = basisPositions.map((i) => `R_${i + 1}`);
        certificate =
          r === 1
            ? `${m(rowNames[0])} is not zero`
            : `the ${r} × ${r} minor of rows ${m(rowNames.join(', '))} and columns ${m(columns.map((j) => j + 1).join(', '))} has determinant ${m(String(d))}, so those rows are independent`;
        break;
      }
    }
    const relations = combos
      .map((c, i) => ({ row: targetRank + i, terms: c.map((x, k): [number, number] => [x, k]).sort((p, q) => position(p[1]) - position(q[1])) }))
      .sort((p, q) => position(p.row) - position(q.row))
      .map(({ row, terms }) => m(`${label(row)} = ${combinationTex(terms.map(([x, k]) => [x, label(k)]))}`));
    const answer = askNullity ? cols - r : r;
    const dependence = relations.length
      ? `The rows satisfy ${relations.join(', ')}, so those rows add nothing to the row space. On the other hand, ${certificate}.`
      : `All ${r} rows are independent: ${certificate}.`;
    return {
      title: askNullity ? 'Dimension of a Null Space' : 'Rank of a Matrix',
      statement: `${askNullity ? `Find the dimension of the null space of` : 'Find the rank of'}\n\n${display(`A = ${matrixTex(a)}`)}${askNullity ? `\n\n(The null space is the set of vectors ${m(`x \\in \\R^{${cols}}`)} with ${m('Ax = 0')}.)` : ''}`,
      ...intAnswer(answer),
      hints: askNullity
        ? ['By rank-nullity, the dimension of the null space is the number of columns minus the rank.', 'Look for rows that are combinations of other rows.']
        : ['Row-reduce, or look for rows that are combinations of other rows.'],
      solution: `Call the rows ${m(a.map((_, i) => `R_${i + 1}`).join(', '))} from top to bottom. ${dependence} So ${m(`\\operatorname{rank} A = ${r}`)}${askNullity ? `, and by rank-nullity the null space has dimension ${m(`${cols} - ${r} = ${cols - r}`)}` : ''}.`,
      tags: ['linear algebra', 'rank'],
      time: minutes(difficulty === 2 ? 4 : difficulty === 3 ? 7 : 10),
    };
  },
};

export const LINEAR_ALGEBRA_GENERATORS = [determinantGenerator, integerEigenvalues, matrixRank];
