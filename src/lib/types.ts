export type ProblemType = 'math' | 'cs' | 'project';

export const PROBLEM_TYPES: readonly ProblemType[] = ['math', 'cs', 'project'];

/** Allowed categories for each problem type, with display labels. */
export const CATEGORIES: Record<ProblemType, Record<string, string>> = {
  math: {
    arithmetic: 'Arithmetic',
    brainteaser: 'Brainteaser',
    competition: 'Competition',
    computational: 'Computational',
    formal: 'Formal proof',
    course: 'Course review',
  },
  cs: {
    exercise: 'Coding exercise',
    competitive: 'Competitive programming',
    course: 'Course review',
  },
  project: {
    'from-scratch': 'Build from scratch',
    'data-science': 'Data science',
    'model-families': 'Model families',
    discovery: 'Discovery',
    engineering: 'Engineering',
    formal: 'Formal methods',
  },
};

export interface Problem {
  id: string;
  type: ProblemType;
  difficulty: number;
  category: string;
  title: string;
  /** Where the problem comes from, e.g. "AIME I 2019, Problem 5" or "Original". */
  source?: string;
  url?: string;
  tags: string[];
  /** Estimated time for the target solver, e.g. "20 min". */
  time?: string;
  /** Short final answer, written as inline Markdown (math in $...$). */
  answer?: string;
  /** Strings the answer checker accepts. */
  accept?: string[];
  statement: string;
  hints: string[];
  solution?: string;
  notes?: string;
  /** Content file the problem came from (empty for generated problems). */
  file?: string;
  /** True when the problem was produced by a generator. */
  generated?: boolean;
}

export function categoryLabel(type: ProblemType, category: string): string {
  return CATEGORIES[type][category] ?? category;
}
