import type { ProblemGenerator } from '../generators/types';
import { Rng, randomSeed } from './rng';
import { PROBLEM_TYPES, type Problem, type ProblemType } from './types';

export type TypeChoice = ProblemType | 'random';

/** How often "Random" picks each type. Math and CS get a little more weight than projects. */
export const RANDOM_TYPE_WEIGHTS: Record<ProblemType, number> = { math: 0.4, cs: 0.4, project: 0.2 };

const DEFAULT_GENERATOR_WEIGHT = 3;

/** A generator's weight at one level. */
export function generatorWeight(generator: ProblemGenerator, level: number): number {
  const weight = generator.weight ?? DEFAULT_GENERATOR_WEIGHT;
  return typeof weight === 'number' ? weight : (weight[level] ?? DEFAULT_GENERATOR_WEIGHT);
}
const GENERATED_ID = /^gen-(.+)-d(\d+)-([0-9a-z]+)$/;

export interface DrawRequest {
  type: TypeChoice;
  difficulty: number;
  /** Only draw from this category (ignored when type is "random"). */
  category: string | null;
  /** Ids already seen; unseen problems are preferred. */
  seen: Set<string>;
  /** The problem on screen now; never drawn again immediately. */
  currentId?: string;
}

export interface DrawResult {
  problem: Problem;
  /** Shown to the user when the draw had to bend the request. */
  note?: string;
}

export class ProblemBank {
  readonly problems: Problem[];
  readonly generators: ProblemGenerator[];
  private byId = new Map<string, Problem>();

  constructor(problems: Problem[], generators: ProblemGenerator[]) {
    this.problems = problems;
    this.generators = generators;
    for (const p of problems) this.byId.set(p.id, p);
  }

  /** Find a problem by id, rebuilding generated problems from their id. */
  get(id: string): Problem | undefined {
    const stored = this.byId.get(id);
    if (stored) return stored;
    const match = GENERATED_ID.exec(id);
    if (!match) return undefined;
    const generator = this.generators.find((g) => g.id === match[1]);
    const difficulty = Number(match[2]);
    if (!generator || !generator.difficulties.includes(difficulty)) return undefined;
    return materialize(generator, difficulty, parseInt(match[3], 36));
  }

  staticCount(type: ProblemType, difficulty: number, category: string | null = null): number {
    return this.staticCandidates(type, difficulty, category).length;
  }

  hasGenerator(type: ProblemType, difficulty: number, category: string | null = null): boolean {
    return this.generatorCandidates(type, difficulty, category).length > 0;
  }

  /** Categories that have anything to draw for this type and level. */
  categoriesAt(type: ProblemType, difficulty: number): Set<string> {
    const found = new Set<string>();
    for (const p of this.problems) if (p.type === type && p.difficulty === difficulty) found.add(p.category);
    for (const g of this.generators) if (g.type === type && g.difficulties.includes(difficulty)) found.add(g.category);
    return found;
  }

  draw(request: DrawRequest, rng: Rng = new Rng(randomSeed())): DrawResult | null {
    const type = request.type === 'random' ? this.pickType(request.difficulty, rng) : request.type;
    if (!type) return null;
    const category = request.type === 'random' ? null : request.category;

    const level = this.nearestLevelWithProblems(type, request.difficulty, category);
    if (level === null) return null;
    const notes: string[] = [];
    if (level !== request.difficulty) {
      notes.push(`Nothing at level ${request.difficulty} here yet, so this one is from level ${level}.`);
    }

    const all = this.staticCandidates(type, level, category).filter((p) => p.id !== request.currentId);
    let pool = all.filter((p) => !request.seen.has(p.id));
    const generators = this.generatorCandidates(type, level, category);
    if (pool.length === 0 && all.length > 0) {
      pool = all;
      if (generators.length === 0) notes.push('You have seen every problem in this set, so this is a repeat.');
    }

    const totalGeneratorWeight = generators.reduce((sum, g) => sum + generatorWeight(g, level), 0);
    const total = pool.length + totalGeneratorWeight;
    if (total === 0) return null;

    let ticket = rng.next() * total;
    if (ticket < pool.length) {
      return { problem: pool[Math.floor(ticket)], note: notes.join(' ') || undefined };
    }
    ticket -= pool.length;
    for (const g of generators) {
      ticket -= generatorWeight(g, level);
      if (ticket < 0) return { problem: materialize(g, level, randomSeed()), note: notes.join(' ') || undefined };
    }
    const last = generators[generators.length - 1];
    return { problem: materialize(last, level, randomSeed()), note: notes.join(' ') || undefined };
  }

  private staticCandidates(type: ProblemType, difficulty: number, category: string | null): Problem[] {
    return this.problems.filter(
      (p) => p.type === type && p.difficulty === difficulty && (category === null || p.category === category),
    );
  }

  private generatorCandidates(type: ProblemType, difficulty: number, category: string | null): ProblemGenerator[] {
    return this.generators.filter(
      (g) => g.type === type && g.difficulties.includes(difficulty) && (category === null || g.category === category),
    );
  }

  private hasAny(type: ProblemType, difficulty: number, category: string | null): boolean {
    return this.staticCount(type, difficulty, category) > 0 || this.hasGenerator(type, difficulty, category);
  }

  private nearestLevelWithProblems(type: ProblemType, difficulty: number, category: string | null): number | null {
    for (let distance = 0; distance <= 9; distance++) {
      // Prefer the harder neighbour first: an easier problem is the bigger letdown.
      for (const level of [difficulty + distance, difficulty - distance]) {
        if (level >= 1 && level <= 10 && this.hasAny(type, level, category)) return level;
      }
    }
    return null;
  }

  private pickType(difficulty: number, rng: Rng): ProblemType | null {
    const available = PROBLEM_TYPES.filter((t) => this.hasAny(t, difficulty, null));
    const candidates = available.length > 0 ? available : PROBLEM_TYPES.filter((t) => this.problems.some((p) => p.type === t));
    if (candidates.length === 0) return null;
    const total = candidates.reduce((sum, t) => sum + RANDOM_TYPE_WEIGHTS[t], 0);
    let ticket = rng.next() * total;
    for (const t of candidates) {
      ticket -= RANDOM_TYPE_WEIGHTS[t];
      if (ticket < 0) return t;
    }
    return candidates[candidates.length - 1];
  }
}

export function materialize(generator: ProblemGenerator, difficulty: number, seed: number): Problem {
  const out = generator.generate(new Rng(seed), difficulty);
  return {
    id: `gen-${generator.id}-d${difficulty}-${(seed >>> 0).toString(36)}`,
    type: generator.type,
    difficulty,
    category: generator.category,
    title: out.title,
    source: 'Generated',
    tags: out.tags ?? [],
    time: out.time,
    answer: out.answer,
    accept: out.accept,
    statement: out.statement,
    hints: out.hints ?? [],
    solution: out.solution,
    generated: true,
  };
}
