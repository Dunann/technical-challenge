import type { Problem } from './types';

export type Verdict = 'correct' | 'incorrect';

/** Lowercase, drop spaces, dollar signs, LaTeX spacing and sizing commands, and a trailing period. */
export function normalizeAnswer(input: string): string {
  let s = input.trim().toLowerCase();
  s = s.replace(/\\(left|right|displaystyle|textstyle|,|;|!|:|quad|qquad)/g, '');
  s = s.replace(/\\text(bf|rm|it)?\{([^}]*)\}/g, '$2');
  s = s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)');
  s = s.replace(/[\s$~]/g, '');
  s = s.replace(/\.$/, '');
  // "(c)" and "c" are the same multiple-choice answer.
  s = s.replace(/^\(([a-e])\)$/, '$1');
  return s;
}

/** Parse integers, decimals, scientific notation, fractions "a/b", and "(a)/(b)". Returns null otherwise. */
export function parseNumber(input: string): number | null {
  let s = normalizeAnswer(input);
  // Thousands separators like 1,000,000 (but not tuples like 1,2).
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');
  const number = String.raw`[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?`;
  const plain = new RegExp(`^${number}$`);
  const fraction = new RegExp(`^\\(?(${number})\\)?/\\(?(${number})\\)?$`);
  if (plain.test(s)) return Number(s);
  const match = fraction.exec(s);
  if (match) {
    const denominator = Number(match[2]);
    if (denominator === 0) return null;
    return Number(match[1]) / denominator;
  }
  return null;
}

function numbersMatch(a: number, b: number): boolean {
  return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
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
  const given = normalizeAnswer(input);
  if (given === '') return 'incorrect';
  const givenNumber = parseNumber(input);
  for (const accepted of acceptedAnswers(problem)) {
    const acceptedNumber = parseNumber(accepted);
    if (givenNumber !== null && acceptedNumber !== null) {
      if (numbersMatch(givenNumber, acceptedNumber)) return 'correct';
    } else if (normalizeAnswer(accepted) === given) {
      return 'correct';
    }
  }
  return 'incorrect';
}
