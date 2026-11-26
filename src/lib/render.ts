import katex from 'katex';
import { Marked, type Tokens } from 'marked';

/** Macros available in every problem. Documented in CONTENT_GUIDE.md. */
export const KATEX_MACROS: Record<string, string> = {
  '\\R': '\\mathbb{R}',
  '\\N': '\\mathbb{N}',
  '\\Z': '\\mathbb{Z}',
  '\\Q': '\\mathbb{Q}',
  '\\C': '\\mathbb{C}',
  '\\E': '\\mathbb{E}',
  '\\Var': '\\operatorname{Var}',
  '\\Cov': '\\operatorname{Cov}',
  '\\argmax': '\\operatorname*{arg\\,max}',
  '\\argmin': '\\operatorname*{arg\\,min}',
  '\\floor': '\\left\\lfloor #1 \\right\\rfloor',
  '\\ceil': '\\left\\lceil #1 \\right\\rceil',
  '\\abs': '\\left| #1 \\right|',
  '\\norm': '\\left\\| #1 \\right\\|',
};

interface MathSegment {
  tex: string;
  display: boolean;
}

// Private-use characters mark placeholders, so Markdown never touches them.
const MATH_OPEN = '';
const MATH_CLOSE = '';
const CODE_OPEN = '';
const CODE_CLOSE = '';

const FENCED_CODE = /^([ \t]*)(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1\2[ \t]*$/gm;
const INLINE_CODE = /(`+)(?!`)([\s\S]*?[^`])\1(?!`)/g;

const marked = new Marked({
  gfm: true,
  renderer: {
    link(this: { parser: { parseInline(tokens: Tokens.Generic[]): string } }, token: Tokens.Link) {
      const text = this.parser.parseInline(token.tokens);
      const title = token.title ? ` title="${escapeAttribute(token.title)}"` : '';
      return `<a href="${escapeAttribute(token.href)}"${title} target="_blank" rel="noopener noreferrer">${text}</a>`;
    },
  },
});

/**
 * Pull $...$ and $$...$$ out of the text (skipping code), replacing each with a
 * placeholder. Returns the remaining text, the math segments, and any errors.
 */
export function extractMath(source: string): { text: string; math: MathSegment[]; errors: string[] } {
  const codes: string[] = [];
  const protect = (match: string) => {
    codes.push(match);
    return `${CODE_OPEN}${codes.length - 1}${CODE_CLOSE}`;
  };
  const protectedText = source.replace(FENCED_CODE, protect).replace(INLINE_CODE, protect);

  const math: MathSegment[] = [];
  const errors: string[] = [];
  let out = '';
  let i = 0;
  const s = protectedText;
  while (i < s.length) {
    const c = s[i];
    if (c === '\\' && s[i + 1] === '$') {
      out += '\\$';
      i += 2;
      continue;
    }
    if (c !== '$') {
      out += c;
      i++;
      continue;
    }
    const display = s[i + 1] === '$';
    const delimiter = display ? 2 : 1;
    let j = i + delimiter;
    let close = -1;
    while (j < s.length) {
      if (s[j] === '\\') {
        j += 2;
        continue;
      }
      if (s[j] === '$' && (!display || s[j + 1] === '$')) {
        close = j;
        break;
      }
      j++;
    }
    if (close < 0) {
      errors.push(`unclosed ${display ? '$$' : '$'} near "${s.slice(i, i + 40).replace(/\n/g, ' ')}"`);
      out += s.slice(i);
      break;
    }
    const tex = s.slice(i + delimiter, close);
    if (tex.trim() === '') errors.push(`empty math near "${s.slice(Math.max(0, i - 20), i + 20)}"`);
    if (!display && tex.includes('\n\n')) errors.push(`inline math spans a blank line near "${tex.slice(0, 40)}"`);
    if (tex.includes(CODE_OPEN)) errors.push(`code inside math near "${tex.slice(0, 40)}"`);
    math.push({ tex, display });
    out += `${MATH_OPEN}${math.length - 1}${MATH_CLOSE}`;
    i = close + delimiter;
  }

  const restored = out.replace(new RegExp(`${CODE_OPEN}(\\d+)${CODE_CLOSE}`, 'g'), (_, n) => codes[Number(n)]);
  return { text: restored, math, errors };
}

function renderTex(segment: MathSegment, throwOnError: boolean): string {
  return katex.renderToString(segment.tex, {
    displayMode: segment.display,
    throwOnError,
    strict: false,
    macros: { ...KATEX_MACROS },
    output: 'html',
  });
}

function insertMath(html: string, math: MathSegment[]): string {
  return html.replace(new RegExp(`${MATH_OPEN}(\\d+)${MATH_CLOSE}`, 'g'), (_, n) => renderTex(math[Number(n)], false));
}

/** Render a block of Markdown with LaTeX math to HTML. */
export function renderMarkdown(source: string): string {
  const { text, math } = extractMath(source);
  return insertMath(marked.parse(text, { async: false }), math);
}

/** Render a single line of Markdown (titles, answers) to inline HTML. */
export function renderInline(source: string): string {
  const { text, math } = extractMath(source);
  return insertMath(marked.parseInline(text, { async: false }), math);
}

/** List every problem with a piece of Markdown: unclosed math, KaTeX errors, unbalanced code fences. */
export function findRenderErrors(source: string): string[] {
  const { math, errors } = extractMath(source);
  for (const segment of math) {
    try {
      renderTex(segment, true);
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      errors.push(`KaTeX error in "${segment.tex.slice(0, 60)}": ${message}`);
    }
  }
  const fenceLines = source.split('\n').filter((line) => /^\s*(`{3,}|~{3,})/.test(line));
  if (fenceLines.length % 2 !== 0) errors.push('unbalanced ``` code fences');
  return errors;
}

function escapeAttribute(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}
