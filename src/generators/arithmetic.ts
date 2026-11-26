// math / arithmetic: mental calculation with a good method shown in the solution.

import type { Rng } from '../lib/rng';
import type { GeneratedProblem, ProblemGenerator } from './types';
import {
  addF,
  aligned,
  display,
  divF,
  frac,
  fracAnswer,
  fracTex,
  gcd,
  intAnswer,
  lcm,
  m,
  minutes,
  mulF,
  paren,
  ratioTex,
  signed,
  subF,
  terminatingDecimal,
  texNumber,
  type Fraction,
} from './helpers';

const t = texNumber;

/** A random non-zero integer in [low, high]. */
function nonZero(rng: Rng, low: number, high: number): number {
  let n = 0;
  while (n === 0) n = rng.int(low, high);
  return n;
}

/** Place-value parts of a number, skipping zero digits: 347 -> [300, 40, 7]. */
function placeParts(n: number): number[] {
  const digits = String(n).split('').map(Number);
  return digits.map((d, i) => d * 10 ** (digits.length - 1 - i)).filter((v) => v !== 0);
}

// ---------- Mental multiplication ----------

export const mentalMultiplication: ProblemGenerator = {
  id: 'mental-multiplication',
  type: 'math',
  category: 'arithmetic',
  difficulties: [1, 2, 3],
  generate(rng, difficulty) {
    const methods: Record<number, string[]> = {
      1: ['split', 'times-11', 'times-25', 'around-base'],
      2: ['split', 'times-11', 'times-125', 'near-100', 'near-power-of-ten', 'around-base'],
      3: ['split', 'around-base', 'near-power-of-ten'],
    };
    const method = rng.pick(methods[difficulty]);
    let a: number;
    let b: number;
    let hints: string[];
    let lines: string[];
    let tag: string;
    let note = '';

    if (method === 'split') {
      const notRound = (low: number, high: number) => {
        let n = rng.int(low, high);
        while (n % 10 === 0) n = rng.int(low, high);
        return n;
      };
      if (difficulty === 1) [a, b] = [notRound(13, 99), notRound(12, 29)];
      else if (difficulty === 2) [a, b] = [notRound(101, 999), notRound(13, 99)];
      else [a, b] = [notRound(201, 999), notRound(101, 999)];
      const parts = placeParts(b);
      lines = [
        `${a} \\times ${b} &= ${parts.map((p) => `${a} \\times ${p}`).join(' + ')}`,
        `&= ${parts.map((p) => t(a * p)).join(' + ')}`,
        `&= ${t(a * b)}`,
      ];
      hints = [`Split ${m(String(b))} by place value: ${m(`${b} = ${parts.join(' + ')}`)}.`];
      tag = 'distributive law';
    } else if (method === 'times-11') {
      if (difficulty === 1) {
        a = rng.int(12, 98);
        while (a % 10 === 0 || a % 11 === 0) a = rng.int(12, 98);
      } else {
        a = rng.int(102, 989);
        while (a % 10 === 0) a = rng.int(102, 989);
      }
      b = 11;
      lines = [`${a} \\times 11 &= ${a} \\times 10 + ${a}`, `&= ${t(10 * a)} + ${a}`, `&= ${t(11 * a)}`];
      hints = [m('11 = 10 + 1') + ', so add the number to itself shifted one place left.'];
      if (difficulty === 1) {
        const [x, y] = [Math.floor(a / 10), a % 10];
        hints.push(`For a two-digit number, the middle digit is the sum of its digits (carry a 1 if the sum is 10 or more): here ${m(`${x} + ${y} = ${x + y}`)}.`);
      }
      tag = 'multiplying by 11';
    } else if (method === 'times-25') {
      a = 4 * rng.int(4, 99);
      while (a % 100 === 0) a = 4 * rng.int(4, 99);
      b = 25;
      lines = [`${a} \\times 25 &= ${a} \\times \\frac{100}{4}`, `&= ${a / 4} \\times 100`, `&= ${t(25 * a)}`];
      hints = [m('25 = \\tfrac{100}{4}') + '.'];
      tag = 'multiplying by 25';
    } else if (method === 'times-125') {
      a = 8 * rng.int(3, 124);
      while (a % 1000 === 0) a = 8 * rng.int(3, 124);
      b = 125;
      lines = [`${a} \\times 125 &= ${a} \\times \\frac{1000}{8}`, `&= ${a / 8} \\times 1000`, `&= ${t(125 * a)}`];
      hints = [m('125 = \\tfrac{1000}{8}') + '.'];
      tag = 'multiplying by 125';
    } else if (method === 'near-100') {
      const x = nonZero(rng, -12, 12);
      let y = nonZero(rng, -12, 12);
      while (y === x) y = nonZero(rng, -12, 12);
      [a, b] = [100 + x, 100 + y];
      const base = 100 * (100 + x + y);
      lines = [
        `${a} \\times ${b} &= (100${signed(x)})(100${signed(y)})`,
        `&= 100 \\times (100${signed(x)}${signed(y)}) + ${paren(x)} \\times ${paren(y)}`,
        `&= ${t(base)}${signed(x * y)}`,
        `&= ${t(a * b)}`,
      ];
      hints = [
        `Write both numbers relative to ${m('100')}.`,
        m('(100 + x)(100 + y) = 100(100 + x + y) + xy') + '.',
      ];
      tag = 'near a base';
    } else if (method === 'near-power-of-ten') {
      const power = difficulty === 2 ? 100 : 1000;
      a = difficulty === 2 ? rng.int(13, 99) : rng.int(101, 999);
      const c = nonZero(rng, -3, 3);
      b = power + c;
      lines = [
        `${a} \\times ${t(b)} &= ${a} \\times (${t(power)}${signed(c)})`,
        `&= ${t(a * power)}${signed(a * c)}`,
        `&= ${t(a * b)}`,
      ];
      hints = [`${m(t(b))} is close to ${m(t(power))}.`];
      tag = 'near a base';
    } else {
      // Difference of squares around a base.
      let base: number;
      let d: number;
      let baseSquareLine: string | null = null;
      if (difficulty === 1) {
        base = 10 * rng.int(2, 9);
        d = rng.int(1, 9);
      } else if (difficulty === 2) {
        base = 100 * rng.int(1, 9);
        d = rng.int(1, 19);
        while (d % 10 === 0) d = rng.int(1, 19);
      } else {
        const k = rng.int(3, 19);
        base = 10 * k + 5;
        d = rng.int(2, Math.min(24, base - 10));
        baseSquareLine = `${base}^2 = 100 \\times ${k} \\times ${k + 1} + 25 = ${t(base * base)}`;
      }
      [a, b] = [base - d, base + d];
      lines = [
        `${a} \\times ${b} &= (${base} - ${d})(${base} + ${d})`,
        `&= ${base}^2 - ${d}^2`,
        `&= ${t(base * base)} - ${d * d}`,
        `&= ${t(a * b)}`,
      ];
      hints = [`The two numbers are symmetric around ${m(String(base))}, and ${m('(x - y)(x + y) = x^2 - y^2')}.`];
      if (baseSquareLine) {
        hints.push(`For a number ending in 5, ${m('(10k + 5)^2 = 100k(k + 1) + 25')}.`);
        note = `Here ${m(baseSquareLine)}, using the rule for squaring a number that ends in 5.`;
      }
      tag = 'difference of squares';
    }

    return {
      title: 'Mental Multiplication',
      statement: `Compute ${m(`${t(a)} \\times ${t(b)}`)} without a calculator.`,
      ...intAnswer(a * b),
      hints,
      solution: aligned(lines) + (note ? `\n\n${note}` : ''),
      tags: ['mental math', 'multiplication', tag],
      time: minutes(difficulty),
    };
  },
};

// ---------- Squares near a round number ----------

export const squaresNearBase: ProblemGenerator = {
  id: 'squares-near-base',
  type: 'math',
  category: 'arithmetic',
  difficulties: [1, 2],
  generate(rng, difficulty) {
    const method = rng.pick(difficulty === 1 ? ['near-50', 'near-100', 'ends-in-5'] : ['near-1000', 'near-hundreds', 'ends-in-5']);
    if (method === 'ends-in-5') {
      const k = difficulty === 1 ? rng.int(1, 9) : rng.int(10, 19);
      const n = 10 * k + 5;
      return {
        title: 'Square of a Number Ending in 5',
        statement: `Compute ${m(`${n}^2`)} without a calculator.`,
        ...intAnswer(n * n),
        hints: [`Write ${m(String(n))} as ${m('10k + 5')} and expand.`, m('(10k + 5)^2 = 100k(k + 1) + 25') + '.'],
        solution: aligned([
          `${n}^2 &= (10 \\times ${k} + 5)^2`,
          `&= 100 \\times ${k} \\times ${k + 1} + 25`,
          `&= ${t(100 * k * (k + 1))} + 25`,
          `&= ${t(n * n)}`,
        ]),
        tags: ['mental math', 'squares'],
        time: minutes(difficulty),
      };
    }
    let base: number;
    let d: number;
    if (method === 'near-50') {
      base = 50;
      d = nonZero(rng, -9, 9);
    } else if (method === 'near-100') {
      base = 100;
      d = nonZero(rng, -12, 12);
    } else if (method === 'near-1000') {
      base = 1000;
      d = nonZero(rng, -25, 25);
    } else {
      base = 100 * rng.int(2, 9);
      d = nonZero(rng, -9, 9);
    }
    const n = base + d;
    return {
      title: 'Square Near a Round Number',
      statement: `Compute ${m(`${t(n)}^2`)} without a calculator.`,
      ...intAnswer(n * n),
      hints: [`Write ${m(t(n))} as ${m(`${t(base)}${signed(d)}`)}.`, m('(b + d)^2 = b^2 + 2bd + d^2') + '.'],
      solution: aligned([
        `${t(n)}^2 &= (${t(base)}${signed(d)})^2`,
        `&= ${t(base)}^2${d < 0 ? ' - ' : ' + '}2 \\times ${t(base)} \\times ${Math.abs(d)} + ${Math.abs(d)}^2`,
        `&= ${t(base * base)}${signed(2 * base * d)} + ${d * d}`,
        `&= ${t(n * n)}`,
      ]),
      tags: ['mental math', 'squares'],
      time: minutes(difficulty),
    };
  },
};

// ---------- Percentages ----------

/** A percentage written as a fraction of 100, e.g. 12.5 -> 25/2. */
interface Percent {
  value: Fraction;
  text: string;
}

function percent(value: number): Percent {
  const f = frac(Math.round(value * 10), 10);
  return { value: f, text: String(value) };
}

export const percentages: ProblemGenerator = {
  id: 'percentages',
  type: 'math',
  category: 'arithmetic',
  difficulties: [1, 2],
  generate(rng, difficulty) {
    const method = rng.pick(difficulty === 1 ? ['percent-of', 'swap', 'what-percent'] : ['percent-of', 'successive', 'reverse']);
    const base: Omit<GeneratedProblem, 'title' | 'statement'> = {
      tags: ['mental math', 'percentages'],
      time: minutes(difficulty + 1),
    };

    if (method === 'percent-of') {
      const choices = difficulty === 1 ? [5, 15, 35, 45, 75, 120, 150, 12.5, 2.5] : [17.5, 22.5, 7.5, 37.5, 62.5, 135, 87.5, 0.5, 245];
      const p = percent(rng.pick(choices));
      const asFraction = divF(p.value, frac(100));
      // Choose n so that the result is an integer.
      const step = asFraction.den;
      const n = step * rng.int(Math.ceil(20 / step), Math.max(Math.ceil(20 / step) + 3, Math.floor((difficulty === 1 ? 600 : 2000) / step)));
      const result = mulF(asFraction, frac(n));
      return {
        ...base,
        title: 'Percent of a Number',
        statement: `What is ${m(`${p.text}\\%`)} of ${m(t(n))}?`,
        ...fracAnswer(result),
        hints: [`Write ${m(`${p.text}\\%`)} as a fraction in lowest terms.`],
        solution: aligned([
          `${p.text}\\% &= \\frac{${p.text}}{100} = ${fracTex(asFraction)}`,
          `${p.text}\\% \\text{ of } ${t(n)} &= ${fracTex(asFraction)} \\times ${t(n)} = ${fracTex(result)}`,
        ]),
      };
    }

    if (method === 'swap') {
      const easy = rng.pick([25, 50, 20, 75]);
      const multiple = easy === 50 ? 2 : easy === 20 ? 5 : 4;
      const x = multiple * rng.int(3, 24);
      const result = (x * easy) / 100;
      return {
        ...base,
        title: 'Percent of a Number',
        statement: `What is ${m(`${x}\\%`)} of ${m(String(easy))}?`,
        ...intAnswer(result),
        hints: [m(`x\\% \\text{ of } y = \\frac{xy}{100} = y\\% \\text{ of } x`) + '.'],
        solution: `Swap the roles of the two numbers: ${m(`${x}\\% \\text{ of } ${easy} = ${easy}\\% \\text{ of } ${x}`)}, and ${m(`${easy}\\% = ${fracTex(frac(easy, 100))}`)}, so the answer is ${m(`${fracTex(frac(easy, 100))} \\times ${x} = ${result}`)}.`,
      };
    }

    if (method === 'what-percent') {
      const whole = rng.pick([20, 25, 40, 50, 80, 125, 200, 250, 400, 500]);
      // Percent q with q * whole / 100 an integer.
      const step = 100 / gcd(whole, 100);
      const q = step * rng.int(1, Math.floor(195 / step));
      const part = (q * whole) / 100;
      return {
        ...base,
        title: 'What Percent?',
        statement: `${m(String(part))} is what percent of ${m(String(whole))}?`,
        answer: m(`${q}\\%`),
        accept: [String(q), `${q}%`],
        hints: [`Write ${m(`\\tfrac{${part}}{${whole}}`)} as a fraction with denominator ${m('100')}.`],
        solution: `${m(`${ratioTex(part, whole)} = \\frac{${q}}{100}`)}, so the answer is ${m(`${q}\\%`)}.`,
      };
    }

    if (method === 'successive') {
      const changes = [5, 10, 15, 20, 25, 30, 40, 50, 60];
      const first = rng.pick(changes) * (rng.chance(0.6) ? 1 : -1);
      const second = rng.pick(changes) * (rng.chance(0.4) ? 1 : -1);
      const f1 = frac(100 + first, 100);
      const f2 = frac(100 + second, 100);
      const total = mulF(f1, f2);
      const asPercent = mulF(total, frac(100));
      const text = terminatingDecimal(asPercent) ?? '';
      const describe = (c: number) => (c > 0 ? `increases by ${c}%` : `decreases by ${-c}%`);
      return {
        ...base,
        title: 'Successive Percent Changes',
        statement: `A price ${describe(first)}, and then the new price ${describe(second)}. The final price is what percent of the original price?`,
        answer: m(`${text}\\%`),
        accept: [text, `${text}%`],
        hints: ['Each change multiplies the price by a factor.', 'Multiply the two factors.'],
        solution: `The factors are ${m(`${terminatingDecimal(f1)} = ${fracTex(f1)}`)} and ${m(`${terminatingDecimal(f2)} = ${fracTex(f2)}`)}, and ${m(`${terminatingDecimal(f1)} \\times ${terminatingDecimal(f2)} = ${terminatingDecimal(total)}`)}. So the final price is ${m(`${text}\\%`)} of the original.`,
      };
    }

    // Reverse percentage: find the original price.
    const p = rng.pick([10, 15, 20, 25, 30, 40, 60, 12.5]);
    const increase = rng.chance(0.4);
    const factor = increase ? addF(frac(1), frac(Math.round(p * 10), 1000)) : subF(frac(1), frac(Math.round(p * 10), 1000));
    const original = factor.den * rng.int(Math.ceil(20 / factor.den), Math.ceil(20 / factor.den) + 40);
    const after = mulF(factor, frac(original));
    return {
      ...base,
      title: 'Find the Original Price',
      statement: `After a ${p}% ${increase ? 'price increase' : 'discount'}, an item costs \\$${after.num}. What was the original price in dollars?`,
      ...intAnswer(original),
      hints: [`The new price is the original price times ${m(fracTex(factor))}.`],
      solution: `${increase ? 'Increasing' : 'Decreasing'} by ${m(`${p}\\%`)} multiplies the price by ${m(`${increase ? '1 +' : '1 -'} \\frac{${p}}{100} = ${fracTex(factor)}`)}. So the original price was ${m(`${after.num} \\div ${fracTex(factor)} = ${after.num} \\times ${fracTex(frac(factor.den, factor.num))} = ${original}`)} dollars.`,
    };
  },
};

// ---------- Fraction arithmetic ----------

function randomFraction(rng: Rng, maxDen: number): Fraction {
  const den = rng.int(2, maxDen);
  let num = rng.int(1, 2 * den - 1);
  while (gcd(num, den) !== 1) num = rng.int(1, 2 * den - 1);
  return frac(num, den);
}

/** Steps for a + b or a - b with a common denominator. */
function addSteps(a: Fraction, b: Fraction, op: '+' | '-'): string[] {
  const d = lcm(a.den, b.den);
  const x = a.num * (d / a.den);
  const y = b.num * (d / b.den);
  const result = op === '+' ? addF(a, b) : subF(a, b);
  const lines = [`${fracTex(a)} ${op} ${fracTex(b)} &= \\frac{${x}}{${d}} ${op} \\frac{${y}}{${d}}`, `&= \\frac{${op === '+' ? x + y : x - y}}{${d}}`];
  if (result.den !== d) lines.push(`&= ${fracTex(result)}`);
  return lines;
}

interface FractionExercise {
  expression: string;
  result: Fraction;
  lines: string[];
  hint: string;
}

const COMMON_DENOMINATOR_HINT = 'Bring the fractions to a common denominator before adding or subtracting.';
const RECIPROCAL_HINT = 'Dividing by a fraction is multiplying by its reciprocal.';

function twoFractionExercise(rng: Rng): FractionExercise {
  const a = randomFraction(rng, 12);
  let b = randomFraction(rng, 12);
  while (b.den === a.den) b = randomFraction(rng, 12);
  const op = rng.pick(['+', '-', '\\times', '\\div']);
  if (op === '+' || op === '-') {
    return {
      expression: `${fracTex(a)} ${op} ${fracTex(b)}`,
      result: op === '+' ? addF(a, b) : subF(a, b),
      lines: addSteps(a, b, op),
      hint: COMMON_DENOMINATOR_HINT,
    };
  }
  if (op === '\\times') {
    const expression = `${fracTex(a)} \\times ${fracTex(b)}`;
    const result = mulF(a, b);
    return {
      expression,
      result,
      lines: [`${expression} &= \\frac{${a.num} \\times ${b.num}}{${a.den} \\times ${b.den}}`, `&= ${fracTex(result)}`],
      hint: 'Cancel common factors before multiplying.',
    };
  }
  const expression = `${fracTex(a)} \\div ${fracTex(b)}`;
  const result = divF(a, b);
  return {
    expression,
    result,
    lines: [
      `${expression} &= ${fracTex(a)} \\times ${fracTex(frac(b.den, b.num))}`,
      `&= \\frac{${a.num} \\times ${b.den}}{${a.den} \\times ${b.num}}`,
      `&= ${fracTex(result)}`,
    ],
    hint: RECIPROCAL_HINT,
  };
}

function threeFractionExercise(rng: Rng): FractionExercise {
  const a = randomFraction(rng, 12);
  const b = randomFraction(rng, 12);
  const c = randomFraction(rng, 12);
  if (rng.chance(0.5)) {
    // a + b - c
    const expression = `${fracTex(a)} + ${fracTex(b)} - ${fracTex(c)}`;
    const result = subF(addF(a, b), c);
    const d = lcm(lcm(a.den, b.den), c.den);
    const [x, y, z] = [a, b, c].map((f) => f.num * (d / f.den));
    const lines = [`${expression} &= \\frac{${x} + ${y} - ${z}}{${d}}`, `&= \\frac{${x + y - z}}{${d}}`];
    if (result.den !== d) lines.push(`&= ${fracTex(result)}`);
    return { expression, result, lines, hint: COMMON_DENOMINATOR_HINT };
  }
  // (a + b) / c  or  (a - b) * c
  const usePlus = rng.chance(0.5);
  const inner = usePlus ? addF(a, b) : subF(a, b);
  const op = usePlus ? '\\div' : '\\times';
  const result = usePlus ? divF(inner, c) : mulF(inner, c);
  const expression = `\\left(${fracTex(a)} ${usePlus ? '+' : '-'} ${fracTex(b)}\\right) ${op} ${fracTex(c)}`;
  const d = lcm(a.den, b.den);
  return {
    expression,
    result,
    lines: [
      `${expression} &= \\frac{${a.num * (d / a.den)} ${usePlus ? '+' : '-'} ${b.num * (d / b.den)}}{${d}} ${op} ${fracTex(c)}`,
      `&= ${fracTex(inner)} ${op} ${fracTex(c)}`,
      `&= ${fracTex(result)}`,
    ],
    hint: usePlus ? RECIPROCAL_HINT : COMMON_DENOMINATOR_HINT,
  };
}

export const fractionArithmetic: ProblemGenerator = {
  id: 'fraction-arithmetic',
  type: 'math',
  category: 'arithmetic',
  difficulties: [1, 2],
  generate(rng, difficulty) {
    // Retry until the result is tidy: a small denominator and numerator.
    let exercise = difficulty === 1 ? twoFractionExercise(rng) : threeFractionExercise(rng);
    for (let attempt = 0; attempt < 200; attempt++) {
      const { num, den } = exercise.result;
      if (den <= 72 && Math.abs(num) <= 300 && num !== 0) break;
      exercise = difficulty === 1 ? twoFractionExercise(rng) : threeFractionExercise(rng);
    }
    return {
      title: 'Fraction Arithmetic',
      statement: `Compute and write the result as a fraction in lowest terms (or an integer):\n\n${display(exercise.expression)}`,
      ...fracAnswer(exercise.result),
      hints: [exercise.hint],
      solution: aligned(exercise.lines),
      tags: ['fractions'],
      time: minutes(difficulty + 1),
    };
  },
};

// ---------- Exact division ----------

/** Show a decimal with exactly the digits needed. */
function decimalText(f: Fraction): string {
  const d = terminatingDecimal(f, 12);
  if (d === null) throw new Error('not a terminating decimal');
  return d;
}

export const exactDivision: ProblemGenerator = {
  id: 'exact-division',
  type: 'math',
  category: 'arithmetic',
  difficulties: [1, 2],
  generate(rng, difficulty) {
    const method = rng.pick(difficulty === 1 ? ['to-decimal', 'decimal-division'] : ['to-decimal', 'long-division', 'decimal-division']);

    if (method === 'to-decimal') {
      const den = rng.pick(difficulty === 1 ? [8, 16, 20, 25, 40, 50, 125] : [32, 64, 80, 160, 250, 320, 625]);
      let num = rng.int(1, 3 * den);
      while (gcd(num, den) !== 1) num = rng.int(1, 3 * den);
      const f = frac(num, den);
      let twos = 0;
      let fives = 0;
      for (let d = den; d % 2 === 0; d /= 2) twos++;
      for (let d = den; d % 5 === 0; d /= 5) fives++;
      const k = Math.max(twos, fives);
      const factor = 2 ** (k - twos) * 5 ** (k - fives);
      const value = decimalText(f);
      return {
        title: 'Fraction to Decimal',
        statement: `Write ${m(`\\dfrac{${num}}{${den}}`)} as an exact decimal.`,
        answer: m(value),
        accept: [value],
        hints: [`${m(t(den))} divides a power of ${m('10')}. Which one?`],
        solution: `Multiply the numerator and the denominator by ${m(t(factor))} to get a power of ten:\n\n${display(`\\frac{${num}}{${den}} = \\frac{${num} \\times ${t(factor)}}{${den} \\times ${t(factor)}} = \\frac{${t(num * factor)}}{${t(10 ** k)}} = ${value}`)}`,
        tags: ['mental math', 'decimals'],
        time: minutes(difficulty + 1),
      };
    }

    if (method === 'long-division') {
      const divisor = rng.int(13, 97);
      let quotient = rng.int(21, 199);
      while (quotient % 10 === 0) quotient = rng.int(21, 199);
      const dividend = divisor * quotient;
      const roundPart = 10 * Math.floor(quotient / 10);
      const rest = quotient - roundPart;
      const lines = [`${divisor} \\times ${roundPart} &= ${t(divisor * roundPart)}`];
      lines.push(`${t(dividend)} - ${t(divisor * roundPart)} &= ${divisor * rest} = ${divisor} \\times ${rest}`);
      return {
        title: 'Exact Division',
        statement: `Compute ${m(`${t(dividend)} \\div ${divisor}`)}. (The division is exact.)`,
        ...intAnswer(quotient),
        hints: [`Estimate first: ${m(`${divisor} \\times ${roundPart}`)} is close.`],
        solution: `${aligned(lines)}\n\nSo the quotient is ${m(`${roundPart} + ${rest} = ${quotient}`)}.`,
        tags: ['mental math', 'division'],
        time: minutes(3),
      };
    }

    // Decimal division: a / b where both are decimals and the quotient is a whole number.
    const divisorScaled = rng.pick(difficulty === 1 ? [4, 5, 8, 12, 15, 25, 35] : [6, 12, 16, 24, 35, 45, 75, 125]);
    const divisorDigits = rng.pick(difficulty === 1 ? [1, 2] : [2, 3]);
    const quotient = rng.int(difficulty === 1 ? 3 : 12, difficulty === 1 ? 60 : 250);
    const divisor = frac(divisorScaled, 10 ** divisorDigits);
    const dividend = mulF(divisor, frac(quotient));
    const shift = 10 ** divisorDigits;
    return {
      title: 'Dividing Decimals',
      statement: `Compute ${m(`${decimalText(dividend)} \\div ${decimalText(divisor)}`)}.`,
      ...intAnswer(quotient),
      hints: [`Multiply both numbers by ${m(t(shift))} so the divisor becomes a whole number.`],
      solution: `${m(`${decimalText(dividend)} \\div ${decimalText(divisor)} = ${decimalText(mulF(dividend, frac(shift)))} \\div ${divisorScaled} = ${quotient}`)}.`,
      tags: ['mental math', 'decimals', 'division'],
      time: minutes(difficulty + 1),
    };
  },
};

// ---------- Powers ----------

/** Repeated squaring: b^e as a product of b^(2^i) terms. */
function powerSteps(b: number, e: number): string[] {
  const squares: number[] = [];
  for (let p = 1; p <= e; p *= 2) squares.push(p);
  const used = squares.filter((p) => (e & p) !== 0).reverse();
  const term = (p: number) => (p === 1 ? `${b}` : `${b}^{${p}}`);
  const chain = squares
    .slice(1)
    .map((p) => `${b}^{${p}} = ${t(b ** p)}`)
    .join(', \\quad ');
  const lines: string[] = [];
  if (chain) lines.push(`&${chain}`);
  if (used.length > 1) {
    lines.push(`${b}^{${e}} &= ${used.map(term).join(' \\cdot ')} = ${used.map((p) => t(b ** p)).join(' \\cdot ')} = ${t(b ** e)}`);
  } else {
    lines.push(`${b}^{${e}} &= ${t(b ** e)}`);
  }
  return lines;
}

export const powers: ProblemGenerator = {
  id: 'powers',
  type: 'math',
  category: 'arithmetic',
  difficulties: [1, 2],
  generate(rng, difficulty) {
    if (difficulty === 1) {
      const [b, low, high] = rng.pick([
        [2, 9, 16],
        [3, 5, 8],
        [4, 5, 7],
        [5, 4, 7],
        [6, 4, 5],
        [7, 3, 4],
        [8, 3, 5],
        [9, 3, 4],
        [11, 3, 4],
        [12, 3, 3],
        [13, 3, 3],
        [15, 3, 3],
      ]);
      const e = rng.int(low, high);
      return {
        title: 'Compute a Power',
        statement: `Compute ${m(`${b}^{${e}}`)}.`,
        ...intAnswer(b ** e),
        hints: [`Square repeatedly: ${m(`${b}^2, ${b}^4, \\ldots`)}, then combine.`],
        solution: aligned(powerSteps(b, e)),
        tags: ['mental math', 'powers'],
        time: minutes(2),
      };
    }

    const method = rng.pick(['two-five', 'same-base', 'negative-exponent']);
    if (method === 'two-five') {
      const a = rng.int(3, 12);
      let c = rng.int(3, 12);
      while (c === a) c = rng.int(3, 12);
      const common = Math.min(a, c);
      const extraBase = a > c ? 2 : 5;
      const extra = Math.abs(a - c);
      const value = 2n ** BigInt(a) * 5n ** BigInt(c);
      return {
        title: 'Powers of 2 and 5',
        statement: `Compute ${m(`2^{${a}} \\times 5^{${c}}`)}.`,
        answer: m(texNumber(value)),
        accept: [value.toString()],
        hints: [m('2 \\times 5 = 10') + ': pair up the factors.'],
        solution: m(`2^{${a}} \\times 5^{${c}} = (2 \\times 5)^{${common}} \\times ${extraBase}^{${extra}} = 10^{${common}} \\times ${t(extraBase ** extra)} = ${texNumber(value)}`) + '.',
        tags: ['powers', 'exponent rules'],
        time: minutes(2),
      };
    }
    if (method === 'same-base') {
      const [prime, family] = rng.pick<[number, number[]]>([
        [2, [4, 8, 16, 32]],
        [3, [9, 27, 81]],
        [5, [25, 125]],
      ]);
      const logOf = (n: number) => Math.round(Math.log(n) / Math.log(prime));
      // x^p * y^q / z^r = prime^k with a small positive k.
      for (let attempt = 0; ; attempt++) {
        if (attempt > 1000) throw new Error('no exponent combination found');
        const [x, y, z] = [rng.pick(family), rng.pick(family), rng.pick(family)];
        const [p, q, r] = [rng.int(2, 6), rng.int(2, 6), rng.int(2, 6)];
        const k = logOf(x) * p + logOf(y) * q - logOf(z) * r;
        const maxK = prime === 2 ? 12 : prime === 3 ? 7 : 5;
        const cancels = (z === x && r === p) || (z === y && r === q);
        if (k < 1 || k > maxK || x === y || cancels) continue;
        return {
          title: 'Exponent Rules',
          statement: `Compute ${m(`\\dfrac{${x}^{${p}} \\times ${y}^{${q}}}{${z}^{${r}}}`)}.`,
          ...intAnswer(prime ** k),
          hints: [`Write every base as a power of ${m(String(prime))}.`],
          solution: m(`\\frac{${x}^{${p}} \\times ${y}^{${q}}}{${z}^{${r}}} = \\frac{${prime}^{${logOf(x) * p}} \\times ${prime}^{${logOf(y) * q}}}{${prime}^{${logOf(z) * r}}} = ${prime}^{${k}} = ${t(prime ** k)}`) + '.',
          tags: ['powers', 'exponent rules'],
          time: minutes(2),
        };
      }
    }
    // Negative exponent of a fraction.
    const a = rng.int(2, 5);
    let b = rng.int(2, 7);
    while (gcd(a, b) !== 1) b = rng.int(2, 7);
    const n = rng.int(2, a + b <= 7 ? 4 : 3);
    const value = frac(b ** n, a ** n);
    return {
      title: 'Negative Exponent',
      statement: `Compute ${m(`\\left(\\dfrac{${a}}{${b}}\\right)^{-${n}}`)} as a fraction in lowest terms.`,
      ...fracAnswer(value),
      hints: [m('x^{-n} = \\left(\\tfrac{1}{x}\\right)^n') + '.'],
      solution: m(`\\left(\\frac{${a}}{${b}}\\right)^{-${n}} = \\left(\\frac{${b}}{${a}}\\right)^{${n}} = \\frac{${b}^{${n}}}{${a}^{${n}}} = ${fracTex(value)}`) + '.',
      tags: ['powers', 'fractions'],
      time: minutes(2),
    };
  },
};

// ---------- Order of operations ----------

interface Evaluation {
  expression: string;
  /** The expression after each step of evaluation; the last entry is the value. */
  steps: string[];
  value: number;
}

function orderOfOperationsTemplates(rng: Rng, difficulty: number): Evaluation {
  const r = (low: number, high: number) => rng.int(low, high);
  const template = difficulty === 1 ? rng.int(0, 4) : rng.int(5, 8);
  switch (template) {
    case 0: {
      const [a, b, c, d] = [r(2, 30), r(2, 9), r(2, 12), r(1, 20)];
      return {
        expression: `${a} + ${b} \\times ${c} - ${d}`,
        steps: [`${a} + ${b * c} - ${d}`, `${a + b * c} - ${d}`, `${a + b * c - d}`],
        value: a + b * c - d,
      };
    }
    case 1: {
      const [a, b, c, e, k] = [r(2, 12), r(2, 12), r(2, 9), r(2, 9), r(2, 9)];
      const d = e * k;
      const v = (a + b) * c - k;
      return {
        expression: `(${a} + ${b}) \\times ${c} - ${d} \\div ${e}`,
        steps: [`${a + b} \\times ${c} - ${d} \\div ${e}`, `${(a + b) * c} - ${k}`, `${v}`],
        value: v,
      };
    }
    case 2: {
      const [a, c, k, d, e] = [r(20, 60), r(2, 9), r(2, 9), r(2, 9), r(2, 9)];
      const b = c * k;
      const v = a - k + d * e;
      return {
        expression: `${a} - ${b} \\div ${c} + ${d} \\times ${e}`,
        steps: [`${a} - ${k} + ${d * e}`, `${a - k} + ${d * e}`, `${v}`],
        value: v,
      };
    }
    case 3: {
      const [a, b, d] = [r(3, 12), r(3, 12), r(1, 30)];
      let c = r(2, 9);
      while (c * c >= a * b) c = r(2, 9);
      const v = a * b - c * c + d;
      return {
        expression: `${a} \\times ${b} - ${c}^2 + ${d}`,
        steps: [`${a} \\times ${b} - ${c * c} + ${d}`, `${a * b} - ${c * c} + ${d}`, `${a * b - c * c} + ${d}`, `${v}`],
        value: v,
      };
    }
    case 4: {
      const diff = r(2, 9);
      const b = r(2, 20);
      const a = b + diff;
      const divisors = [2, 3, 4, 6, 8, 9, 12].filter((x) => (diff * diff) % x === 0 && x !== diff * diff);
      const c = divisors.length > 0 ? rng.pick(divisors) : diff;
      const d = r(1, 20);
      const v = (diff * diff) / c + d;
      return {
        expression: `(${a} - ${b})^2 \\div ${c} + ${d}`,
        steps: [`${diff}^2 \\div ${c} + ${d}`, `${diff * diff} \\div ${c} + ${d}`, `${(diff * diff) / c} + ${d}`, `${v}`],
        value: v,
      };
    }
    case 5: {
      // a - b * (c - d)^2 / e + f
      const [b, d, diff] = [r(2, 9), r(1, 9), r(2, 5)];
      const c = d + diff;
      const product = b * diff * diff;
      const divisors = [2, 3, 4, 5, 6, 8, 9].filter((x) => product % x === 0);
      const e = divisors.length > 0 ? rng.pick(divisors) : b;
      const a = r(product / e + 5, product / e + 60);
      const f = r(2, 30);
      const v = a - product / e + f;
      return {
        expression: `${a} - ${b} \\times (${c} - ${d})^2 \\div ${e} + ${f}`,
        steps: [
          `${a} - ${b} \\times ${diff * diff} \\div ${e} + ${f}`,
          `${a} - ${product} \\div ${e} + ${f}`,
          `${a} - ${product / e} + ${f}`,
          `${v}`,
        ],
        value: v,
      };
    }
    case 6: {
      // [(a + b) * c - d] / e - f^2
      const [a, b, c, e, f] = [r(5, 15), r(5, 15), r(3, 9), r(3, 9), r(2, 6)];
      const top = (a + b) * c;
      const q = r(Math.max(2, Math.ceil((top - 60) / e)), Math.floor((top - 1) / e));
      const d = top - q * e;
      const v = q - f * f;
      return {
        expression: `\\big[(${a} + ${b}) \\times ${c} - ${d}\\big] \\div ${e} - ${f}^2`,
        steps: [`\\big[${a + b} \\times ${c} - ${d}\\big] \\div ${e} - ${f * f}`, `${top - d} \\div ${e} - ${f * f}`, `${q} - ${f * f}`, `${v}`],
        value: v,
      };
    }
    case 7: {
      // a / b * c - (d - e * f): division and multiplication left to right.
      const [b, k, c, e, f] = [r(2, 9), r(2, 12), r(2, 9), r(2, 6), r(2, 6)];
      const a = b * k;
      const d = e * f + r(1, 20);
      const v = k * c - (d - e * f);
      return {
        expression: `${a} \\div ${b} \\times ${c} - (${d} - ${e} \\times ${f})`,
        steps: [`${a} \\div ${b} \\times ${c} - (${d} - ${e * f})`, `${a} \\div ${b} \\times ${c} - ${d - e * f}`, `${k} \\times ${c} - ${d - e * f}`, `${k * c} - ${d - e * f}`, `${v}`],
        value: v,
      };
    }
    default: {
      // a^2 - (b - c * d) * e + f / g
      const [a, c, d, e, g, k] = [r(4, 12), r(2, 5), r(2, 5), r(2, 6), r(2, 9), r(2, 9)];
      const b = c * d + r(1, 6);
      const f = g * k;
      const inner = b - c * d;
      const v = a * a - inner * e + k;
      return {
        expression: `${a}^2 - (${b} - ${c} \\times ${d}) \\times ${e} + ${f} \\div ${g}`,
        steps: [`${a}^2 - (${b} - ${c * d}) \\times ${e} + ${f} \\div ${g}`, `${a * a} - ${inner} \\times ${e} + ${k}`, `${a * a} - ${inner * e} + ${k}`, `${v}`],
        value: v,
      };
    }
  }
}

export const orderOfOperations: ProblemGenerator = {
  id: 'order-of-operations',
  type: 'math',
  category: 'arithmetic',
  difficulties: [1, 2],
  generate(rng, difficulty) {
    const e = orderOfOperationsTemplates(rng, difficulty);
    return {
      title: 'Order of Operations',
      statement: `Evaluate:\n\n${display(e.expression)}`,
      ...intAnswer(e.value),
      hints: ['Parentheses first, then powers, then multiplication and division from left to right, then addition and subtraction from left to right.'],
      solution: aligned([`${e.expression} &= ${e.steps[0]}`, ...e.steps.slice(1).map((s) => `&= ${s}`)]),
      tags: ['order of operations'],
      time: minutes(difficulty + 1),
    };
  },
};

// ---------- Compute exactly with a shortcut ----------

interface Shortcut {
  title: string;
  expression: string;
  answer: Fraction;
  hints: string[];
  solution: string;
  tag: string;
}

function shortcutProblem(rng: Rng, difficulty: number): Shortcut {
  const variants: Record<number, string[]> = {
    1: ['gauss', 'odd-sum', 'difference-of-squares'],
    2: ['consecutive-squares', 'sum-of-squares', 'powers-of-two', 'telescoping', 'alternating'],
    3: ['product-telescoping', 'odd-telescoping', 'four-consecutive', 'sum-of-cubes', 'cube-quotient', 'consecutive-products'],
  };
  const variant = rng.pick(variants[difficulty]);

  switch (variant) {
    case 'gauss': {
      const n = rng.int(20, 100);
      let s = 0;
      for (let k = 1; k <= n; k++) s += k;
      return {
        title: 'Sum of the First n Integers',
        expression: `1 + 2 + 3 + \\cdots + ${n}`,
        answer: frac(s),
        hints: ['Pair the first and last terms, the second and second-to-last, and so on.'],
        solution: m(`1 + 2 + \\cdots + n = \\frac{n(n + 1)}{2}`) + `, so the sum is ${m(`\\frac{${n} \\times ${n + 1}}{2} = ${t(s)}`)}.`,
        tag: 'series',
      };
    }
    case 'odd-sum': {
      const n = rng.int(10, 50);
      let s = 0;
      for (let k = 1; k <= n; k++) s += 2 * k - 1;
      return {
        title: 'Sum of Odd Numbers',
        expression: `1 + 3 + 5 + \\cdots + ${2 * n - 1}`,
        answer: frac(s),
        hints: ['Compute the first few partial sums: 1, 4, 9, ...'],
        solution: `The sum of the first ${m('n')} odd numbers is ${m('n^2')}. Here ${m(`2n - 1 = ${2 * n - 1}`)}, so ${m(`n = ${n}`)} and the sum is ${m(`${n}^2 = ${t(s)}`)}.`,
        tag: 'series',
      };
    }
    case 'difference-of-squares': {
      const total = rng.pick([50, 100, 100, 200]);
      const a = rng.int(total / 2 + 3, total - 5);
      const b = total - a;
      const value = a * a - b * b;
      return {
        title: 'Difference of Squares',
        expression: `${a}^2 - ${b}^2`,
        answer: frac(value),
        hints: [m('x^2 - y^2 = (x - y)(x + y)') + '.'],
        solution: m(`${a}^2 - ${b}^2 = (${a} - ${b})(${a} + ${b}) = ${a - b} \\times ${total} = ${t(value)}`) + '.',
        tag: 'difference of squares',
      };
    }
    case 'consecutive-squares': {
      const n = rng.int(101, 9999);
      const value = n * n - (n - 1) * (n - 1);
      return {
        title: 'Difference of Squares',
        expression: `${t(n)}^2 - ${t(n - 1)}^2`,
        answer: frac(value),
        hints: [m('x^2 - y^2 = (x - y)(x + y)') + '.'],
        solution: m(`${t(n)}^2 - ${t(n - 1)}^2 = (${t(n)} - ${t(n - 1)})(${t(n)} + ${t(n - 1)}) = 1 \\times ${t(2 * n - 1)} = ${t(value)}`) + '.',
        tag: 'difference of squares',
      };
    }
    case 'sum-of-squares': {
      const n = rng.int(10, 24);
      let s = 0;
      for (let k = 1; k <= n; k++) s += k * k;
      return {
        title: 'Sum of Squares',
        expression: `1^2 + 2^2 + 3^2 + \\cdots + ${n}^2`,
        answer: frac(s),
        hints: [m('\\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}') + '.'],
        solution: m(`\\sum_{k=1}^{${n}} k^2 = \\frac{${n} \\times ${n + 1} \\times ${2 * n + 1}}{6} = ${t(s)}`) + '.',
        tag: 'series',
      };
    }
    case 'powers-of-two': {
      const base = rng.pick([2, 2, 3]);
      const n = base === 2 ? rng.int(8, 20) : rng.int(5, 10);
      let s = 0;
      for (let k = 0; k <= n; k++) s += base ** k;
      const formula = base === 2 ? `2^{${n + 1}} - 1 = ${t(2 ** (n + 1))} - 1` : `\\frac{3^{${n + 1}} - 1}{2} = \\frac{${t(3 ** (n + 1))} - 1}{2}`;
      return {
        title: 'Geometric Sum',
        expression: `1 + ${base} + ${base}^2 + \\cdots + ${base}^{${n}}`,
        answer: frac(s),
        hints: [`Call the sum ${m('S')} and compare ${m(`${base}S`)} with ${m('S')}.`],
        solution: `${m(`${base}S - S`)} telescopes to ${m(`${base}^{${n + 1}} - 1`)}, so ${m(`S = ${formula} = ${t(s)}`)}.`,
        tag: 'geometric series',
      };
    }
    case 'telescoping': {
      const n = rng.int(9, 99);
      let s = frac(0);
      for (let k = 1; k <= n; k++) s = addF(s, frac(1, k * (k + 1)));
      return {
        title: 'Telescoping Sum',
        expression: `\\frac{1}{1 \\cdot 2} + \\frac{1}{2 \\cdot 3} + \\frac{1}{3 \\cdot 4} + \\cdots + \\frac{1}{${n} \\cdot ${n + 1}}`,
        answer: s,
        hints: [m('\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}') + '.'],
        solution: `Each term is ${m('\\frac{1}{k} - \\frac{1}{k+1}')}, so the sum telescopes to ${m(`1 - \\frac{1}{${n + 1}} = ${fracTex(s)}`)}.`,
        tag: 'telescoping',
      };
    }
    case 'alternating': {
      const n = rng.int(50, 200);
      let s = 0;
      for (let k = 1; k <= n; k++) s += k % 2 === 1 ? k : -k;
      const pairs = Math.floor(n / 2);
      const explanation =
        n % 2 === 0
          ? `Group the terms in pairs ${m('(1 - 2) + (3 - 4) + \\cdots')}: there are ${m(String(pairs))} pairs, each equal to ${m('-1')}, so the sum is ${m(String(s))}.`
          : `Group the terms after the first in pairs ${m('1 + (-2 + 3) + (-4 + 5) + \\cdots')}: there are ${m(String(pairs))} pairs, each equal to ${m('1')}, so the sum is ${m(`1 + ${pairs} = ${s}`)}.`;
      return {
        title: 'Alternating Sum',
        expression: `1 - 2 + 3 - 4 + \\cdots ${n % 2 === 0 ? '-' : '+'} ${n}`,
        answer: frac(s),
        hints: ['Group neighboring terms in pairs.'],
        solution: explanation,
        tag: 'series',
      };
    }
    case 'product-telescoping': {
      const n = rng.int(10, 100);
      let p = frac(1);
      for (let k = 2; k <= n; k++) p = mulF(p, frac(k * k - 1, k * k));
      return {
        title: 'Telescoping Product',
        expression: `\\left(1 - \\frac{1}{2^2}\\right)\\left(1 - \\frac{1}{3^2}\\right)\\left(1 - \\frac{1}{4^2}\\right)\\cdots\\left(1 - \\frac{1}{${n}^2}\\right)`,
        answer: p,
        hints: [m('1 - \\frac{1}{k^2} = \\frac{(k-1)(k+1)}{k \\cdot k}') + '.', 'Split the product into two telescoping products.'],
        solution: `${m('1 - \\frac{1}{k^2} = \\frac{k-1}{k} \\cdot \\frac{k+1}{k}')}. The product of ${m('\\frac{k-1}{k}')} for ${m(`k = 2, \\ldots, ${n}`)} is ${m(`\\frac{1}{${n}}`)}, and the product of ${m('\\frac{k+1}{k}')} is ${m(`\\frac{${n + 1}}{2}`)}. So the answer is ${m(`\\frac{${n + 1}}{${2 * n}} = ${fracTex(p)}`)}.`,
        tag: 'telescoping',
      };
    }
    case 'odd-telescoping': {
      const n = rng.int(8, 60);
      let s = frac(0);
      for (let k = 1; k <= n; k++) s = addF(s, frac(1, (2 * k - 1) * (2 * k + 1)));
      return {
        title: 'Telescoping Sum',
        expression: `\\frac{1}{1 \\cdot 3} + \\frac{1}{3 \\cdot 5} + \\frac{1}{5 \\cdot 7} + \\cdots + \\frac{1}{${2 * n - 1} \\cdot ${2 * n + 1}}`,
        answer: s,
        hints: [m('\\frac{1}{(2k-1)(2k+1)} = \\frac{1}{2}\\left(\\frac{1}{2k-1} - \\frac{1}{2k+1}\\right)') + '.'],
        solution: `Each term is ${m('\\frac{1}{2}\\left(\\frac{1}{2k-1} - \\frac{1}{2k+1}\\right)')}, so the sum telescopes to ${m(`\\frac{1}{2}\\left(1 - \\frac{1}{${2 * n + 1}}\\right) = ${fracTex(s)}`)}.`,
        tag: 'telescoping',
      };
    }
    case 'four-consecutive': {
      const n = rng.int(10, 40);
      const inside = n * (n + 1) * (n + 2) * (n + 3) + 1;
      const root = Math.round(Math.sqrt(inside));
      if (root * root !== inside) throw new Error('not a perfect square');
      return {
        title: 'Product of Four Consecutive Integers',
        expression: `\\sqrt{${n} \\cdot ${n + 1} \\cdot ${n + 2} \\cdot ${n + 3} + 1}`,
        answer: frac(root),
        hints: ['Pair the outer two factors and the inner two factors.', m('n(n+3) = n^2 + 3n') + ' and ' + m('(n+1)(n+2) = n^2 + 3n + 2') + '.'],
        solution: `With ${m('x = n^2 + 3n')}, the product is ${m('x(x + 2)')}, so the expression under the root is ${m('x^2 + 2x + 1 = (x + 1)^2')}. For ${m(`n = ${n}`)}: ${m(`x + 1 = ${n * n} + ${3 * n} + 1 = ${root}`)}.`,
        tag: 'algebraic identity',
      };
    }
    case 'sum-of-cubes': {
      const n = rng.int(10, 30);
      let s = 0;
      for (let k = 1; k <= n; k++) s += k ** 3;
      return {
        title: 'Sum of Cubes',
        expression: `1^3 + 2^3 + 3^3 + \\cdots + ${n}^3`,
        answer: frac(s),
        hints: ['Compute the first few partial sums: 1, 9, 36, 100. What do you notice?'],
        solution: m(`1^3 + \\cdots + n^3 = \\left(\\frac{n(n+1)}{2}\\right)^2`) + `, so the sum is ${m(`${t((n * (n + 1)) / 2)}^2 = ${t(s)}`)}.`,
        tag: 'series',
      };
    }
    case 'cube-quotient': {
      const a = rng.int(100, 2025);
      const b = rng.int(2, 9);
      const numerator = BigInt(a) ** 3n + BigInt(b) ** 3n;
      const denominator = BigInt(a * a - a * b + b * b);
      if (numerator % denominator !== 0n) throw new Error('not exact');
      const value = Number(numerator / denominator);
      return {
        title: 'Sum of Cubes Quotient',
        expression: `\\frac{${t(a)}^3 + ${b}^3}{${t(a)}^2 - ${t(a)} \\cdot ${b} + ${b}^2}`,
        answer: frac(value),
        hints: ['Factor the numerator.', m('x^3 + y^3 = (x + y)(x^2 - xy + y^2)') + '.'],
        solution: `Since ${m('x^3 + y^3 = (x + y)(x^2 - xy + y^2)')}, the quotient is ${m(`x + y = ${t(a)} + ${b} = ${t(value)}`)}.`,
        tag: 'algebraic identity',
      };
    }
    default: {
      // consecutive-products: 1*2 + 2*3 + ... + n(n+1)
      const n = rng.int(10, 30);
      let s = 0;
      for (let k = 1; k <= n; k++) s += k * (k + 1);
      return {
        title: 'Sum of Consecutive Products',
        expression: `1 \\cdot 2 + 2 \\cdot 3 + 3 \\cdot 4 + \\cdots + ${n} \\cdot ${n + 1}`,
        answer: frac(s),
        hints: [m('k(k+1) = \\frac{k(k+1)(k+2) - (k-1)k(k+1)}{3}') + '.'],
        solution: `Each term is ${m('\\frac{1}{3}\\big[k(k+1)(k+2) - (k-1)k(k+1)\\big]')}, so the sum telescopes to ${m(`\\frac{n(n+1)(n+2)}{3} = \\frac{${n} \\cdot ${n + 1} \\cdot ${n + 2}}{3} = ${t(s)}`)}.`,
        tag: 'telescoping',
      };
    }
  }
}

export const computeWithShortcut: ProblemGenerator = {
  id: 'compute-with-shortcut',
  type: 'math',
  category: 'arithmetic',
  difficulties: [1, 2, 3],
  generate(rng, difficulty) {
    const p = shortcutProblem(rng, difficulty);
    return {
      title: p.title,
      statement: `Compute exactly${p.answer.den !== 1 ? ' (as a fraction in lowest terms)' : ''}:\n\n${display(p.expression)}`,
      ...fracAnswer(p.answer),
      hints: p.hints,
      solution: p.solution,
      tags: ['mental math', p.tag],
      time: minutes(difficulty === 3 ? 5 : difficulty + 1),
    };
  },
};

export const ARITHMETIC_GENERATORS = [
  mentalMultiplication,
  squaresNearBase,
  percentages,
  fractionArithmetic,
  exactDivision,
  powers,
  orderOfOperations,
  computeWithShortcut,
];
