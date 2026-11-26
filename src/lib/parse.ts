import { CATEGORIES, PROBLEM_TYPES, type Problem, type ProblemType } from './types';

// File format (see CONTENT_GUIDE.md):
//
//   === PROBLEM ===
//   id: some-id
//   type: math
//   ...more "key: value" lines...
//   --- statement ---
//   Markdown...
//   --- hint ---
//   Markdown...
//   --- solution ---
//   Markdown...

const PROBLEM_MARKER = /^=== PROBLEM ===\s*$/;
const SECTION_MARKER = /^--- (statement|hint|solution|notes) ---\s*$/;
const META_LINE = /^([a-z]+):(.*)$/;
const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const REQUIRED_KEYS = ['id', 'type', 'difficulty', 'category', 'title'] as const;
const KNOWN_KEYS = new Set<string>([
  ...REQUIRED_KEYS,
  'source',
  'url',
  'tags',
  'time',
  'answer',
  'accept',
]);

export interface ParseResult {
  problems: Problem[];
  errors: string[];
}

interface Block {
  /** 1-based line number of the "=== PROBLEM ===" marker. */
  markerLine: number;
  lines: string[];
}

export function parseProblemFile(text: string, file = ''): ParseResult {
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  const blocks: Block[] = [];
  let current: Block | null = null;

  lines.forEach((line, index) => {
    if (PROBLEM_MARKER.test(line)) {
      current = { markerLine: index + 1, lines: [] };
      blocks.push(current);
    } else if (current) {
      current.lines.push(line);
    }
    // Text before the first marker is a file header and is ignored.
  });

  const problems: Problem[] = [];
  const errors: string[] = [];
  for (const block of blocks) {
    const result = parseBlock(block, file);
    errors.push(...result.errors);
    if (result.problem) problems.push(result.problem);
  }
  return { problems, errors };
}

function parseBlock(block: Block, file: string): { problem?: Problem; errors: string[] } {
  const errors: string[] = [];
  const meta: Record<string, string> = {};
  const sections: { name: string; lines: string[] }[] = [];
  let label = `${file}:${block.markerLine}`;
  const error = (message: string) => errors.push(`${label}: ${message}`);

  block.lines.forEach((line, offset) => {
    const lineNumber = block.markerLine + offset + 1;
    const section = SECTION_MARKER.exec(line);
    if (section) {
      sections.push({ name: section[1], lines: [] });
      return;
    }
    if (sections.length > 0) {
      sections[sections.length - 1].lines.push(line);
      return;
    }
    if (line.trim() === '') return;
    const match = META_LINE.exec(line);
    if (!match) {
      error(`line ${lineNumber}: expected "key: value" metadata before the first section, got "${line}"`);
      return;
    }
    const key = match[1];
    const value = match[2].trim();
    if (!KNOWN_KEYS.has(key)) error(`line ${lineNumber}: unknown metadata key "${key}"`);
    if (key in meta) error(`line ${lineNumber}: duplicate metadata key "${key}"`);
    meta[key] = value;
    if (key === 'id') label = `${file}:${block.markerLine} [${value}]`;
  });

  for (const key of REQUIRED_KEYS) {
    if (!meta[key]) error(`missing required metadata "${key}"`);
  }

  const id = meta.id ?? '';
  if (id && !ID_PATTERN.test(id)) error(`id "${id}" must use only lowercase letters, digits and single hyphens`);

  const type = meta.type as ProblemType;
  if (meta.type && !PROBLEM_TYPES.includes(type)) {
    error(`type "${meta.type}" must be one of: ${PROBLEM_TYPES.join(', ')}`);
  }

  const difficulty = Number(meta.difficulty);
  if (meta.difficulty && !(Number.isInteger(difficulty) && difficulty >= 1 && difficulty <= 10)) {
    error(`difficulty "${meta.difficulty}" must be an integer from 1 to 10`);
  }

  if (meta.category && PROBLEM_TYPES.includes(type) && !(meta.category in CATEGORIES[type])) {
    error(`category "${meta.category}" is not allowed for type "${type}"; use one of: ${Object.keys(CATEGORIES[type]).join(', ')}`);
  }

  if (meta.url && !/^https?:\/\/\S+$/.test(meta.url)) error(`url "${meta.url}" must be an http(s) URL`);
  if (meta.accept !== undefined && !meta.answer) error('"accept" is given but "answer" is missing');

  const sectionText = (name: string) =>
    sections.filter((s) => s.name === name).map((s) => trimBlankLines(s.lines).join('\n'));

  const statements = sectionText('statement');
  const solutions = sectionText('solution');
  const notes = sectionText('notes');
  const hints = sectionText('hint');

  if (statements.length !== 1) error(`expected exactly one "--- statement ---" section, found ${statements.length}`);
  if (solutions.length > 1) error('more than one "--- solution ---" section');
  if (notes.length > 1) error('more than one "--- notes ---" section');
  for (const [name, texts] of [['statement', statements], ['solution', solutions], ['notes', notes], ['hint', hints]] as const) {
    if (texts.some((t) => t.trim() === '')) error(`empty "${name}" section`);
  }

  if (errors.length > 0) return { errors };

  const problem: Problem = {
    id,
    type,
    difficulty,
    category: meta.category,
    title: meta.title,
    source: meta.source || undefined,
    url: meta.url || undefined,
    tags: (meta.tags ?? '')
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean),
    time: meta.time || undefined,
    answer: meta.answer || undefined,
    accept: meta.accept
      ? meta.accept
          .split('|')
          .map((a) => a.trim())
          .filter(Boolean)
      : undefined,
    statement: statements[0],
    hints,
    solution: solutions[0],
    notes: notes[0],
    file,
  };
  return { problem, errors };
}

function trimBlankLines(lines: string[]): string[] {
  let start = 0;
  let end = lines.length;
  while (start < end && lines[start].trim() === '') start++;
  while (end > start && lines[end - 1].trim() === '') end--;
  return lines.slice(start, end);
}
