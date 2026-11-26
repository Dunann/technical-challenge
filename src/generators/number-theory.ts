// math / competition: number theory drills (last digits, divisors, gcd and lcm,
// factorials, inclusion-exclusion, modular inverses, bases).

import type { Rng } from '../lib/rng';
import type { ProblemGenerator } from './types';
import {
  aligned,
  display,
  factorizationTex,
  factorize,
  gcd,
  intAnswer,
  lcm,
  lcmOf,
  m,
  minutes,
  modPow,
  paren,
  texNumber,
} from './helpers';

const t = texNumber;

// ---------- Last digits of a power ----------

/** Repeated squaring of a modulo mod, written out: lines for a^2, a^4, ... and the final product. */
function squaringSteps(a: number, e: number, mod: number): string[] {
  const powersOfTwo: number[] = [];
  for (let p = 1; p <= e; p *= 2) powersOfTwo.push(p);
  const values = new Map<number, number>();
  let v = a % mod;
  for (const p of powersOfTwo) {
    values.set(p, v);
    v = (v * v) % mod;
  }
  const used = powersOfTwo.filter((p) => (e & p) !== 0).reverse();
  const chain = powersOfTwo
    .slice(1)
    .map((p) => `${a}^{${p}} \\equiv ${values.get(p)}`)
    .join(', \\quad ');
  const lines: string[] = [];
  if (chain) lines.push(`&${chain} \\pmod{${mod}}`);
  const term = (p: number) => (p === 1 ? `${a}` : `${a}^{${p}}`);
  const result = modPow(a, e, mod);
  if (used.length > 1) {
    lines.push(`${a}^{${e}} &= ${used.map(term).join(' \\cdot ')} \\equiv ${used.map((p) => values.get(p)).join(' \\cdot ')} \\equiv ${result} \\pmod{${mod}}`);
  } else {
    lines.push(`${a}^{${e}} &\\equiv ${result} \\pmod{${mod}}`);
  }
  return lines;
}

const twoDigits = (n: number) => String(n).padStart(2, '0');
const twoDigitAccept = (n: number) => (n < 10 ? [twoDigits(n), String(n)] : [String(n)]);

export const lastDigitsOfPower: ProblemGenerator = {
  id: 'last-digits-of-power',
  type: 'math',
  category: 'competition',
  difficulties: [2, 3, 4],
  generate(rng, difficulty) {
    if (difficulty === 2) {
      let a = rng.int(12, 99);
      while (![2, 3, 4, 7, 8, 9].includes(a % 10)) a = rng.int(12, 99);
      const b = rng.int(50, 2025);
      const u = a % 10;
      const cycle: number[] = [];
      for (let x = u; !cycle.includes(x); x = (x * u) % 10) cycle.push(x);
      const r = b % cycle.length === 0 ? cycle.length : b % cycle.length;
      const answer = modPow(a, b, 10);
      return {
        title: 'Last Digit of a Power',
        statement: `What is the last digit of ${m(`${a}^{${t(b)}}`)}?`,
        ...intAnswer(answer),
        hints: [`Only the last digit of the base matters. List the last digits of ${m(`${u}^1, ${u}^2, ${u}^3, \\ldots`)}.`],
        solution: `The last digit of ${m(`${a}^n`)} is the last digit of ${m(`${u}^n`)}. These repeat with period ${m(String(cycle.length))}: ${m(cycle.join(', '))}, and so on. Since ${m(`${t(b)} \\equiv ${b % cycle.length} \\pmod{${cycle.length}}`)}, the last digit is the ${m(`${r}`)}${r === 1 ? 'st' : r === 2 ? 'nd' : r === 3 ? 'rd' : 'th'} entry of the cycle: ${m(String(answer))}.`,
        tags: ['number theory', 'modular arithmetic'],
        time: minutes(3),
      };
    }

    const coprimeBase = (low: number, high: number) => {
      let a = rng.int(low, high);
      while (gcd(a, 10) !== 1 || [1, 49, 51, 99].includes(a)) a = rng.int(low, high);
      return a;
    };

    if (difficulty === 3) {
      const a = coprimeBase(3, 97);
      let b = rng.int(100, 3000);
      while (b % 20 < 3) b = rng.int(100, 3000);
      const r = b % 20;
      const answer = modPow(a, b, 100);
      return {
        title: 'Last Two Digits of a Power',
        statement: `What are the last two digits of ${m(`${a}^{${t(b)}}`)}? Give them as a two-digit number (for example, ${m('07')}).`,
        answer: m(twoDigits(answer)),
        accept: twoDigitAccept(answer),
        hints: [
          `Work modulo ${m('100')}. Show that ${m(`${a}^{20} \\equiv 1 \\pmod{100}`)} using the moduli ${m('4')} and ${m('25')}.`,
          'Reduce the exponent, then use repeated squaring.',
        ],
        solution: `Since ${m(`\\gcd(${a}, 10) = 1`)}, Euler's theorem gives ${m(`${a}^{20} \\equiv 1 \\pmod{25}`)} and ${m(`${a}^{2} \\equiv 1 \\pmod{4}`)}, so ${m(`${a}^{20} \\equiv 1 \\pmod{100}`)}. As ${m(`${t(b)} = 20 \\cdot ${Math.floor(b / 20)} + ${r}`)}, we need ${m(`${a}^{${r}} \\bmod 100`)}:\n\n${aligned(squaringSteps(a, r, 100))}\n\nThe last two digits are ${m(twoDigits(answer))}.`,
        tags: ['number theory', 'modular arithmetic', 'euler theorem'],
        time: minutes(6),
      };
    }

    // Level 4: a base that shares a factor with 10 (needs the Chinese remainder theorem), or a power tower.
    if (rng.chance(0.5)) {
      // Mostly even bases; sometimes an odd multiple of 5.
      const even = rng.chance(0.75);
      let a = rng.int(12, 98);
      while (a % 10 === 0 || (even ? a % 2 !== 0 || a % 5 === 0 : a % 5 !== 0 || a % 2 === 0)) a = rng.int(12, 98);
      let b = rng.int(100, 3000);
      while (b % 20 === 0) b = rng.int(100, 3000);
      const answer = modPow(a, b, 100);
      const mod4 = modPow(a, b, 4);
      const mod25 = modPow(a, b, 25);
      let partFour: string;
      let partTwentyFive: string;
      if (a % 2 === 0) {
        partFour = `${m(String(a))} is even and the exponent is at least ${m('2')}, so ${m(`${a}^{${t(b)}} \\equiv 0 \\pmod 4`)}.`;
        const r = b % 20;
        partTwentyFive = `${m(`\\gcd(${a}, 25) = 1`)}, so ${m(`${a}^{20} \\equiv 1 \\pmod{25}`)} and ${m(`${a}^{${t(b)}} \\equiv ${a}^{${r}} \\pmod{25}`)}. Writing ${m(`${a} \\equiv ${a % 25} \\pmod{25}`)} and squaring repeatedly gives ${m(`${a}^{${r}} \\equiv ${mod25} \\pmod{25}`)}.`;
      } else {
        partFour = `${m(`${a} \\equiv ${a % 4} \\pmod 4`)}, so ${m(`${a}^{${t(b)}} \\equiv ${mod4} \\pmod 4`)}.`;
        partTwentyFive = `${m(String(a))} is a multiple of ${m('5')} and the exponent is at least ${m('2')}, so ${m(`${a}^{${t(b)}} \\equiv 0 \\pmod{25}`)}.`;
      }
      return {
        title: 'Last Two Digits of a Power',
        statement: `What are the last two digits of ${m(`${a}^{${t(b)}}`)}? Give them as a two-digit number (for example, ${m('07')}).`,
        answer: m(twoDigits(answer)),
        accept: twoDigitAccept(answer),
        hints: [
          `${m(String(a))} is not coprime to ${m('100')}, so work modulo ${m('4')} and modulo ${m('25')} separately.`,
          'Combine the two residues with the Chinese remainder theorem.',
        ],
        solution: `Use ${m('100 = 4 \\cdot 25')}.\n\n- Modulo 4: ${partFour}\n- Modulo 25: ${partTwentyFive}\n\nThe number in ${m('0, 1, \\ldots, 99')} that is ${m(`\\equiv ${mod4} \\pmod 4`)} and ${m(`\\equiv ${mod25} \\pmod{25}`)} is ${m(String(answer))}, so the last two digits are ${m(twoDigits(answer))}.`,
        tags: ['number theory', 'modular arithmetic', 'chinese remainder theorem'],
        time: minutes(10),
      };
    }

    // Power tower a^(b^c).
    const a = coprimeBase(3, 97);
    const b = rng.int(2, 9);
    const c = rng.int(3, 9);
    const exponent = b ** c;
    const e20 = exponent % 20;
    const answer = modPow(a, exponent, 100);
    const reduced = e20 === 0 ? 20 : e20;
    return {
      title: 'Last Two Digits of a Power Tower',
      statement: `What are the last two digits of ${m(`${a}^{${b}^{${c}}}`)}? (The exponent is ${m(`${b}^{${c}}`)}.) Give them as a two-digit number (for example, ${m('07')}).`,
      answer: m(twoDigits(answer)),
      accept: twoDigitAccept(answer),
      hints: [`${m(`${a}^{20} \\equiv 1 \\pmod{100}`)}, so only the exponent modulo ${m('20')} matters.`, `Find ${m(`${b}^{${c}} \\bmod 20`)} by listing powers of ${m(String(b))} modulo ${m('20')}.`],
      solution: `Since ${m(`\\gcd(${a}, 10) = 1`)}, ${m(`${a}^{20} \\equiv 1`)} modulo both ${m('4')} and ${m('25')}, hence modulo ${m('100')}. The exponent is ${m(`${b}^{${c}} = ${t(exponent)} \\equiv ${e20} \\pmod{20}`)}, so we need ${m(`${a}^{${reduced}} \\bmod 100`)}:\n\n${aligned(squaringSteps(a, reduced, 100))}\n\nThe last two digits are ${m(twoDigits(answer))}.`,
      tags: ['number theory', 'modular arithmetic', 'euler theorem'],
      time: minutes(12),
    };
  },
};

// ---------- Number of divisors ----------

/** All positive divisors of n, in increasing order. */
export function divisors(n: number): number[] {
  const small: number[] = [];
  const large: number[] = [];
  for (let d = 1; d * d <= n; d++) {
    if (n % d === 0) {
      small.push(d);
      if (d * d !== n) large.push(n / d);
    }
  }
  return [...small, ...large.reverse()];
}

/** A number with a few small prime factors, between low and high. */
function smoothNumber(rng: Rng, primeCount: number, low: number, high: number): number {
  for (let attempt = 0; attempt < 10000; attempt++) {
    const primes = rng.sample([2, 3, 5, 7, 11, 13], primeCount);
    const n = primes.reduce((acc, p) => acc * p ** rng.int(1, 4), 1);
    if (n >= low && n <= high) return n;
  }
  throw new Error('no smooth number found');
}

export const divisorCount: ProblemGenerator = {
  id: 'divisor-count',
  type: 'math',
  category: 'competition',
  difficulties: [2, 3],
  generate(rng, difficulty) {
    const formula = (factors: [number, number][]) => factors.map(([, e]) => `(${e} + 1)`).join('');
    if (difficulty === 2) {
      const n = smoothNumber(rng, rng.int(2, 3), 200, 9999);
      const f = factorize(n);
      const count = divisors(n).length;
      return {
        title: 'Counting Divisors',
        statement: `How many positive divisors does ${m(t(n))} have?`,
        ...intAnswer(count),
        hints: ['Factor the number into primes.', `A divisor of ${m('p^a q^b')} is ${m('p^i q^j')} with ${m('0 \\le i \\le a')} and ${m('0 \\le j \\le b')}.`],
        solution: `${m(`${t(n)} = ${factorizationTex(f)}`)}. A divisor picks each exponent independently, so the count is ${m(`${formula(f)} = ${count}`)}.`,
        tags: ['number theory', 'divisors'],
        time: minutes(3),
      };
    }

    const variant = rng.pick(['square', 'square-divisors', 'even-divisors', 'sum-of-divisors', 'multiples']);
    if (variant === 'square') {
      const n = smoothNumber(rng, rng.int(2, 4), 300, 20000);
      const f = factorize(n);
      const count = divisors(n * n).length;
      return {
        title: 'Divisors of a Square',
        statement: `How many positive divisors does ${m(`${t(n)}^2`)} have?`,
        ...intAnswer(count),
        hints: [`Factor ${m(t(n))} first; squaring doubles every exponent.`],
        solution: `${m(`${t(n)} = ${factorizationTex(f)}`)}, so ${m(`${t(n)}^2 = ${factorizationTex(f.map(([p, e]) => [p, 2 * e]))}`)} and the number of divisors is ${m(`${f.map(([, e]) => `(${2 * e} + 1)`).join('')} = ${count}`)}.`,
        tags: ['number theory', 'divisors'],
        time: minutes(5),
      };
    }
    if (variant === 'square-divisors') {
      let n = smoothNumber(rng, rng.int(2, 4), 1000, 1_000_000);
      while (factorize(n).every(([, e]) => e < 2)) n = smoothNumber(rng, rng.int(2, 4), 1000, 1_000_000);
      const f = factorize(n);
      const count = divisors(n).filter((d) => Number.isInteger(Math.sqrt(d)) && Math.round(Math.sqrt(d)) ** 2 === d).length;
      return {
        title: 'Perfect Square Divisors',
        statement: `How many positive divisors of ${m(t(n))} are perfect squares?`,
        ...intAnswer(count),
        hints: ['Factor the number into primes.', 'A divisor is a perfect square exactly when every exponent in it is even.'],
        solution: `${m(`${t(n)} = ${factorizationTex(f)}`)}. In a square divisor, the exponent of ${m('p')} is an even number between ${m('0')} and its exponent in ${m(t(n))}, giving ${m('\\lfloor e/2 \\rfloor + 1')} choices for exponent ${m('e')}. The count is ${m(`${f.map(([, e]) => `${Math.floor(e / 2) + 1}`).join(' \\cdot ')} = ${count}`)}.`,
        tags: ['number theory', 'divisors'],
        time: minutes(6),
      };
    }
    if (variant === 'even-divisors') {
      let n = smoothNumber(rng, rng.int(2, 4), 1000, 200_000);
      while (n % 2 !== 0) n = smoothNumber(rng, rng.int(2, 4), 1000, 200_000);
      const f = factorize(n);
      const count = divisors(n).filter((d) => d % 2 === 0).length;
      const [, a] = f[0];
      const oddPart = f.slice(1);
      return {
        title: 'Even Divisors',
        statement: `How many positive divisors of ${m(t(n))} are even?`,
        ...intAnswer(count),
        hints: ['Factor the number into primes.', `An even divisor has the factor ${m('2')} at least once.`],
        solution: `${m(`${t(n)} = ${factorizationTex(f)}`)}. An even divisor has ${m('2^i')} with ${m(`1 \\le i \\le ${a}`)} (${m(String(a))} choices), and any divisor of the odd part (${m(oddPart.length ? oddPart.map(([, e]) => `(${e} + 1)`).join('') : '1')} choices). The count is ${m(String(count))}.`,
        tags: ['number theory', 'divisors'],
        time: minutes(5),
      };
    }
    if (variant === 'sum-of-divisors') {
      const n = smoothNumber(rng, rng.int(2, 3), 100, 5000);
      const f = factorize(n);
      const total = divisors(n).reduce((acc, d) => acc + d, 0);
      const factorSums = f.map(([p, e]) => {
        let s = 0;
        for (let i = 0; i <= e; i++) s += p ** i;
        return s;
      });
      return {
        title: 'Sum of Divisors',
        statement: `What is the sum of all positive divisors of ${m(t(n))}?`,
        ...intAnswer(total),
        hints: ['Factor the number into primes.', m('\\sigma(p^a q^b) = (1 + p + \\cdots + p^a)(1 + q + \\cdots + q^b)') + '.'],
        solution: `${m(`${t(n)} = ${factorizationTex(f)}`)}. Expanding the product ${m(f.map(([p, e]) => `(1 + ${p}${e >= 2 ? ` + \\cdots + ${p}^{${e}}` : ''})`).join(''))} lists every divisor exactly once, so the sum is ${m(`${factorSums.join(' \\cdot ')} = ${t(total)}`)}.`,
        tags: ['number theory', 'divisors'],
        time: minutes(5),
      };
    }
    // Divisors that are multiples of k.
    let n = smoothNumber(rng, rng.int(3, 4), 2000, 500_000);
    let f = factorize(n);
    while (f.length < 2) {
      n = smoothNumber(rng, rng.int(3, 4), 2000, 500_000);
      f = factorize(n);
    }
    const [p, q] = rng.sample(f, 2).map(([prime]) => prime);
    const k = p * q;
    const count = divisors(n).filter((d) => d % k === 0).length;
    return {
      title: 'Divisors That Are Multiples',
      statement: `How many positive divisors of ${m(t(n))} are multiples of ${m(String(k))}?`,
      ...intAnswer(count),
      hints: [`Factor ${m(t(n))}. A divisor that is a multiple of ${m(String(k))} is ${m(String(k))} times a divisor of ${m(`${t(n)} / ${k}`)}.`],
      solution: `Such divisors are ${m(`${k}d`)} where ${m('d')} divides ${m(`${t(n)} / ${k} = ${t(n / k)} = ${factorizationTex(factorize(n / k))}`)}. So the count is the number of divisors of ${m(t(n / k))}: ${m(`${factorize(n / k).map(([, e]) => `(${e} + 1)`).join('')} = ${count}`)}.`,
      tags: ['number theory', 'divisors'],
      time: minutes(5),
    };
  },
};

// ---------- GCD and LCM word problems ----------

/** Two numbers in [low, high] that share a factor (so the lcm is not just the product). */
function sharingPair(rng: Rng, low: number, high: number, maxLcm: number): [number, number] {
  for (let attempt = 0; attempt < 10000; attempt++) {
    const a = rng.int(low, high);
    const b = rng.int(low, high);
    if (a !== b && gcd(a, b) > 1 && a % b !== 0 && b % a !== 0 && lcm(a, b) <= maxLcm) return [a, b];
  }
  throw new Error('no pair found');
}

export const gcdLcmWordProblem: ProblemGenerator = {
  id: 'gcd-lcm-word-problem',
  type: 'math',
  category: 'competition',
  difficulties: [2, 3],
  generate(rng, difficulty) {
    const variant = rng.pick(difficulty === 2 ? ['lighthouses', 'tiles', 'bags', 'gears'] : ['buses', 'other-number', 'count-pairs']);
    const base = { tags: ['number theory', 'gcd', 'lcm'], time: minutes(difficulty === 2 ? 3 : 6) };

    if (variant === 'lighthouses') {
      const [a, b] = sharingPair(rng, 6, 45, 600);
      const l = lcm(a, b);
      return {
        ...base,
        title: 'Flashing Lighthouses',
        statement: `Two lighthouses flash at the same moment at midnight. One flashes every ${a} seconds and the other every ${b} seconds. How many seconds after midnight do they next flash at the same moment?`,
        ...intAnswer(l),
        hints: ['The common flash times are the common multiples of the two periods.'],
        solution: `We need ${m(`\\operatorname{lcm}(${a}, ${b})`)}. With ${m(`\\gcd(${a}, ${b}) = ${gcd(a, b)}`)}, ${m(`\\operatorname{lcm}(${a}, ${b}) = \\frac{${a} \\cdot ${b}}{${gcd(a, b)}} = ${l}`)} seconds.`,
      };
    }
    if (variant === 'tiles') {
      const g = rng.pick([10, 12, 15, 18, 20, 24, 25, 30, 36, 40, 45]);
      let p = rng.int(2, 12);
      let q = rng.int(2, 12);
      while (gcd(p, q) !== 1 || p === q) [p, q] = [rng.int(2, 12), rng.int(2, 12)];
      const [w, h] = [g * p, g * q];
      return {
        ...base,
        title: 'Tiling a Floor',
        statement: `A rectangular floor measures ${w} cm by ${h} cm. It is to be covered exactly by identical square tiles whose side is a whole number of centimeters, with no tile cut. What is the smallest number of tiles that can be used?`,
        ...intAnswer(p * q),
        hints: ['Fewest tiles means the largest tile.', 'The tile side must divide both dimensions.'],
        solution: `The largest possible side is ${m(`\\gcd(${w}, ${h}) = ${g}`)} cm. Then the floor is ${m(`${w} / ${g} = ${p}`)} tiles by ${m(`${h} / ${g} = ${q}`)} tiles, so ${m(`${p} \\cdot ${q} = ${p * q}`)} tiles.`,
      };
    }
    if (variant === 'bags') {
      const g = rng.int(6, 24);
      let p = rng.int(2, 9);
      let q = rng.int(2, 9);
      while (gcd(p, q) !== 1 || p === q) [p, q] = [rng.int(2, 9), rng.int(2, 9)];
      const [a, b] = [g * p, g * q];
      return {
        ...base,
        title: 'Packing Gift Bags',
        statement: `A teacher has ${a} pencils and ${b} erasers. She wants to pack them into identical gift bags, each with the same number of pencils and the same number of erasers, using everything. What is the largest number of bags she can make?`,
        ...intAnswer(g),
        hints: ['The number of bags must divide both counts.'],
        solution: `The number of bags is a common divisor of ${m(String(a))} and ${m(String(b))}, so the largest is ${m(`\\gcd(${a}, ${b}) = ${g}`)} (each bag gets ${p} pencils and ${q} erasers).`,
      };
    }
    if (variant === 'gears') {
      const [a, b] = sharingPair(rng, 12, 60, 2000);
      const l = lcm(a, b);
      return {
        ...base,
        title: 'Meshing Gears',
        statement: `A gear with ${a} teeth meshes with a gear with ${b} teeth. A tooth of each gear is marked, and the two marked teeth are touching. How many full turns does the ${a}-tooth gear make before the two marked teeth touch again for the first time?`,
        ...intAnswer(l / a),
        hints: ['Count teeth that pass the contact point. After how many teeth are both gears back at their marks?'],
        solution: `The marked teeth meet again after ${m(`\\operatorname{lcm}(${a}, ${b}) = ${l}`)} teeth have passed the contact point. That is ${m(`${l} / ${a} = ${l / a}`)} turns of the ${a}-tooth gear.`,
      };
    }
    if (variant === 'buses') {
      let periods: number[] = [];
      for (let attempt = 0; attempt < 10000; attempt++) {
        periods = rng.sample([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 28, 30], 3).sort((x, y) => x - y);
        const l = lcmOf(periods);
        const pairwiseCoprime = gcd(periods[0], periods[1]) === 1 && gcd(periods[0], periods[2]) === 1 && gcd(periods[1], periods[2]) === 1;
        const divides = periods.some((p) => periods.some((q) => q !== p && q % p === 0));
        if (l <= 720 && !pairwiseCoprime && !divides) break;
      }
      const l = lcmOf(periods);
      const factorLines = periods.map((p) => `${p} = ${factorizationTex(factorize(p))}`).join(', \\quad ');
      return {
        ...base,
        title: 'Buses Leaving Together',
        statement: `Three bus routes all leave the depot at 6:00 a.m. Buses on the first route leave every ${periods[0]} minutes, on the second every ${periods[1]} minutes, and on the third every ${periods[2]} minutes. How many minutes after 6:00 a.m. do buses on all three routes next leave at the same time?`,
        ...intAnswer(l),
        hints: ['You need the least common multiple of three numbers.', 'Use prime factorizations and take the highest power of each prime.'],
        solution: `${m(factorLines)}. Taking the highest power of each prime, ${m(`\\operatorname{lcm} = ${factorizationTex(factorize(l))} = ${l}`)} minutes.`,
      };
    }
    if (variant === 'other-number') {
      const g = rng.int(2, 15);
      let p = rng.int(2, 15);
      let q = rng.int(2, 15);
      while (gcd(p, q) !== 1 || p === q) [p, q] = [rng.int(2, 15), rng.int(2, 15)];
      const [a, b, l] = [g * p, g * q, g * p * q];
      return {
        ...base,
        title: 'The Other Number',
        statement: `Two positive integers have greatest common divisor ${m(String(g))} and least common multiple ${m(t(l))}. One of them is ${m(String(a))}. What is the other?`,
        ...intAnswer(b),
        hints: [m('\\gcd(a, b) \\cdot \\operatorname{lcm}(a, b) = ab') + '.'],
        solution: `Since ${m('\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = ab')}, the other number is ${m(`\\frac{${g} \\cdot ${t(l)}}{${a}} = ${b}`)}.`,
      };
    }
    // Count ordered pairs with a given gcd and lcm.
    const g = rng.int(1, 12);
    let ratio = 1;
    for (let attempt = 0; attempt < 10000; attempt++) {
      const primes = rng.sample([2, 3, 5, 7, 11], rng.int(2, 4));
      ratio = primes.reduce((acc, p) => acc * p ** rng.int(1, 3), 1);
      if (ratio <= 20000) break;
    }
    const l = g * ratio;
    let count = 0;
    for (const a of divisors(l)) {
      if (a % g !== 0) continue;
      const b = (g * l) / a;
      if (Number.isInteger(b) && gcd(a, b) === g && lcm(a, b) === l) count++;
    }
    const k = factorize(ratio).length;
    return {
      ...base,
      title: 'Pairs With Given GCD and LCM',
      statement: `How many ordered pairs ${m('(a, b)')} of positive integers satisfy ${m(`\\gcd(a, b) = ${g}`)} and ${m(`\\operatorname{lcm}(a, b) = ${t(l)}`)}?`,
      ...intAnswer(count),
      hints: [`Write ${m(`a = ${g}x`)} and ${m(`b = ${g}y`)}. What do ${m('x')} and ${m('y')} satisfy?`, `${m('x')} and ${m('y')} are coprime with ${m(`xy = ${t(ratio)}`)}.`],
      solution: `Write ${m(`a = ${g}x`)}, ${m(`b = ${g}y`)} with ${m('\\gcd(x, y) = 1')} and ${m(`xy = ${t(l)} / ${g} = ${t(ratio)} = ${factorizationTex(factorize(ratio))}`)}. Each of the ${m(String(k))} prime powers must go entirely to ${m('x')} or entirely to ${m('y')}, so there are ${m(`2^{${k}} = ${count}`)} ordered pairs.`,
    };
  },
};

// ---------- Trailing zeros of n! ----------

/** Exponent of the prime p in n! (Legendre's formula). */
export function legendre(n: number, p: number): number {
  let total = 0;
  for (let q = p; q <= n; q *= p) total += Math.floor(n / q);
  return total;
}

function legendreTerms(n: number, p: number): string {
  const terms: string[] = [];
  const values: number[] = [];
  for (let q = p; q <= n; q *= p) {
    terms.push(`\\left\\lfloor \\frac{${t(n)}}{${t(q)}} \\right\\rfloor`);
    values.push(Math.floor(n / q));
  }
  return `${terms.join(' + ')} = ${values.join(' + ')} = ${values.reduce((a, b) => a + b, 0)}`;
}

export const factorialTrailingZeros: ProblemGenerator = {
  id: 'factorial-trailing-zeros',
  type: 'math',
  category: 'competition',
  difficulties: [2, 3, 4],
  generate(rng, difficulty) {
    const base = { tags: ['number theory', 'factorials', 'legendre formula'] };
    if (difficulty === 2 || (difficulty === 3 && rng.chance(0.5))) {
      const n = difficulty === 2 ? rng.int(30, 300) : rng.int(500, 5000);
      const zeros = legendre(n, 5);
      return {
        ...base,
        title: 'Trailing Zeros of a Factorial',
        statement: `How many zeros are at the end of ${m(`${t(n)}!`)}?`,
        ...intAnswer(zeros),
        hints: [`Each trailing zero needs a factor ${m('10 = 2 \\cdot 5')}, and factors of ${m('2')} are more plentiful than factors of ${m('5')}.`, `Multiples of ${m('25')} contribute an extra ${m('5')}, multiples of ${m('125')} another, and so on.`],
        solution: `The number of trailing zeros is the exponent of ${m('5')} in ${m(`${t(n)}!`)}:\n\n${display(legendreTerms(n, 5))}`,
        time: minutes(difficulty === 2 ? 3 : 5),
      };
    }
    if (difficulty === 3) {
      const p = rng.pick([2, 3, 7]);
      const n = rng.int(30, 200);
      const exponent = legendre(n, p);
      return {
        ...base,
        title: 'Prime Power Dividing a Factorial',
        statement: `What is the largest integer ${m('k')} such that ${m(`${p}^k`)} divides ${m(`${n}!`)}?`,
        ...intAnswer(exponent),
        hints: [`Count multiples of ${m(String(p))}, then multiples of ${m(String(p * p))} (each adds one more factor), and so on.`],
        solution: `By Legendre's formula,\n\n${display(legendreTerms(n, p))}`,
        time: minutes(5),
      };
    }
    if (rng.chance(0.5)) {
      // Trailing zeros in another base.
      const b = rng.pick([12, 18, 20, 24, 28, 36, 45, 48, 50, 54, 72, 75, 80, 96]);
      const n = rng.int(30, 200);
      const f = factorize(b);
      const candidates = f.map(([p, e]) => ({ p, e, v: legendre(n, p), k: Math.floor(legendre(n, p) / e) }));
      const zeros = Math.min(...candidates.map((c) => c.k));
      const lines = candidates.map((c) => `${c.p}: \\; v_{${c.p}}(${n}!) = ${c.v}, \\quad \\left\\lfloor \\tfrac{${c.v}}{${c.e}} \\right\\rfloor = ${c.k}`);
      return {
        ...base,
        title: 'Trailing Zeros in Another Base',
        statement: `When ${m(`${n}!`)} is written in base ${m(String(b))}, how many zeros does it end with?`,
        ...intAnswer(zeros),
        hints: [`The number of trailing zeros in base ${m(String(b))} is the largest ${m('k')} with ${m(`${b}^k`)} dividing ${m(`${n}!`)}.`, `Factor ${m(`${b} = ${factorizationTex(f)}`)} and use Legendre's formula for each prime.`],
        solution: `Since ${m(`${b} = ${factorizationTex(f)}`)}, the answer is the minimum over the prime powers ${m('p^e')} of ${m('\\lfloor v_p(n!)/e \\rfloor')}:\n\n${aligned(lines.map((l) => `&${l}`))}\n\nSo ${m(`${n}!`)} ends in ${m(String(zeros))} zeros in base ${m(String(b))}.`,
        time: minutes(10),
      };
    }
    // Smallest n whose factorial ends in exactly k zeros.
    const k = legendre(rng.int(100, 2000), 5);
    let n = 0;
    while (legendre(n, 5) < k) n++;
    if (legendre(n, 5) !== k) throw new Error('no factorial with exactly k zeros');
    const estimate = 4 * k;
    return {
      ...base,
      title: 'Factorial With a Given Number of Zeros',
      statement: `What is the smallest positive integer ${m('n')} such that ${m('n!')} ends in exactly ${m(String(k))} zeros?`,
      ...intAnswer(n),
      hints: ['The number of trailing zeros of n! is about n/4.', 'Start from an estimate and adjust in steps of 5.'],
      solution: `Let ${m('Z(n)')} be the number of trailing zeros; it changes only at multiples of ${m('5')}, and ${m('Z(n) \\approx n/5 + n/25 + \\cdots \\approx n/4')}. Starting near ${m(`n = ${estimate}`)} (where ${m(`Z(${estimate}) = ${legendre(estimate, 5)}`)}) and adjusting by multiples of ${m('5')}: ${m(`Z(${n}) = ${legendreTerms(n, 5)}`)}, while ${m(`Z(${n - 1}) = ${legendre(n - 1, 5)}`)}. So the answer is ${m(String(n))}.`,
      time: minutes(10),
    };
  },
};

// ---------- Inclusion-exclusion with multiples ----------

export const inclusionExclusionMultiples: ProblemGenerator = {
  id: 'inclusion-exclusion-multiples',
  type: 'math',
  category: 'competition',
  difficulties: [2, 3, 4],
  generate(rng, difficulty) {
    const count = (n: number, d: number) => Math.floor(n / d);
    const fl = (n: number, d: number) => `\\lfloor ${t(n)}/${d} \\rfloor`;
    const base = { tags: ['counting', 'inclusion-exclusion'], time: minutes(difficulty === 2 ? 3 : difficulty === 3 ? 6 : 10) };

    if (difficulty === 2) {
      const n = rng.int(100, 1000);
      let [a, b] = rng.sample([2, 3, 4, 5, 6, 7, 8, 9], 2).sort((x, y) => x - y);
      while (b % a === 0) [a, b] = rng.sample([2, 3, 4, 5, 6, 7, 8, 9], 2).sort((x, y) => x - y);
      let answer = 0;
      for (let k = 1; k <= n; k++) if (k % a === 0 || k % b === 0) answer++;
      const ab = lcm(a, b);
      return {
        ...base,
        title: 'Multiples of One or the Other',
        statement: `How many integers from ${m('1')} to ${m(t(n))} are divisible by ${m(String(a))} or by ${m(String(b))} (or both)?`,
        ...intAnswer(answer),
        hints: ['Add the two counts, then subtract the numbers counted twice.', `A number divisible by both ${m(String(a))} and ${m(String(b))} is divisible by their least common multiple.`],
        solution: `By inclusion-exclusion, with ${m(`\\operatorname{lcm}(${a}, ${b}) = ${ab}`)}:\n\n${display(`${fl(n, a)} + ${fl(n, b)} - ${fl(n, ab)} = ${count(n, a)} + ${count(n, b)} - ${count(n, ab)} = ${answer}`)}`,
      };
    }

    const exactlyOne = difficulty === 4 && rng.chance(0.4);
    let a: number;
    let b: number;
    let c: number;
    let n: number;
    if (difficulty === 3) {
      [a, b, c] = rng.sample([2, 3, 5, 7, 11], 3);
      n = rng.int(200, 3000);
    } else {
      const pool = [4, 6, 9, 10, 12, 14, 15, 21];
      for (;;) {
        [a, b, c] = rng.sample(pool, 3);
        const values = [a, b, c];
        const divides = values.some((x) => values.some((y) => y !== x && y % x === 0));
        if (!divides) break;
      }
      n = rng.int(1000, 10000);
    }
    const [ab, ac, bc, abc] = [lcm(a, b), lcm(a, c), lcm(b, c), lcmOf([a, b, c])];

    if (exactlyOne) {
      let answer = 0;
      for (let k = 1; k <= n; k++) if ((k % a === 0 ? 1 : 0) + (k % b === 0 ? 1 : 0) + (k % c === 0 ? 1 : 0) === 1) answer++;
      return {
        ...base,
        title: 'Divisible by Exactly One',
        statement: `How many integers from ${m('1')} to ${m(t(n))} are divisible by exactly one of ${m(String(a))}, ${m(String(b))} and ${m(String(c))}?`,
        ...intAnswer(answer),
        hints: ['Watch out: these numbers are not pairwise coprime, so intersections are multiples of least common multiples.', `A number in exactly two of the sets is counted twice in ${m('|A| + |B| + |C|')}, and one in all three is counted three times.`],
        solution: `Let ${m('A, B, C')} be the multiples of ${m(`${a}, ${b}, ${c}`)}. The count of numbers in exactly one set is ${m('|A| + |B| + |C| - 2(|A \\cap B| + |A \\cap C| + |B \\cap C|) + 3|A \\cap B \\cap C|')}. The intersections are multiples of ${m(`\\operatorname{lcm}(${a}, ${b}) = ${ab}`)}, ${m(`\\operatorname{lcm}(${a}, ${c}) = ${ac}`)}, ${m(`\\operatorname{lcm}(${b}, ${c}) = ${bc}`)} and ${m(`\\operatorname{lcm}(${a}, ${b}, ${c}) = ${abc}`)}. So the answer is\n\n${display(`${count(n, a)} + ${count(n, b)} + ${count(n, c)} - 2(${count(n, ab)} + ${count(n, ac)} + ${count(n, bc)}) + 3 \\cdot ${count(n, abc)} = ${answer}`)}`,
      };
    }

    let answer = 0;
    for (let k = 1; k <= n; k++) if ((k % a === 0 || k % b === 0) && k % c !== 0) answer++;
    const union = count(n, a) + count(n, b) - count(n, ab);
    const unionWithC = count(n, ac) + count(n, bc) - count(n, abc);
    const lcmNote =
      difficulty === 4
        ? ` These numbers are not coprime, so use least common multiples: ${m(`\\operatorname{lcm}(${a}, ${b}) = ${ab}`)}, ${m(`\\operatorname{lcm}(${a}, ${c}) = ${ac}`)}, ${m(`\\operatorname{lcm}(${b}, ${c}) = ${bc}`)}, ${m(`\\operatorname{lcm}(${a}, ${b}, ${c}) = ${abc}`)}.`
        : '';
    return {
      ...base,
      title: 'Divisible by One but Not Another',
      statement: `How many integers from ${m('1')} to ${m(t(n))} are divisible by ${m(String(a))} or by ${m(String(b))}, but not by ${m(String(c))}?`,
      ...intAnswer(answer),
      hints: [
        `Count the numbers divisible by ${m(String(a))} or ${m(String(b))}, then remove those among them that are divisible by ${m(String(c))}.`,
        difficulty === 4 ? 'Intersections are multiples of least common multiples, not products.' : `Numbers divisible by ${m(String(a))} and ${m(String(c))} are the multiples of ${m(String(a * c))}.`,
      ],
      solution: `Let ${m('A, B, C')} be the sets of multiples of ${m(`${a}, ${b}, ${c}`)}. The answer is ${m('|A \\cup B| - |(A \\cup B) \\cap C|')}.${lcmNote}\n\n${aligned([
        `|A \\cup B| &= ${count(n, a)} + ${count(n, b)} - ${count(n, ab)} = ${union}`,
        `|(A \\cup B) \\cap C| &= |A \\cap C| + |B \\cap C| - |A \\cap B \\cap C| = ${count(n, ac)} + ${count(n, bc)} - ${count(n, abc)} = ${unionWithC}`,
      ])}\n\nSo the answer is ${m(`${union} - ${unionWithC} = ${answer}`)}.`,
    };
  },
};

// ---------- Modular inverse ----------

interface EuclidStep {
  dividend: number;
  quotient: number;
  divisor: number;
  remainder: number;
}

/** Extended Euclid: returns the division steps and x with a*x = 1 (mod m). */
export function modularInverse(a: number, mod: number): { steps: EuclidStep[]; inverse: number; s: number; t: number } {
  const steps: EuclidStep[] = [];
  let [r0, r1] = [mod, a];
  let [s0, s1] = [1, 0];
  let [t0, t1] = [0, 1];
  while (r1 !== 0) {
    const q = Math.floor(r0 / r1);
    steps.push({ dividend: r0, quotient: q, divisor: r1, remainder: r0 - q * r1 });
    [r0, r1] = [r1, r0 - q * r1];
    [s0, s1] = [s1, s0 - q * s1];
    [t0, t1] = [t1, t0 - q * t1];
  }
  if (r0 !== 1) throw new Error('not invertible');
  return { steps, inverse: ((t0 % mod) + mod) % mod, s: s0, t: t0 };
}

export const modularInverseGenerator: ProblemGenerator = {
  id: 'modular-inverse',
  type: 'math',
  category: 'competition',
  difficulties: [3, 4],
  generate(rng, difficulty) {
    const mod = difficulty === 3 ? rng.int(23, 100) : rng.int(101, 999);
    let a = rng.int(3, mod - 2);
    while (gcd(a, mod) !== 1) a = rng.int(3, mod - 2);
    const { steps, inverse, s, t: tc } = modularInverse(a, mod);
    const euclid = aligned(steps.map((st) => `${st.dividend} &= ${st.quotient} \\cdot ${st.divisor} + ${st.remainder}`));
    const identity = `1 = ${paren(s)} \\cdot ${mod} + ${paren(tc)} \\cdot ${a}`;
    const solveLinear = difficulty === 4 && rng.chance(0.5);

    if (solveLinear) {
      const b = rng.int(2, mod - 1);
      const x = (inverse * b) % mod;
      return {
        title: 'Linear Congruence',
        statement: `Find the integer ${m('x')} with ${m(`0 \\le x < ${mod}`)} such that ${m(`${a}x \\equiv ${b} \\pmod{${mod}}`)}.`,
        ...intAnswer(x),
        hints: [`${m(`\\gcd(${a}, ${mod}) = 1`)}, so ${m(String(a))} has an inverse modulo ${m(String(mod))}. Find it with the extended Euclidean algorithm.`, `Then ${m(`x \\equiv ${a}^{-1} \\cdot ${b}`)}.`],
        solution: `The Euclidean algorithm on ${m(`${mod}`)} and ${m(String(a))}:\n\n${euclid}\n\nBack-substituting gives ${m(identity)}, so ${m(`${a}^{-1} \\equiv ${inverse} \\pmod{${mod}}`)}. Then ${m(`x \\equiv ${inverse} \\cdot ${b} = ${t(inverse * b)} \\equiv ${x} \\pmod{${mod}}`)}.`,
        tags: ['number theory', 'modular arithmetic', 'euclidean algorithm'],
        time: minutes(10),
      };
    }

    return {
      title: 'Modular Inverse',
      statement: `Find the integer ${m('x')} with ${m(`0 \\le x < ${mod}`)} such that ${m(`${a}x \\equiv 1 \\pmod{${mod}}`)}.`,
      ...intAnswer(inverse),
      hints: ['Run the Euclidean algorithm on the modulus and the number.', `Back-substitute to write ${m('1')} as a combination of ${m(String(mod))} and ${m(String(a))}.`],
      solution: `The Euclidean algorithm on ${m(String(mod))} and ${m(String(a))}:\n\n${euclid}\n\nBack-substituting gives ${m(identity)}. Reducing modulo ${m(String(mod))}, ${m(`${a} \\cdot ${paren(tc)} \\equiv 1`)}, so ${m(`x = ${inverse}`)}. Check: ${m(`${a} \\cdot ${inverse} = ${t(a * inverse)} = ${Math.floor((a * inverse) / mod)} \\cdot ${mod} + 1`)}.`,
      tags: ['number theory', 'modular arithmetic', 'euclidean algorithm'],
      time: minutes(difficulty === 3 ? 6 : 10),
    };
  },
};

// ---------- Base conversion ----------

export function toBase(n: number, base: number): string {
  if (n === 0) return '0';
  let s = '';
  for (let x = n; x > 0; x = Math.floor(x / base)) s = '0123456789ABCDEF'[x % base] + s;
  return s;
}

function repeatedDivision(n: number, base: number): string {
  const lines: string[] = [];
  for (let x = n; x > 0; x = Math.floor(x / base)) {
    lines.push(`${t(x)} &= ${base} \\cdot ${t(Math.floor(x / base))} + ${x % base}`);
  }
  return aligned(lines);
}

function expansion(digits: string, base: number): string {
  const terms = digits.split('').map((d, i) => {
    const power = digits.length - 1 - i;
    return power === 0 ? d : power === 1 ? `${d} \\cdot ${base}` : `${d} \\cdot ${base}^{${power}}`;
  });
  return terms.join(' + ');
}

function baseAccept(digits: string, base: number): string[] {
  return [digits, `${digits}_${base}`, `${digits}_{${base}}`];
}

export const baseConversion: ProblemGenerator = {
  id: 'base-conversion',
  type: 'math',
  category: 'competition',
  difficulties: [2, 3],
  generate(rng, difficulty) {
    const base = { tags: ['number theory', 'number bases'], time: minutes(difficulty === 2 ? 3 : 6) };
    if (difficulty === 2) {
      const b = rng.int(3, 9);
      const n = rng.int(100, 3000);
      const digits = toBase(n, b);
      if (rng.chance(0.5)) {
        return {
          ...base,
          title: 'Decimal to Another Base',
          statement: `Write the decimal number ${m(t(n))} in base ${m(String(b))}.`,
          answer: m(`${digits}_{${b}}`),
          accept: baseAccept(digits, b),
          hints: [`Divide by ${m(String(b))} repeatedly and keep the remainders.`, 'The remainders, read from last to first, are the digits.'],
          solution: `${repeatedDivision(n, b)}\n\nReading the remainders from bottom to top: ${m(`${t(n)} = ${digits}_{${b}}`)}.`,
        };
      }
      return {
        ...base,
        title: 'Another Base to Decimal',
        statement: `Write ${m(`${digits}_{${b}}`)} as a decimal number.`,
        ...intAnswer(n),
        hints: [`Each digit is multiplied by a power of ${m(String(b))}.`],
        solution: m(`${digits}_{${b}} = ${expansion(digits, b)} = ${t(n)}`) + '.',
      };
    }

    if (rng.chance(0.5)) {
      let [b1, b2] = rng.sample([3, 4, 5, 6, 7, 8, 9], 2);
      while ((b1 === 3 && b2 === 9) || (b1 === 9 && b2 === 3)) [b1, b2] = rng.sample([3, 4, 5, 6, 7, 8, 9], 2);
      const n = rng.int(200, 5000);
      const from = toBase(n, b1);
      const to = toBase(n, b2);
      return {
        ...base,
        title: 'Change of Base',
        statement: `Write ${m(`${from}_{${b1}}`)} in base ${m(String(b2))}.`,
        answer: m(`${to}_{${b2}}`),
        accept: baseAccept(to, b2),
        hints: ['Convert to decimal first.', `Then divide by ${m(String(b2))} repeatedly.`],
        solution: `First, ${m(`${from}_{${b1}} = ${expansion(from, b1)} = ${t(n)}`)}. Then\n\n${repeatedDivision(n, b2)}\n\nso the answer is ${m(`${to}_{${b2}}`)}.`,
      };
    }
    const b = rng.int(3, 9);
    const multiply = rng.chance(0.5);
    const x = multiply ? rng.int(b + 1, b * b * 2) : rng.int(b * b, b * b * b * 2);
    const y = multiply ? rng.int(b + 1, b * b * 2) : rng.int(b * b, b * b * b * 2);
    const result = multiply ? x * y : x + y;
    const [dx, dy, dr] = [toBase(x, b), toBase(y, b), toBase(result, b)];
    const op = multiply ? '\\times' : '+';
    return {
      ...base,
      title: multiply ? 'Multiplication in Another Base' : 'Addition in Another Base',
      statement: `Compute ${m(`${dx}_{${b}} ${op} ${dy}_{${b}}`)} and write the result in base ${m(String(b))}.`,
      answer: m(`${dr}_{${b}}`),
      accept: baseAccept(dr, b),
      hints: [multiply ? 'Convert both numbers to decimal, multiply, then convert back.' : `Add column by column, carrying when a column reaches ${m(String(b))}.`],
      solution: `In decimal, ${m(`${dx}_{${b}} = ${x}`)} and ${m(`${dy}_{${b}} = ${y}`)}, so the result is ${m(`${x} ${op} ${y} = ${t(result)}`)}. Converting back:\n\n${repeatedDivision(result, b)}\n\nso the answer is ${m(`${dr}_{${b}}`)}.`,
    };
  },
};

export const NUMBER_THEORY_GENERATORS = [
  lastDigitsOfPower,
  divisorCount,
  gcdLcmWordProblem,
  factorialTrailingZeros,
  inclusionExclusionMultiples,
  modularInverseGenerator,
  baseConversion,
];
