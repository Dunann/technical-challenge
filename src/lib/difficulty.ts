import type { ProblemType } from './types';

export interface Level {
  level: number;
  name: string;
  /** The general meaning of the level. */
  summary: string;
  /** What the level looks like for each type. */
  byType: Record<ProblemType, string>;
  time: { short: string; project: string };
}

export const LEVELS: Level[] = [
  {
    level: 1,
    name: 'Warm-up',
    summary: 'Arithmetic, trivial brainteasers and coding exercises.',
    byType: {
      math: 'Mental arithmetic and trivial puzzles',
      cs: 'Short coding drills, Codeforces 800',
      project: 'A toy script or a single plot',
    },
    time: { short: '1–3 min', project: '15–30 min' },
  },
  {
    level: 2,
    name: 'Easy',
    summary: 'Warm-up problems, a bit more difficult.',
    byType: {
      math: 'Early AMC 8, MATHCOUNTS chapter',
      cs: 'Easy LeetCode, Codeforces 800–900, USACO Bronze',
      project: 'A small script built around one idea',
    },
    time: { short: '2–5 min', project: '30–60 min' },
  },
  {
    level: 3,
    name: 'Medium',
    summary: 'AMC-level math, LeetCode easy, simple projects that lead to small discoveries.',
    byType: {
      math: 'Late AMC 8, early AMC 10 and 12',
      cs: 'LeetCode easy, Codeforces 1000–1100',
      project: 'A simple experiment with a small discovery',
    },
    time: { short: '5–10 min', project: '1–2 hr' },
  },
  {
    level: 4,
    name: 'Medium+',
    summary: 'AMC-level problems, a bit more difficult.',
    byType: {
      math: 'AMC 10 #16–22, AMC 12 #11–18',
      cs: 'LeetCode easy–medium, Codeforces 1200–1300',
      project: 'An experiment or tool with a few parts',
    },
    time: { short: '10–15 min', project: '2–3 hr' },
  },
  {
    level: 5,
    name: 'Hard',
    summary: 'AIME-level math, LeetCode easy–medium, simple ML, CS or math projects.',
    byType: {
      math: 'Last AMC problems, early AIME, HMMT February',
      cs: 'LeetCode medium, Codeforces 1400–1500, USACO Silver',
      project: 'A simple ML, CS or math project',
    },
    time: { short: '15–30 min', project: '3–5 hr' },
  },
  {
    level: 6,
    name: 'Hard+',
    summary: 'AIME-level problems, a bit more difficult.',
    byType: {
      math: 'Middle AIME, HMMT February',
      cs: 'LeetCode medium, Codeforces 1600–1800, USACO Gold',
      project: 'A solid afternoon-long project',
    },
    time: { short: '30–45 min', project: '5–8 hr' },
  },
  {
    level: 7,
    name: 'Olympiad',
    summary: 'USA(J)MO and Putnam level, LeetCode medium–hard. About an hour for a strong solver.',
    byType: {
      math: 'Late AIME, USA(J)MO P1/P4, Putnam A1–B2',
      cs: 'LeetCode hard, Codeforces 1900–2100, USACO Gold',
      project: 'A real component built from scratch',
    },
    time: { short: '1 hr', project: '1 day' },
  },
  {
    level: 8,
    name: 'Olympiad+',
    summary: 'Olympiad problems, more difficult.',
    byType: {
      math: 'USAMO P2/P5, IMO P2/P5, Putnam A3–B4',
      cs: 'Tough LeetCode hard, Codeforces 2200–2400, USACO Platinum',
      project: 'A multi-part system',
    },
    time: { short: '1–2 hr', project: '2–4 days' },
  },
  {
    level: 9,
    name: 'Expert',
    summary: 'Very difficult problems taking multiple hours; implementing complex ideas from CS or AI/ML.',
    byType: {
      math: 'USAMO P3/P6, IMO P3/P6, Putnam A5–B6',
      cs: 'Codeforces 2500–2800, IOI, ICPC World Finals',
      project: 'A complex CS or AI idea, end to end',
    },
    time: { short: '2–5 hr', project: '1 week' },
  },
  {
    level: 10,
    name: 'Expert+',
    summary: 'The hardest problems here.',
    byType: {
      math: 'The hardest IMO and Putnam problems, Miklós Schweitzer',
      cs: 'Codeforces 2900+, the hardest IOI problems',
      project: 'Reproduce a research result',
    },
    time: { short: '5+ hr', project: '2+ weeks' },
  },
];

export function levelInfo(level: number): Level {
  return LEVELS[Math.min(10, Math.max(1, Math.round(level))) - 1];
}

export function typicalTime(level: number, type: ProblemType | 'random'): string {
  const info = levelInfo(level);
  if (type === 'project') return info.time.project;
  if (type === 'random') return `${info.time.short} · projects ${info.time.project}`;
  return info.time.short;
}
