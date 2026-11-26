import { parseProblemFile } from './parse';
import type { Problem } from './types';

// Each content file becomes its own small chunk, loaded in parallel at startup.
const files = import.meta.glob('/content/**/*.md', { query: '?raw', import: 'default' }) as Record<
  string,
  () => Promise<string>
>;

export async function loadProblems(): Promise<Problem[]> {
  const entries = await Promise.all(
    Object.entries(files).map(async ([path, load]) => [path.replace(/^\//, ''), await load()] as const),
  );
  const problems: Problem[] = [];
  const ids = new Set<string>();
  for (const [path, text] of entries) {
    const { problems: parsed, errors } = parseProblemFile(text, path);
    if (errors.length > 0 && import.meta.env.DEV) console.warn(`Problems in ${path}:\n${errors.join('\n')}`);
    for (const problem of parsed) {
      if (ids.has(problem.id)) continue;
      ids.add(problem.id);
      problems.push(problem);
    }
  }
  return problems;
}
