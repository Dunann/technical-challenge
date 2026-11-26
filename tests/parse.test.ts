import { describe, expect, it } from 'vitest';
import { parseProblemFile } from '../src/lib/parse';
import { extractMath, findRenderErrors, renderMarkdown } from '../src/lib/render';

const SAMPLE = `File header, ignored.

=== PROBLEM ===
id: sample-one
type: math
difficulty: 3
category: competition
title: A Sample
tags: Algebra, counting
answer: $5$
accept: 5 | five
--- statement ---
Find $x$ if $x + 1 = 6$.
--- hint ---
Subtract.
--- hint ---
Subtract 1.
--- solution ---
$x = 5$.

=== PROBLEM ===
id: Bad_Id
type: math
difficulty: 12
category: nothing
title: Broken
--- statement ---
Text.
`;

describe('parseProblemFile', () => {
  const { problems, errors } = parseProblemFile(SAMPLE, 'sample.md');

  it('parses metadata and sections', () => {
    expect(problems).toHaveLength(1);
    const p = problems[0];
    expect(p.id).toBe('sample-one');
    expect(p.tags).toEqual(['algebra', 'counting']);
    expect(p.accept).toEqual(['5', 'five']);
    expect(p.hints).toEqual(['Subtract.', 'Subtract 1.']);
    expect(p.solution).toBe('$x = 5$.');
  });

  it('reports bad ids, difficulties and categories', () => {
    expect(errors.some((e) => e.includes('id "Bad_Id"'))).toBe(true);
    expect(errors.some((e) => e.includes('difficulty "12"'))).toBe(true);
    expect(errors.some((e) => e.includes('category "nothing"'))).toBe(true);
  });
});

describe('math rendering', () => {
  it('leaves code alone and pulls math out of text', () => {
    const { math } = extractMath('Cost \\$5, $a_1$ and `$not$` and\n\n```\n$also not$\n```\n\n$$b^2$$');
    expect(math.map((m) => [m.tex, m.display])).toEqual([
      ['a_1', false],
      ['b^2', true],
    ]);
  });

  it('keeps underscores in math away from Markdown emphasis', () => {
    const html = renderMarkdown('$a_1 + b_1$ and $c_2$');
    expect(html).not.toContain('<em>');
    expect(html).toContain('katex');
  });

  it('finds KaTeX errors and unclosed math', () => {
    expect(findRenderErrors('$\\frac{1}{$')).not.toHaveLength(0);
    expect(findRenderErrors('$x')).not.toHaveLength(0);
    expect(findRenderErrors('$x^2$ fine')).toHaveLength(0);
  });
});
