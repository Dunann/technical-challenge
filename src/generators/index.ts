import { ARITHMETIC_GENERATORS } from './arithmetic';
import { COUNTING_GENERATORS } from './counting';
import { CS_ALGORITHM_GENERATORS } from './cs-algorithms';
import { CS_BITS_GENERATORS } from './cs-bits';
import { CS_TRACING_GENERATORS } from './cs-tracing';
import { integerEigenvalues, LINEAR_ALGEBRA_GENERATORS } from './linear-algebra';
import { modularInverseGenerator, NUMBER_THEORY_GENERATORS } from './number-theory';
import { PROBABILITY_GENERATORS } from './probability';
import type { ProblemGenerator } from './types';

// Weights. The site draws from a (type, level) pool in which a generator counts as `weight`
// hand-written problems. Expected hand-written counts: math 12 / 25 / 30 / 30 at levels 1-4,
// cs 12 / 20 / 25 at levels 1-3. These weights make generated problems about 44%, 25%, 15%
// and 11% of math draws at levels 1-4, and about 34%, 19% and 11% of cs draws at levels 1-3.

/** Arithmetic drills carry level 1 and taper off quickly. */
const ARITHMETIC_WEIGHTS = { 1: 1.2, 2: 0.5, 3: 0.1 };
/** Competition and course drills at levels 2-4. */
const MATH_WEIGHT = 0.26;
/** Generators that start at level 3, so they carry more of levels 3 and 4. */
const MATH_UPPER_WEIGHT = 0.4;
const CS_WEIGHTS = { 1: 0.7, 2: 0.4, 3: 0.3 };

const mathGenerators = [...NUMBER_THEORY_GENERATORS, ...COUNTING_GENERATORS, ...LINEAR_ALGEBRA_GENERATORS, ...PROBABILITY_GENERATORS];
const upperMath: ProblemGenerator[] = [modularInverseGenerator, integerEigenvalues];
const csGenerators = [...CS_BITS_GENERATORS, ...CS_TRACING_GENERATORS, ...CS_ALGORITHM_GENERATORS];

/** Every procedural problem generator. Add new generators here. */
export const GENERATORS: ProblemGenerator[] = [
  ...ARITHMETIC_GENERATORS.map((g) => ({ ...g, weight: ARITHMETIC_WEIGHTS })),
  ...mathGenerators.map((g) => ({ ...g, weight: upperMath.includes(g) ? MATH_UPPER_WEIGHT : MATH_WEIGHT })),
  ...csGenerators.map((g) => ({ ...g, weight: CS_WEIGHTS })),
];
