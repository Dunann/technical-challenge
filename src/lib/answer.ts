import type { Problem } from './types';

export type Verdict = 'correct' | 'incorrect';

/**
 * Lowercase and simplify: drop spaces, dollar signs and LaTeX spacing; turn
 * \frac, \sqrt, \pi, \cdot and braces into plain expression syntax.
 */
export function normalizeAnswer(input: string): string {
  let s = input.trim().toLowerCase();
  s = s.replace(/\\(left|right|displaystyle|textstyle|,|;|!|:|quad|qquad)/g, '');
  s = s.replace(/\\text(bf|rm|it)?\{([^}]*)\}/g, '$2');
  // Inner fractions first, so \frac{\frac{1}{2}}{3} works.
  for (let i = 0; i < 4; i++) s = s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)');
  s = s.replace(/\\sqrt\{([^{}]*)\}/g, 'sqrt($1)');
  s = s.replace(/\\(pi|sqrt)/g, '$1');
  s = s.replace(/\\(cdot|times)/g, '*');
  s = s.replace(/[{}]/g, (b) => (b === '{' ? '(' : ')'));
  s = s.replace(/\\/g, '');
  s = s.replace(/[\s$~]/g, '');
  s = s.replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/×/g, '*').replace(/−/g, '-');
  s = s.replace(/\.$/, '');
  // "(c)" and "c" are the same multiple-choice answer.
  s = s.replace(/^\(([a-e])\)$/, '$1');
  return s;
}

/**
 * Evaluate a small arithmetic expression: numbers, + - * / ^, parentheses,
 * sqrt, pi, and implicit multiplication ("2sqrt(3)", "3pi/4").
 * Returns null for anything else.
 */
function evaluate(expression: string): number | null {
  const tokens = expression.match(/\d+\.?\d*(?:e[-+]?\d+)?|\.\d+(?:e[-+]?\d+)?|sqrt|pi|[-+*/^()]/g);
  if (!tokens || tokens.join('') !== expression) return null;
  let position = 0;
  const peek = () => tokens[position];
  const next = () => tokens[position++];

  function parseSum(): number {
    let value = parseProduct();
    while (peek() === '+' || peek() === '-') value = next() === '+' ? value + parseProduct() : value - parseProduct();
    return value;
  }
  function parseProduct(): number {
    let value = parseUnary();
    for (;;) {
      const t = peek();
      if (t === '*') {
        next();
        value *= parseUnary();
      } else if (t === '/') {
        next();
        value /= parseUnary();
      } else if (t !== undefined && (/^[\d.]/.test(t) || t === 'sqrt' || t === 'pi' || t === '(')) {
        value *= parsePower(); // implicit multiplication
      } else {
        return value;
      }
    }
  }
  function parseUnary(): number {
    if (peek() === '-') {
      next();
      return -parseUnary();
    }
    if (peek() === '+') {
      next();
      return parseUnary();
    }
    return parsePower();
  }
  function parsePower(): number {
    const base = parseAtom();
    if (peek() === '^') {
      next();
      return Math.pow(base, parseUnary());
    }
    return base;
  }
  function parseAtom(): number {
    const t = next();
    if (t === undefined) throw new Error('end');
    if (t === '(') {
      const value = parseSum();
      if (next() !== ')') throw new Error(')');
      return value;
    }
    if (t === 'pi') return Math.PI;
    if (t === 'sqrt') return Math.sqrt(parsePower());
    if (/^[\d.]/.test(t)) return Number(t);
    throw new Error(t);
  }

  try {
    const value = parseSum();
    return position === tokens.length && Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

/** Parse a number or a simple expression ("3/8", "2sqrt(3)", "\frac{\pi}{4}"). Returns null otherwise. */
export function parseNumber(input: string): number | null {
  let s = normalizeAnswer(input);
  // Thousands separators like 1,000,000 (but not tuples like 1,2).
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');
  // Letters other than sqrt, pi and the e of scientific notation mean this is not a number.
  if (s === '' || /[a-z]/.test(s.replace(/sqrt|pi/g, '').replace(/(\d\.?)e([-+]?\d)/g, '$1$2'))) return null;
  return evaluate(s);
}

/** Split "(a, b, c)" into its parts, respecting nested parentheses. Null if not a tuple. */
function splitTuple(input: string): string[] | null {
  const s = normalizeAnswer(input);
  const inner = /^[([](.*)[)\]]$/.exec(s)?.[1] ?? s;
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  for (const c of inner) {
    if (c === '(' || c === '[') depth++;
    if (c === ')' || c === ']') depth--;
    if (c === ',' && depth === 0) {
      parts.push(current);
      current = '';
    } else {
      current += c;
    }
  }
  parts.push(current);
  return parts.length > 1 ? parts : null;
}

function decimals(input: string): number {
  return /\.(\d+)$/.exec(normalizeAnswer(input))?.[1].length ?? 0;
}

/** Half a unit in the last digit of a number written in scientific notation ("3.2e10" → 5e8). */
function scientificHalfUnit(text: string): number | null {
  const match = /^[-+]?\d*\.?(\d*)e([-+]?\d+)$/.exec(normalizeAnswer(text));
  if (!match) return null;
  return 0.5 * 10 ** (Number(match[2]) - match[1].length);
}

/**
 * Exact match up to floating-point error, with two allowances for rounding:
 * an accepted value written in scientific notation is approximate, so anything
 * that rounds to it matches; and a typed decimal with at least two places
 * matches a non-integer answer it correctly rounds (2.236 for √5).
 */
function numbersMatch(given: number, accepted: number, givenText: string, acceptedText: string): boolean {
  const difference = Math.abs(given - accepted);
  if (difference <= 1e-9 * Math.max(1, Math.abs(given), Math.abs(accepted))) return true;
  const acceptedUnit = scientificHalfUnit(acceptedText);
  if (acceptedUnit !== null && difference <= acceptedUnit * (1 + 1e-9)) return true;
  const givenUnit = scientificHalfUnit(givenText);
  if (givenUnit !== null && acceptedUnit !== null && difference <= givenUnit * (1 + 1e-9)) return true;
  const places = decimals(givenText);
  if (places >= 2 && !Number.isInteger(accepted)) return difference <= 0.5 * 10 ** -places + 1e-12;
  return false;
}

/** A plain integer ("-42", "1,000,000", "007"), as a BigInt so large answers compare exactly. */
function plainInteger(input: string): bigint | null {
  let s = normalizeAnswer(input);
  if (/^[-+]?\d{1,3}(,\d{3})+$/.test(s)) s = s.replace(/,/g, '');
  return /^[-+]?\d+$/.test(s) ? BigInt(s.replace(/^\+/, '')) : null;
}

function valuesMatch(given: string, accepted: string): boolean {
  const givenInteger = plainInteger(given);
  const acceptedInteger = plainInteger(accepted);
  if (givenInteger !== null && acceptedInteger !== null) return givenInteger === acceptedInteger;
  const givenNumber = parseNumber(given);
  const acceptedNumber = parseNumber(accepted);
  if (givenNumber !== null && acceptedNumber !== null) return numbersMatch(givenNumber, acceptedNumber, given, accepted);
  return normalizeAnswer(given) === normalizeAnswer(accepted);
}

/** The inputs a problem accepts: its "accept" list, or its answer when that is a plain number. */
export function acceptedAnswers(problem: Pick<Problem, 'answer' | 'accept'>): string[] {
  if (problem.accept && problem.accept.length > 0) return problem.accept;
  if (problem.answer && parseNumber(problem.answer) !== null) return [problem.answer];
  return [];
}

export function canCheck(problem: Pick<Problem, 'answer' | 'accept'>): boolean {
  return acceptedAnswers(problem).length > 0;
}

export function checkAnswer(input: string, problem: Pick<Problem, 'answer' | 'accept'>): Verdict {
  if (normalizeAnswer(input) === '') return 'incorrect';
  for (const accepted of acceptedAnswers(problem)) {
    if (valuesMatch(input, accepted)) return 'correct';
    const givenParts = splitTuple(input);
    const acceptedParts = splitTuple(accepted);
    if (
      givenParts &&
      acceptedParts &&
      givenParts.length === acceptedParts.length &&
      givenParts.every((part, i) => valuesMatch(part, acceptedParts[i]))
    ) {
      return 'correct';
    }
  }
  return 'incorrect';
}
