// Small shared helpers for the problem generators: integer math, exact fractions,
// number formatting for KaTeX, Python-style division, and text building.

// ---------- Integers ----------

/** Greatest common divisor (always non-negative). */
export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

export function lcm(a: number, b: number): number {
  return (Math.abs(a) / gcd(a, b)) * Math.abs(b);
}

export function lcmOf(values: number[]): number {
  return values.reduce((acc, v) => lcm(acc, v), 1);
}

/** Binomial coefficient C(n, k), exact while the result is a safe integer. */
export function binom(n: number, k: number): number {
  if (k < 0 || n < 0 || k > n) return 0;
  k = Math.min(k, n - k);
  let result = 1n;
  for (let i = 0; i < k; i++) result = (result * BigInt(n - i)) / BigInt(i + 1);
  return toSafeNumber(result);
}

export function factorial(n: number): number {
  let result = 1n;
  for (let i = 2; i <= n; i++) result *= BigInt(i);
  return toSafeNumber(result);
}

export function toSafeNumber(value: bigint): number {
  const n = Number(value);
  if (!Number.isSafeInteger(n)) throw new Error(`number too large: ${value}`);
  return n;
}

/** base^exponent mod modulus, for non-negative exponent. */
export function modPow(base: number, exponent: number, modulus: number): number {
  let result = 1n;
  let b = BigInt(((base % modulus) + modulus) % modulus);
  let e = BigInt(exponent);
  const m = BigInt(modulus);
  while (e > 0n) {
    if (e & 1n) result = (result * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return Number(result % m);
}

/** Prime factorization as [prime, exponent] pairs in increasing order of prime. */
export function factorize(n: number): [number, number][] {
  const factors: [number, number][] = [];
  let rest = n;
  for (let p = 2; p * p <= rest; p++) {
    let e = 0;
    while (rest % p === 0) {
      rest /= p;
      e++;
    }
    if (e > 0) factors.push([p, e]);
  }
  if (rest > 1) factors.push([rest, 1]);
  return factors;
}

export function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let p = 2; p * p <= n; p++) if (n % p === 0) return false;
  return true;
}

/** TeX for a factorization, e.g. "2^{3} \cdot 3 \cdot 5^{2}". */
export function factorizationTex(factors: [number, number][]): string {
  return factors.map(([p, e]) => (e === 1 ? `${p}` : `${p}^{${e}}`)).join(' \\cdot ');
}

/** Python's a // b (floor division). */
export function pyFloorDiv(a: number, b: number): number {
  return Math.floor(a / b);
}

/** Python's a % b (result has the sign of b). */
export function pyMod(a: number, b: number): number {
  return a - b * Math.floor(a / b);
}

export function sum(values: number[]): number {
  return values.reduce((a, b) => a + b, 0);
}

export function range(start: number, end: number): number[] {
  const out: number[] = [];
  for (let i = start; i < end; i++) out.push(i);
  return out;
}

// ---------- Exact fractions ----------

export interface Fraction {
  num: number;
  den: number;
}

/** A fraction in lowest terms with a positive denominator. */
export function frac(num: number, den = 1): Fraction {
  if (den === 0) throw new Error('zero denominator');
  if (!Number.isSafeInteger(num) || !Number.isSafeInteger(den)) throw new Error(`fraction overflow: ${num}/${den}`);
  const g = gcd(num, den) || 1;
  const sign = den < 0 ? -1 : 1;
  return { num: (sign * num) / g + 0, den: (sign * den) / g };
}

export function addF(a: Fraction, b: Fraction): Fraction {
  const d = lcm(a.den, b.den);
  return frac(a.num * (d / a.den) + b.num * (d / b.den), d);
}

export function subF(a: Fraction, b: Fraction): Fraction {
  return addF(a, frac(-b.num, b.den));
}

export function mulF(a: Fraction, b: Fraction): Fraction {
  const g1 = gcd(a.num, b.den) || 1;
  const g2 = gcd(b.num, a.den) || 1;
  return frac((a.num / g1) * (b.num / g2), (a.den / g2) * (b.den / g1));
}

export function divF(a: Fraction, b: Fraction): Fraction {
  if (b.num === 0) throw new Error('division by zero');
  return mulF(a, frac(b.den, b.num));
}

export function sumF(values: Fraction[]): Fraction {
  return values.reduce((acc, v) => addF(acc, v), frac(0));
}

export function powF(a: Fraction, n: number): Fraction {
  let result = frac(1);
  for (let i = 0; i < n; i++) result = mulF(result, a);
  return result;
}

export function fracEquals(a: Fraction, b: Fraction): boolean {
  return a.num === b.num && a.den === b.den;
}

/** TeX for a fraction: "\frac{3}{8}", "-\frac{3}{8}" or an integer. */
export function fracTex(f: Fraction, command = '\\frac'): string {
  if (f.den === 1) return texNumber(f.num);
  const sign = f.num < 0 ? '-' : '';
  return `${sign}${command}{${texNumber(Math.abs(f.num))}}{${texNumber(f.den)}}`;
}

/** "\frac{6}{36} = \frac{1}{6}", or just "\frac{25}{216}" when it is already in lowest terms. */
export function ratioTex(num: number, den: number): string {
  const reduced = frac(num, den);
  const raw = `\\frac{${texNumber(num)}}{${texNumber(den)}}`;
  return reduced.num === num && reduced.den === den ? raw : `${raw} = ${fracTex(reduced)}`;
}

/** Plain text for a fraction: "3/8" or "5". */
export function fracText(f: Fraction): string {
  return f.den === 1 ? `${f.num}` : `${f.num}/${f.den}`;
}

/** The exact decimal expansion when it terminates within maxDigits digits, else null. */
export function terminatingDecimal(f: Fraction, maxDigits = 10): string | null {
  let d = f.den;
  let twos = 0;
  let fives = 0;
  while (d % 2 === 0) {
    d /= 2;
    twos++;
  }
  while (d % 5 === 0) {
    d /= 5;
    fives++;
  }
  if (d !== 1) return null;
  const digits = Math.max(twos, fives);
  if (digits > maxDigits) return null;
  const scaled = (BigInt(f.num) * 10n ** BigInt(digits)) / BigInt(f.den);
  return scaledToDecimal(scaled, digits);
}

/** Write an integer scaled by 10^digits as a decimal string, e.g. (4375, 4) -> "0.4375". */
export function scaledToDecimal(scaled: bigint, digits: number): string {
  const negative = scaled < 0n;
  const abs = (negative ? -scaled : scaled).toString().padStart(digits + 1, '0');
  const whole = abs.slice(0, abs.length - digits);
  const part = digits > 0 ? `.${abs.slice(abs.length - digits)}` : '';
  return `${negative ? '-' : ''}${whole}${part}`;
}

/** Answer-checker inputs for a fraction: "3/8" and, when it terminates, "0.375". */
export function fracAccept(f: Fraction): string[] {
  const out = [fracText(f)];
  const decimal = terminatingDecimal(f);
  if (decimal !== null && decimal !== out[0]) out.push(decimal);
  return out;
}

// ---------- Formatting ----------

/** An integer for KaTeX with thousands separators from 10000 up: 1081, 12{,}345, -1{,}000{,}000. */
export function texNumber(n: number | bigint): string {
  const s = n.toString();
  const negative = s.startsWith('-');
  const digits = negative ? s.slice(1) : s;
  if (digits.length <= 4) return s;
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '{,}');
  return `${negative ? '-' : ''}${grouped}`;
}

/** Wrap TeX in inline math. */
export function m(tex: string): string {
  return `$${tex}$`;
}

/** A display-math block on its own lines. */
export function display(tex: string): string {
  return `$$\n${tex}\n$$`;
}

/** Display math with aligned lines, e.g. ["x &= 1", "&= 2"]. */
export function aligned(lines: string[]): string {
  return display(`\\begin{aligned}\n${lines.join(' \\\\\n')}\n\\end{aligned}`);
}

/** A fenced code block. */
export function codeBlock(language: string, code: string): string {
  return '```' + language + '\n' + code.replace(/\n+$/, '') + '\n```';
}

/** Standard answer fields for an integer answer. */
export function intAnswer(n: number): { answer: string; accept: string[] } {
  return { answer: m(texNumber(n)), accept: [String(n)] };
}

/** Standard answer fields for a fraction answer. */
export function fracAnswer(f: Fraction): { answer: string; accept: string[] } {
  return { answer: m(fracTex(f)), accept: fracAccept(f) };
}

/** Accept variants for a list of numbers: "7, 2, 4" as 7,2,4 and [7,2,4] and (7,2,4). */
export function listAccept(values: (number | string)[]): string[] {
  const joined = values.join(',');
  return [joined, `[${joined}]`, `(${joined})`];
}

/** "a", "a and b", "a, b and c". */
export function joinWords(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

export function plural(n: number, word: string, pluralWord = `${word}s`): string {
  return `${n} ${n === 1 ? word : pluralWord}`;
}

/** Signed term for building sums: " + 3", " - 3". */
export function signed(n: number, tex = texNumber(Math.abs(n))): string {
  return n < 0 ? ` - ${tex}` : ` + ${tex}`;
}

/** Wrap negative numbers in parentheses: -3 -> (-3). */
export function paren(n: number): string {
  return n < 0 ? `(${texNumber(n)})` : texNumber(n);
}

export function minutes(n: number): string {
  return `${n} min`;
}
