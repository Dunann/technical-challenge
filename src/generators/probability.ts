// math / course: discrete probability drills (expectation and variance, binomial
// probabilities, Bayes' rule) with exact fractions.

import type { Rng } from '../lib/rng';
import type { ProblemGenerator } from './types';
import {
  addF,
  binom,
  display,
  divF,
  frac,
  fracAnswer,
  fracTex,
  lcmOf,
  m,
  minutes,
  mulF,
  powF,
  subF,
  sumF,
  texNumber,
  type Fraction,
} from './helpers';

const t = texNumber;
const f = fracTex;
const squared = (x: Fraction) => (x.den === 1 && x.num >= 0 ? `${x.num}^2` : `\\left(${f(x)}\\right)^2`);

// ---------- Expected value and variance ----------

interface Distribution {
  values: number[];
  probabilities: Fraction[];
}

/** A random distribution on a few distinct integers with probabilities k / denominator. */
function randomDistribution(rng: Rng, size: number, low: number, high: number): Distribution {
  const values = rng.sample(Array.from({ length: high - low + 1 }, (_, i) => low + i), size).sort((a, b) => a - b);
  const denominator = rng.pick([4, 5, 6, 8, 10, 12].filter((d) => d >= size));
  // Split the denominator into `size` positive parts.
  const cuts = rng.sample(Array.from({ length: denominator - 1 }, (_, i) => i + 1), size - 1).sort((a, b) => a - b);
  const parts = [...cuts, denominator].map((c, i) => c - (i === 0 ? 0 : cuts[i - 1]));
  return { values, probabilities: parts.map((p) => frac(p, denominator)) };
}

export function expectation(d: Distribution, g: (x: number) => number = (x) => x): Fraction {
  return sumF(d.values.map((x, i) => mulF(frac(g(x)), d.probabilities[i])));
}

export function variance(d: Distribution): Fraction {
  const mean = expectation(d);
  return subF(expectation(d, (x) => x * x), mulF(mean, mean));
}

function distributionTable(d: Distribution, name = 'X'): string {
  const cols = 'c'.repeat(d.values.length);
  return display(`\\begin{array}{c|${cols}} x & ${d.values.join(' & ')} \\\\ \\hline P(${name} = x) & ${d.probabilities.map((p) => f(p)).join(' & ')} \\end{array}`);
}

function sumTex(d: Distribution, square = false): string {
  return d.values.map((x, i) => `${x < 0 ? `(${x})` : x}${square ? '^2' : ''} \\cdot ${f(d.probabilities[i])}`).join(' + ');
}

export const expectedValueVariance: ProblemGenerator = {
  id: 'expected-value-variance',
  type: 'math',
  category: 'course',
  difficulties: [2, 3, 4],
  generate(rng, difficulty) {
    const base = { tags: ['probability', 'expectation', 'variance'], time: minutes(difficulty === 2 ? 3 : difficulty === 3 ? 5 : 10) };
    if (difficulty <= 3) {
      const d = randomDistribution(rng, rng.int(3, 4), difficulty === 2 ? 0 : -4, difficulty === 2 ? 10 : 8);
      const mean = expectation(d);
      const statement = `A random variable ${m('X')} has the distribution\n\n${distributionTable(d)}`;
      if (difficulty === 2) {
        return {
          ...base,
          title: 'Expected Value',
          statement: `${statement}\n\nFind ${m('\\E[X]')}.`,
          ...fracAnswer(mean),
          hints: [m('\\E[X] = \\sum_x x \\, P(X = x)') + '.'],
          solution: m(`\\E[X] = ${sumTex(d)} = ${f(mean)}`) + '.',
        };
      }
      const second = expectation(d, (x) => x * x);
      const v = variance(d);
      return {
        ...base,
        title: 'Variance of a Discrete Distribution',
        statement: `${statement}\n\nFind ${m('\\Var(X)')}.`,
        ...fracAnswer(v),
        hints: [m('\\Var(X) = \\E[X^2] - (\\E[X])^2') + '.'],
        solution: `${m(`\\E[X] = ${sumTex(d)} = ${f(mean)}`)} and ${m(`\\E[X^2] = ${sumTex(d, true)} = ${f(second)}`)}. So ${m(`\\Var(X) = ${f(second)} - ${squared(mean)} = ${f(v)}`)}.`,
      };
    }
    // Level 4: variance of a linear combination of independent variables.
    const x = randomDistribution(rng, rng.int(2, 3), -3, 6);
    const y = randomDistribution(rng, rng.int(2, 3), -3, 6);
    const a = rng.pick([2, 3, -2, -3]);
    const b = rng.pick([1, 2, -1, -2, 4]);
    const vx = variance(x);
    const vy = variance(y);
    const total = addF(mulF(frac(a * a), vx), mulF(frac(b * b), vy));
    const combination = `${a}X ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}Y`;
    return {
      ...base,
      title: 'Variance of a Linear Combination',
      statement: `Independent random variables ${m('X')} and ${m('Y')} have the distributions\n\n${distributionTable(x, 'X')}\n\n${distributionTable(y, 'Y')}\n\nFind ${m(`\\Var(${combination})`)}.`,
      ...fracAnswer(total),
      hints: [`For independent variables, ${m('\\Var(aX + bY) = a^2 \\Var(X) + b^2 \\Var(Y)')}.`, m('\\Var(X) = \\E[X^2] - (\\E[X])^2') + '.'],
      solution: `${m(`\\Var(X) = ${f(expectation(x, (v) => v * v))} - ${squared(expectation(x))} = ${f(vx)}`)} and ${m(`\\Var(Y) = ${f(expectation(y, (v) => v * v))} - ${squared(expectation(y))} = ${f(vy)}`)}. By independence, ${m(`\\Var(${combination}) = ${a * a} \\cdot ${f(vx)} + ${b * b} \\cdot ${f(vy)} = ${f(total)}`)}.`,
    };
  },
};

// ---------- Binomial probabilities ----------

interface Scenario {
  p: Fraction;
  /** Describes n trials, e.g. "A fair coin is tossed 6 times." */
  setup: (n: number) => string;
  /** The success event in singular and plural form, e.g. "head" and "heads". */
  one: string;
  success: string;
}

const SCENARIOS: Scenario[] = [
  { p: frac(1, 2), setup: (n) => `A fair coin is tossed ${n} times.`, one: 'head', success: 'heads' },
  { p: frac(1, 6), setup: (n) => `A fair die is rolled ${n} times.`, one: 'six', success: 'sixes' },
  { p: frac(1, 3), setup: (n) => `A fair die is rolled ${n} times. Call a roll of 1 or 2 a success.`, one: 'success', success: 'successes' },
  { p: frac(1, 4), setup: (n) => `A student guesses at random on ${n} multiple-choice questions, each with 4 choices and one correct answer.`, one: 'correct answer', success: 'correct answers' },
  { p: frac(3, 5), setup: (n) => `A basketball player makes each free throw with probability ${m('\\tfrac{3}{5}')}, independently, and takes ${n} free throws.`, one: 'made free throw', success: 'made free throws' },
  { p: frac(2, 3), setup: (n) => `An archer hits the target with probability ${m('\\tfrac{2}{3}')} on each shot, independently, and shoots ${n} times.`, one: 'hit', success: 'hits' },
  { p: frac(3, 4), setup: (n) => `Each of ${n} independent light bulbs works with probability ${m('\\tfrac{3}{4}')}.`, one: 'working bulb', success: 'working bulbs' },
];

export function binomialPmf(n: number, p: Fraction, k: number): Fraction {
  return mulF(frac(binom(n, k)), mulF(powF(p, k), powF(subF(frac(1), p), n - k)));
}

export const binomialProbability: ProblemGenerator = {
  id: 'binomial-probability',
  type: 'math',
  category: 'course',
  difficulties: [2, 3, 4],
  generate(rng, difficulty) {
    const s = rng.pick(SCENARIOS);
    const q = subF(frac(1), s.p);
    const n = difficulty === 2 ? rng.int(3, 6) : difficulty === 3 ? rng.int(4, 8) : rng.int(6, 10);
    const base = { tags: ['probability', 'binomial distribution'], time: minutes(difficulty === 2 ? 3 : difficulty === 3 ? 6 : 10) };
    const term = (k: number) => `\\binom{${n}}{${k}}\\left(${f(s.p)}\\right)^{${k}}\\left(${f(q)}\\right)^{${n - k}}`;
    const count = (k: number) => `${k} ${k === 1 ? s.one : s.success}`;
    const ask = (event: string) => `${s.setup(n)} What is the probability of ${event}? Give the answer as a fraction in lowest terms.`;

    if (difficulty === 2) {
      const k = rng.int(1, n - 1);
      const p = binomialPmf(n, s.p, k);
      return {
        ...base,
        title: 'A Binomial Probability',
        statement: ask(`exactly ${count(k)}`),
        ...fracAnswer(p),
        hints: [`The number of ${s.success} is binomial with ${m(`n = ${n}`)} and ${m(`p = ${f(s.p)}`)}.`],
        solution: m(`P(X = ${k}) = ${term(k)} = ${f(p)}`) + '.',
      };
    }

    if (difficulty === 3) {
      const variant = rng.pick(['at-least-one', 'at-least', 'at-most']);
      if (variant === 'at-least-one') {
        const p = subF(frac(1), powF(q, n));
        return {
          ...base,
          title: 'At Least One Success',
          statement: ask(`at least one ${s.one}`),
          ...fracAnswer(p),
          hints: ['Use the complement: no successes at all.'],
          solution: m(`P(X \\ge 1) = 1 - P(X = 0) = 1 - \\left(${f(q)}\\right)^{${n}} = ${f(p)}`) + '.',
        };
      }
      const k = variant === 'at-least' ? rng.int(n - 2, n - 1) : rng.int(1, 2);
      const ks = variant === 'at-least' ? Array.from({ length: n - k + 1 }, (_, i) => k + i) : Array.from({ length: k + 1 }, (_, i) => i);
      const parts = ks.map((j) => binomialPmf(n, s.p, j));
      const p = sumF(parts);
      return {
        ...base,
        title: 'A Binomial Tail Probability',
        statement: ask(`${variant === 'at-least' ? 'at least' : 'at most'} ${count(k)}`),
        ...fracAnswer(p),
        hints: [`Add ${m('P(X = j)')} for ${m(`j = ${ks.join(', ')}`)}.`],
        solution: `${m(`P(X ${variant === 'at-least' ? '\\ge' : '\\le'} ${k}) = ${ks.map((j) => `P(X = ${j})`).join(' + ')}`)}, with ${m(`P(X = j) = \\binom{${n}}{j} \\left(${f(s.p)}\\right)^j \\left(${f(q)}\\right)^{${n} - j}`)}. This gives ${m(`${parts.map((x) => f(x)).join(' + ')} = ${f(p)}`)}.`,
      };
    }

    if (rng.chance(0.5)) {
      // Even number of successes: (1 + (q - p)^n) / 2.
      let even = frac(0);
      for (let k = 0; k <= n; k += 2) even = addF(even, binomialPmf(n, s.p, k));
      const diff = subF(q, s.p);
      const check = divF(addF(frac(1), powF(diff, n)), frac(2));
      if (check.num !== even.num || check.den !== even.den) throw new Error('parity identity failed');
      return {
        ...base,
        title: 'Probability of an Even Count',
        statement: ask(`an even number of ${s.success} (zero counts as even)`),
        ...fracAnswer(even),
        hints: [`Expand ${m('(q + p)^n')} and ${m('(q - p)^n')} with the binomial theorem and add them.`],
        solution: `With ${m(`p = ${f(s.p)}`)} and ${m(`q = ${f(q)}`)}, ${m('(q + p)^n + (q - p)^n')} keeps exactly the terms with an even number of successes, twice. So ${m(`P(\\text{even}) = \\frac{1 + (q - p)^{${n}}}{2} = \\frac{1 + \\left(${f(diff)}\\right)^{${n}}}{2} = ${f(even)}`)}.`,
      };
    }
    const lo = rng.int(1, Math.floor(n / 2));
    const hi = rng.int(lo + 1, Math.min(n - 1, lo + 3));
    const ks = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const parts = ks.map((j) => binomialPmf(n, s.p, j));
    const p = sumF(parts);
    return {
      ...base,
      title: 'A Binomial Range Probability',
      statement: ask(`between ${lo} and ${hi} ${s.success}, inclusive`),
      ...fracAnswer(p),
      hints: [`Add the binomial probabilities for ${m(`k = ${ks.join(', ')}`)}, over the common denominator ${m(t(powF(s.p, 1).den ** n))}.`],
      solution: `Over the common denominator ${m(`${s.p.den}^{${n}} = ${t(s.p.den ** n)}`)}, ${m(`P(X = k) = \\binom{${n}}{k} \\cdot ${s.p.num}^{k} \\cdot ${q.num}^{${n} - k} / ${t(s.p.den ** n)}`)}. The numerators for ${m(`k = ${ks.join(', ')}`)} are ${m(ks.map((k) => t(binom(n, k) * s.p.num ** k * q.num ** (n - k))).join(', '))}, so the probability is ${m(`${f(p)}`)}.`,
    };
  },
};

// ---------- Bayes' rule ----------

const percentText = (p: Fraction) => {
  const value = (p.num * 100) / p.den;
  return `${Number.isInteger(value) ? value : value.toFixed(1)}%`;
};

export const bayesRule: ProblemGenerator = {
  id: 'bayes-rule',
  type: 'math',
  category: 'course',
  difficulties: [2, 3, 4],
  generate(rng, difficulty) {
    const variants: Record<number, string[]> = {
      2: ['medical', 'machines'],
      3: ['medical', 'coins', 'three-machines'],
      4: ['two-tests', 'biased-coin', 'three-machines'],
    };
    const variant = rng.pick(variants[difficulty]);
    const base = { tags: ['probability', 'bayes rule', 'conditional probability'], time: minutes(difficulty === 2 ? 4 : difficulty === 3 ? 6 : 10) };

    if (variant === 'medical' || variant === 'two-tests') {
      const prevalence = rng.pick([frac(1, 100), frac(1, 50), frac(1, 20), frac(1, 10), frac(1, 200)]);
      const sensitivity = rng.pick([frac(9, 10), frac(19, 20), frac(99, 100), frac(4, 5)]);
      const falsePositive = rng.pick([frac(1, 20), frac(1, 10), frac(1, 50), frac(1, 100)]);
      const tests = variant === 'two-tests' ? 2 : 1;
      const sick = mulF(prevalence, powF(sensitivity, tests));
      const healthy = mulF(subF(frac(1), prevalence), powF(falsePositive, tests));
      const posterior = divF(sick, addF(sick, healthy));
      const population = lcmOf([sick.den, healthy.den, prevalence.den]);
      const sickCount = (sick.num * population) / sick.den;
      const healthyCount = (healthy.num * population) / healthy.den;
      const testText =
        tests === 1
          ? 'A randomly chosen person tests positive.'
          : 'A randomly chosen person takes the test twice, and both results are positive. Assume the two results are independent given whether the person has the disease.';
      return {
        ...base,
        title: tests === 1 ? 'Bayes and a Medical Test' : 'Bayes With Two Positive Tests',
        statement: `A disease affects ${percentText(prevalence)} of a population. A test detects the disease in ${percentText(sensitivity)} of people who have it, and gives a false positive for ${percentText(falsePositive)} of people who do not. ${testText} What is the probability that the person has the disease? Give the answer as a fraction in lowest terms.`,
        ...fracAnswer(posterior),
        hints: ['Imagine a large population and count the people in each group who test positive.', m('P(D \\mid +) = \\frac{P(+ \\mid D) P(D)}{P(+ \\mid D) P(D) + P(+ \\mid D^c) P(D^c)}') + '.'],
        solution: `In a population of ${m(t(population))}, ${m(t(sickCount))} people have the disease and get ${tests === 1 ? 'a positive result' : 'two positive results'}, while ${m(t(healthyCount))} people without the disease also do. So the probability is ${m(`\\frac{${t(sickCount)}}{${t(sickCount)} + ${t(healthyCount)}} = ${f(posterior)}`)}.\n\nEquivalently, ${m(`\\frac{${f(prevalence)} \\cdot ${tests === 1 ? f(sensitivity) : `\\left(${f(sensitivity)}\\right)^2`}}{${f(prevalence)} \\cdot ${tests === 1 ? f(sensitivity) : `\\left(${f(sensitivity)}\\right)^2`} + ${f(subF(frac(1), prevalence))} \\cdot ${tests === 1 ? f(falsePositive) : `\\left(${f(falsePositive)}\\right)^2`}} = ${f(posterior)}`)}.`,
      };
    }

    if (variant === 'machines' || variant === 'three-machines') {
      const count = variant === 'machines' ? 2 : 3;
      const names = ['A', 'B', 'C'].slice(0, count);
      // Shares in percent that sum to 100, and defect rates in percent.
      let shares: number[];
      if (count === 2) {
        const first = rng.pick([20, 25, 30, 40, 60, 70, 75]);
        shares = [first, 100 - first];
      } else {
        shares = rng.pick([[50, 30, 20], [40, 35, 25], [20, 30, 50], [60, 25, 15], [45, 35, 20]]);
      }
      const rates = names.map(() => rng.pick([1, 2, 3, 4, 5, 6, 8]));
      const target = rng.int(0, count - 1);
      const joint = shares.map((s, i) => frac(s * rates[i], 10000));
      const posterior = divF(joint[target], sumF(joint));
      const products = shares.map((s, i) => s * rates[i]);
      return {
        ...base,
        title: 'Which Machine Made It?',
        statement: `A factory has ${count} machines. ${names.map((n, i) => `Machine ${n} makes ${shares[i]}% of the items, and ${rates[i]}% of its items are defective.`).join(' ')} A randomly chosen item is defective. What is the probability that it was made by machine ${names[target]}? Give the answer as a fraction in lowest terms.`,
        ...fracAnswer(posterior),
        hints: ["Compute each machine's share of the defective items.", "Bayes' rule: divide machine " + names[target] + "'s part by the total defect rate."],
        solution: `Out of ${m('10{,}000')} items, the defective ones number ${names.map((n, i) => `${m(`${shares[i]} \\cdot ${rates[i]} = ${products[i]}`)} from ${n}`).join(', ')}. So the probability is ${m(`\\frac{${products[target]}}{${products.join(' + ')}} = ${f(posterior)}`)}.`,
      };
    }

    if (variant === 'coins') {
      const fair = rng.int(2, 9);
      const k = rng.int(2, 5);
      const prior = frac(1, fair + 1);
      const likelihoodFair = powF(frac(1, 2), k);
      const posterior = divF(prior, addF(prior, mulF(frac(fair, fair + 1), likelihoodFair)));
      return {
        ...base,
        title: 'The Two-Headed Coin',
        statement: `A bag holds ${fair} fair coins and one coin with heads on both sides. A coin is drawn at random and tossed ${k} times, landing heads every time. What is the probability that it is the two-headed coin? Give the answer as a fraction in lowest terms.`,
        ...fracAnswer(posterior),
        hints: [`Compare the chance of ${k} heads for each kind of coin, weighted by how likely each kind is to be drawn.`],
        solution: `${m(`P(\\text{two-headed} \\mid ${k}\\text{ heads}) = \\frac{\\frac{1}{${fair + 1}} \\cdot 1}{\\frac{1}{${fair + 1}} \\cdot 1 + \\frac{${fair}}{${fair + 1}} \\cdot \\frac{1}{${2 ** k}}} = \\frac{${2 ** k}}{${2 ** k} + ${fair}} = ${f(posterior)}`)}.`,
      };
    }

    // Biased coin with a mixed sequence of results.
    const bias = rng.pick([frac(3, 4), frac(2, 3), frac(4, 5), frac(3, 5)]);
    const flips = rng.int(4, 6);
    const heads = rng.int(Math.ceil(flips / 2), flips - 1);
    const tails = flips - heads;
    const likelihoodBiased = mulF(powF(bias, heads), powF(subF(frac(1), bias), tails));
    const likelihoodFair = powF(frac(1, 2), flips);
    const posterior = divF(likelihoodBiased, addF(likelihoodBiased, likelihoodFair));
    return {
      ...base,
      title: 'Fair or Biased Coin?',
      statement: `One of two coins is chosen at random, each with probability ${m('\\tfrac{1}{2}')}. One coin is fair; the other lands heads with probability ${m(f(bias))}. The chosen coin is tossed ${flips} times and shows ${heads} heads and ${tails} ${tails === 1 ? 'tail' : 'tails'} (in some order). What is the probability that the biased coin was chosen? Give the answer as a fraction in lowest terms.`,
      ...fracAnswer(posterior),
      hints: ['The equal priors cancel, so compare the likelihoods of the observed sequence.', 'The binomial coefficient for the order of results is the same for both coins and cancels too.'],
      solution: `The likelihood of a particular sequence is ${m(`\\left(${f(bias)}\\right)^{${heads}}\\left(${f(subF(frac(1), bias))}\\right)^{${tails}} = ${f(likelihoodBiased)}`)} for the biased coin and ${m(`\\left(\\tfrac{1}{2}\\right)^{${flips}} = ${f(likelihoodFair)}`)} for the fair coin. With equal priors, ${m(`P(\\text{biased} \\mid \\text{data}) = \\frac{${f(likelihoodBiased)}}{${f(likelihoodBiased)} + ${f(likelihoodFair)}} = ${f(posterior)}`)}.`,
    };
  },
};

export const PROBABILITY_GENERATORS = [expectedValueVariance, binomialProbability, bayesRule];
