// Checks every problem file in content/ and every generator.
//
//   npm run validate                    check everything
//   npm run validate -- content/x.md    report errors only for the given files
//                                       (ids are still checked against all files)

import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { GENERATORS } from '../src/generators/index';
import { checkAnswer, parseNumber } from '../src/lib/answer';
import { parseProblemFile } from '../src/lib/parse';
import { findRenderErrors } from '../src/lib/render';
import { Rng } from '../src/lib/rng';
import { CATEGORIES, PROBLEM_TYPES, type Problem } from '../src/lib/types';

const ROOT = resolve(import.meta.dirname, '..');
const CONTENT_DIR = join(ROOT, 'content');

const toPosix = (path: string) => path.split('\\').join('/');

function listMarkdownFiles(dir: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...listMarkdownFiles(path));
    else if (entry.name.endsWith('.md')) files.push(path);
  }
  return files;
}

function checkProblemText(
  problem: Pick<Problem, 'statement' | 'hints' | 'solution' | 'notes' | 'answer' | 'accept' | 'title'>,
): string[] {
  const errors: string[] = [];
  const fields: [string, string | undefined][] = [
    ['title', problem.title],
    ['answer', problem.answer],
    ['statement', problem.statement],
    ['solution', problem.solution],
    ['notes', problem.notes],
    ...problem.hints.map((h, i): [string, string] => [`hint ${i + 1}`, h]),
  ];
  for (const [name, text] of fields) {
    if (!text) continue;
    for (const e of findRenderErrors(text)) errors.push(`${name}: ${e}`);
  }
  // When the shown answer is a plain number, the checker must accept it.
  const shown = problem.answer ? parseNumber(problem.answer) : null;
  if (shown !== null && problem.accept && checkAnswer(problem.answer!, problem) !== 'correct') {
    errors.push(`answer "${problem.answer}" is not matched by any accept value (${problem.accept.join(' | ')})`);
  }
  return errors;
}

const requested = process.argv.slice(2).map((p) => toPosix(relative(ROOT, resolve(p))));
const allFiles = listMarkdownFiles(CONTENT_DIR).map((f) => toPosix(relative(ROOT, f)));
const reportFor = (file: string) => requested.length === 0 || requested.includes(file);

for (const file of requested) {
  if (!allFiles.includes(file)) console.warn(`warning: ${file} is not a .md file under content/`);
}

const errors: string[] = [];
const problems: Problem[] = [];
const idOwners = new Map<string, string[]>();

for (const file of allFiles) {
  const text = readFileSync(join(ROOT, file), 'utf8');
  const result = parseProblemFile(text, file);
  if (reportFor(file)) errors.push(...result.errors);
  if (reportFor(file) && result.problems.length === 0 && result.errors.length === 0) {
    errors.push(`${file}: no problems found (each problem starts with a line "=== PROBLEM ===")`);
  }
  for (const problem of result.problems) {
    problems.push(problem);
    idOwners.set(problem.id, [...(idOwners.get(problem.id) ?? []), file]);
    if (reportFor(file)) {
      for (const e of checkProblemText(problem)) errors.push(`${file} [${problem.id}]: ${e}`);
    }
  }
}

for (const [id, files] of idOwners) {
  if (files.length > 1 && files.some(reportFor)) errors.push(`duplicate id "${id}" in: ${files.join(', ')}`);
}

// The same contest problem filed under two ids: same category and a source line naming a specific problem.
// (A Lean formalization of a contest problem is a different task, so categories are kept apart.)
const bySource = new Map<string, Problem[]>();
for (const p of problems) {
  if (!p.source || !/(problem|#|\bp)\s*\d|\b[ab][1-6]\b|^(leetcode|codeforces|project euler)\s+\d/i.test(p.source)) continue;
  if (/original|style/i.test(p.source)) continue;
  const key = `${p.category}: ${p.source.toLowerCase().replace(/\s+/g, ' ').trim()}`;
  bySource.set(key, [...(bySource.get(key) ?? []), p]);
}
for (const [source, group] of bySource) {
  if (group.length > 1 && group.some((p) => reportFor(p.file ?? ''))) {
    errors.push(`same source "${source}" used by: ${group.map((p) => `${p.id} (${p.file})`).join(', ')}`);
  }
}
// Same judge link under two ids.
const byUrl = new Map<string, Problem[]>();
for (const p of problems) {
  if (!p.url || !/leetcode\.com\/problems|codeforces\.com\/(problemset|contest)|projecteuler\.net\/problem|cses\.fi\/problemset\/task|atcoder\.jp\/contests\/.+\/tasks|usaco\.org\/index\.php\?page=viewproblem/.test(p.url)) continue;
  const key = p.url.replace(/\/+$/, '').replace(/^http:/, 'https:').toLowerCase();
  byUrl.set(key, [...(byUrl.get(key) ?? []), p]);
}
for (const [url, group] of byUrl) {
  if (group.length > 1 && group.some((p) => reportFor(p.file ?? ''))) {
    errors.push(`same problem link ${url} used by: ${group.map((p) => p.id).join(', ')}`);
  }
}

// Generators: every supported level, many seeds.
let generatedCount = 0;
if (requested.length === 0) {
  const generatorIds = new Set<string>();
  for (const generator of GENERATORS) {
    const label = `generator ${generator.id}`;
    if (generatorIds.has(generator.id)) errors.push(`${label}: duplicate generator id`);
    generatorIds.add(generator.id);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(generator.id)) errors.push(`${label}: id must be kebab-case`);
    if (!(generator.category in CATEGORIES[generator.type])) errors.push(`${label}: bad category "${generator.category}"`);
    if (typeof generator.weight === 'object') {
      for (const level of generator.difficulties) {
        if (!(generator.weight[level] > 0)) errors.push(`${label}: no positive weight for level ${level}`);
      }
    }
    for (const difficulty of generator.difficulties) {
      if (!(Number.isInteger(difficulty) && difficulty >= 1 && difficulty <= 10)) {
        errors.push(`${label}: bad difficulty ${difficulty}`);
        continue;
      }
      for (let seed = 1; seed <= 60; seed++) {
        try {
          const p = generator.generate(new Rng(seed * 7919 + difficulty), difficulty);
          const again = generator.generate(new Rng(seed * 7919 + difficulty), difficulty);
          if (JSON.stringify(p) !== JSON.stringify(again)) errors.push(`${label} d${difficulty} seed ${seed}: not deterministic`);
          if (!p.title || !p.statement) errors.push(`${label} d${difficulty} seed ${seed}: missing title or statement`);
          if (p.accept && !p.answer) errors.push(`${label} d${difficulty} seed ${seed}: accept without answer`);
          const textErrors = checkProblemText({ ...p, hints: p.hints ?? [] });
          for (const e of textErrors) errors.push(`${label} d${difficulty} seed ${seed}: ${e}`);
          generatedCount++;
        } catch (e) {
          errors.push(`${label} d${difficulty} seed ${seed}: threw ${e instanceof Error ? e.stack : String(e)}`);
        }
      }
    }
  }
}

// Summary table: problems per type and difficulty, then per category.
const shown = problems.filter((p) => reportFor(p.file ?? ''));
const pad = (s: string | number, n: number) => String(s).padStart(n);
console.log(`\n${shown.length} problems${requested.length ? ' in the given files' : ''}` +
  (requested.length ? '' : `, ${GENERATORS.length} generators (${generatedCount} samples checked)`));
console.log(`${'level'.padEnd(10)}${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((d) => pad(d, 5)).join('')}  total`);
for (const type of PROBLEM_TYPES) {
  const row = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((d) => shown.filter((p) => p.type === type && p.difficulty === d).length);
  const generatorLevels = new Set(GENERATORS.filter((g) => g.type === type).flatMap((g) => g.difficulties));
  const cells = row.map((n, i) => pad(`${n}${generatorLevels.has(i + 1) && !requested.length ? '+' : ''}`, 5));
  console.log(`${type.padEnd(10)}${cells.join('')}  ${pad(row.reduce((a, b) => a + b, 0), 5)}`);
}
if (!requested.length) console.log('(+ means generators also cover that level)');
const byCategory = new Map<string, number>();
for (const p of shown) byCategory.set(`${p.type}/${p.category}`, (byCategory.get(`${p.type}/${p.category}`) ?? 0) + 1);
console.log([...byCategory].sort().map(([k, v]) => `${k}: ${v}`).join(' · '));

if (errors.length > 0) {
  console.error(`\n${errors.length} error(s):`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}
console.log('\nAll checks passed.');
