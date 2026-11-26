import type { Rng } from '../lib/rng';
import type { ProblemType } from '../lib/types';

/** What a generator returns. Text fields use the same Markdown + LaTeX rules as content files. */
export interface GeneratedProblem {
  title: string;
  statement: string;
  /** Short final answer as inline Markdown, e.g. "$1554$" or "$\\frac{3}{8}$". */
  answer?: string;
  /** Strings the answer checker accepts, e.g. ["1554"] or ["3/8", "0.375"]. */
  accept?: string[];
  hints?: string[];
  solution?: string;
  tags?: string[];
  /** Estimated time, e.g. "2 min". */
  time?: string;
}

export interface ProblemGenerator {
  /** Unique kebab-case id, e.g. "mental-multiplication". */
  id: string;
  type: ProblemType;
  /** A category allowed for this type (see CATEGORIES in src/lib/types.ts). */
  category: string;
  /** Difficulty levels this generator can produce. */
  difficulties: number[];
  /**
   * How many hand-written problems this generator is worth when the site draws
   * from a (type, difficulty) pool: one number for every level, or one per level
   * ({ 1: 1.2, 2: 0.5 }). Default 3.
   */
  weight?: number | Record<number, number>;
  /** Must be deterministic: the same rng seed and difficulty give the same problem. */
  generate(rng: Rng, difficulty: number): GeneratedProblem;
}
