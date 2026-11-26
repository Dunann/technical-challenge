import { canCheck, checkAnswer } from '../lib/answer';
import type { ProblemBank } from '../lib/bank';
import { LEVELS, levelInfo } from '../lib/difficulty';
import { highlightWithin } from '../lib/highlight';
import { renderInline, renderMarkdown } from '../lib/render';
import type { HistoryEntry } from '../lib/store';
import { categoryLabel, PROBLEM_TYPES, type Problem, type ProblemType } from '../lib/types';
import { escapeHtml, formatDuration, TYPE_NAMES } from './dom';

export interface SheetEvents {
  /** The answer was checked correct, or the user marked the problem solved. */
  solved(problem: Problem): void;
  /** The answer or the solution was revealed. */
  revealed(problem: Problem): void;
  next(): void;
  drawFrom(type: ProblemType, level: number): void;
}

/** A small bar meter: ten bars rising like the summits, the first `level` filled. */
export function levelMeter(level: number): string {
  const bars = Array.from({ length: 10 }, (_, i) => {
    const height = 3 + i * 0.95;
    return `<rect x="${i * 5}" y="${13 - height}" width="3" height="${height}" class="${i < level ? 'on' : ''}" />`;
  });
  return `<svg class="level-meter" viewBox="0 0 48 13" aria-hidden="true">${bars.join('')}</svg>`;
}

function odometer(value: number): string {
  const digits = String(value).padStart(4, '0').split('');
  return `<span class="odometer" aria-label="${value}">${digits
    .map((d) => `<span class="digit"><span class="reel" style="--d:${d}">${'0123456789'.split('').map((n) => `<span>${n}</span>`).join('')}</span></span>`)
    .join('')}</span>`;
}

function markdownCopy(problem: Problem): string {
  const lines = [`# ${problem.title}`, ''];
  const meta = [TYPE_NAMES[problem.type], categoryLabel(problem.type, problem.category), `level ${problem.difficulty}`];
  if (problem.source) meta.push(problem.source);
  lines.push(`*${meta.join(' · ')}*`, '');
  if (problem.url) lines.push(problem.url, '');
  lines.push(problem.statement, '');
  return lines.join('\n');
}

export class Sheet {
  private readonly root: HTMLElement;
  private readonly bank: ProblemBank;
  private readonly events: SheetEvents;
  private problem: Problem | null = null;
  private hintsShown = 0;
  private sheetNumber = 0;

  constructor(root: HTMLElement, bank: ProblemBank, events: SheetEvents) {
    this.root = root;
    this.bank = bank;
    this.events = events;
    root.addEventListener('click', (e) => this.handleClick(e));
  }

  get current(): Problem | null {
    return this.problem;
  }

  showLanding(history: readonly HistoryEntry[]): void {
    this.problem = null;
    this.root.dataset.type = 'random';
    const total = this.bank.problems.length;
    const levels = LEVELS.map(
      (l) => `<li><span class="level-no">${l.level}</span><span class="level-name">${l.name}</span><span class="level-text">${escapeHtml(l.summary)}</span></li>`,
    ).join('');
    this.swap(`
      <div class="sheet-ruler" aria-hidden="true"></div>
      <header class="sheet-head">
        <div class="sheet-number">Sheet ${odometer(0)}</div>
        <div class="sheet-kicker">Introduction</div>
      </header>
      <h1 class="landing-title">Choose a type and a level, <em>then draw a problem.</em></h1>
      <p class="lede">A bank of ${total} problems: competition mathematics from MATHCOUNTS to the Putnam, competitive programming,
      Project Euler–style computation, Lean proofs, reviews of university courses, and projects that range from a quick
      experiment to building a language model from scratch. Generators add endless drills at the lower levels.</p>
      <figure class="atlas-figure">
        ${this.atlas(history)}
        <figcaption><span class="fig-no">Fig. 1</span> The bank by type and level. Denser shading means more problems;
        a dot marks a level you have solved something at. Click a cell to draw from it.</figcaption>
      </figure>
      <div class="landing-columns">
        <section>
          <h2 class="section-label">The ten levels</h2>
          <ol class="level-list">${levels}</ol>
        </section>
        <section>
          <h2 class="section-label">Keys</h2>
          <dl class="keys">
            <div><dt><kbd>Enter</kbd></dt><dd>Draw a problem</dd></div>
            <div><dt><kbd>M</kbd> <kbd>C</kbd> <kbd>P</kbd> <kbd>R</kbd></dt><dd>Math, CS, projects, random</dd></div>
            <div><dt><kbd>1</kbd>–<kbd>9</kbd>, <kbd>0</kbd></dt><dd>Level 1–9, and 10</dd></div>
            <div><dt><kbd>←</kbd> <kbd>→</kbd></dt><dd>Easier, harder</dd></div>
            <div><dt><kbd>H</kbd></dt><dd>Next hint</dd></div>
            <div><dt><kbd>A</kbd></dt><dd>Answer box</dd></div>
            <div><dt><kbd>S</kbd></dt><dd>Show or hide the solution</dd></div>
            <div><dt><kbd>N</kbd></dt><dd>Notebook (history)</dd></div>
            <div><dt><kbd>T</kbd></dt><dd>Light or dark</dd></div>
          </dl>
        </section>
      </div>`);
  }

  showProblem(problem: Problem, sheetNumber: number, entry: HistoryEntry | undefined, note?: string): void {
    const previous = this.sheetNumber;
    this.problem = problem;
    this.hintsShown = 0;
    this.sheetNumber = sheetNumber;
    this.root.dataset.type = problem.type;

    const checkable = canCheck(problem);
    const meta: string[] = [];
    if (problem.source) {
      const source = escapeHtml(problem.source);
      meta.push(
        `<span class="meta-item"><span class="meta-label">Source</span>${
          problem.url ? `<a href="${escapeHtml(problem.url)}" target="_blank" rel="noopener noreferrer">${source}<span class="arrow" aria-hidden="true">↗</span></a>` : source
        }</span>`,
      );
    } else if (problem.url) {
      meta.push(`<span class="meta-item"><span class="meta-label">Link</span><a href="${escapeHtml(problem.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(new URL(problem.url).hostname)}<span class="arrow" aria-hidden="true">↗</span></a></span>`);
    }
    const time = (problem.time ?? (problem.type === 'project' ? levelInfo(problem.difficulty).time.project : levelInfo(problem.difficulty).time.short)).replace(/^[~≈]\s*/, '');
    meta.push(`<span class="meta-item"><span class="meta-label">Time</span>≈ ${escapeHtml(time)}</span>`);
    if (problem.tags.length > 0) {
      meta.push(`<span class="meta-item tags">${problem.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}</span>`);
    }

    const notesBlock = problem.notes
      ? `<section class="notes"><h2 class="section-label">${problem.type === 'project' ? 'Resources' : 'Notes'}</h2><div class="prose small">${renderMarkdown(problem.notes)}</div></section>`
      : '';
    // Project notes are resources needed up front; other notes may contain spoilers, so they sit with the solution.
    const notesUpFront = problem.type === 'project' ? notesBlock : '';
    const notesWithSolution = problem.type === 'project' ? '' : notesBlock;

    const solved = entry?.status === 'solved';
    this.swap(`
      <div class="sheet-ruler" aria-hidden="true"></div>
      <div class="stamp${solved ? ' shown' : ''}" aria-hidden="true"><span>Solved</span></div>
      <header class="sheet-head">
        <div class="sheet-number">Sheet ${odometer(previous)}</div>
        <div class="sheet-kicker">
          <span class="kicker-type">${TYPE_NAMES[problem.type]}</span>
          <span class="sep" aria-hidden="true">/</span>
          <span>${escapeHtml(categoryLabel(problem.type, problem.category))}</span>
        </div>
        <div class="sheet-level" title="Level ${problem.difficulty} of 10: ${escapeHtml(levelInfo(problem.difficulty).name)}">
          ${levelMeter(problem.difficulty)}<span>Level ${problem.difficulty}</span>
        </div>
      </header>
      <h1 class="sheet-title reveal">${renderInline(problem.title)}</h1>
      <div class="sheet-meta reveal">${meta.join('')}</div>
      ${note ? `<p class="sheet-note reveal">${escapeHtml(note)}</p>` : ''}
      <div class="prose statement reveal">${renderMarkdown(problem.statement)}</div>
      ${notesUpFront}
      <ol class="hint-list" aria-live="polite"></ol>
      ${checkable ? `
      <form class="answer-row reveal" autocomplete="off">
        <label for="answer-input" class="meta-label">Your answer</label>
        <input id="answer-input" name="answer" spellcheck="false" placeholder="e.g. 252, 3/8, or C" />
        <button type="submit" class="btn">Check</button>
        <output class="verdict" aria-live="polite"></output>
      </form>` : ''}
      ${problem.answer ? `<div class="answer-reveal" hidden><span class="meta-label">Answer</span><span class="answer-value">${renderInline(problem.answer)}</span></div>` : ''}
      <nav class="sheet-actions reveal" aria-label="Problem actions">
        ${problem.hints.length > 0 ? `<button class="action" data-action="hint">Hint <span class="count">0 / ${problem.hints.length}</span></button>` : ''}
        ${problem.answer ? `<button class="action" data-action="answer">Show answer</button>` : ''}
        ${problem.solution ? `<button class="action" data-action="solution" aria-expanded="false">Solution</button>` : ''}
        <button class="action" data-action="copy">Copy</button>
        <button class="action" data-action="solved"${solved ? ' disabled' : ''}>${solved ? 'Solved' : 'Mark solved'}</button>
      </nav>
      ${problem.solution ? `
      <section class="solution" hidden>
        <h2 class="section-label">${problem.type === 'project' ? 'Reference approach' : 'Solution'}</h2>
        <div class="prose">${renderMarkdown(problem.solution)}</div>
        <div class="qed" aria-hidden="true"></div>
        ${notesWithSolution}
      </section>` : notesWithSolution}
      <footer class="sheet-foot">
        <span class="timer" title="Time on this problem"><span class="timer-dot" aria-hidden="true"></span><span class="timer-text">00:00</span><span class="timer-of">of ≈ ${escapeHtml(time)}</span></span>
        <span class="sheet-id">${escapeHtml(problem.id)}</span>
        <button class="next" data-action="next">Next problem <span aria-hidden="true">→</span></button>
      </footer>`);

    highlightWithin(this.root);
    // Roll the sheet number on the next frame so the transition runs.
    requestAnimationFrame(() => {
      this.root.querySelectorAll<HTMLElement>('.odometer .reel').forEach((reel, i) => {
        reel.style.setProperty('--d', String(sheetNumber).padStart(4, '0')[i]);
      });
    });
  }

  setElapsed(seconds: number): void {
    const text = this.root.querySelector('.timer-text');
    if (text) text.textContent = formatDuration(seconds);
  }

  revealNextHint(): void {
    const problem = this.problem;
    if (!problem || this.hintsShown >= problem.hints.length) return;
    const list = this.root.querySelector('.hint-list')!;
    const item = document.createElement('li');
    item.className = 'hint';
    item.innerHTML = `<span class="hint-label">Hint ${this.hintsShown + 1}</span><div class="prose">${renderMarkdown(problem.hints[this.hintsShown])}</div>`;
    list.append(item);
    highlightWithin(item);
    this.hintsShown++;
    const button = this.root.querySelector<HTMLButtonElement>('[data-action="hint"]');
    if (button) {
      button.querySelector('.count')!.textContent = `${this.hintsShown} / ${problem.hints.length}`;
      if (this.hintsShown >= problem.hints.length) button.disabled = true;
    }
  }

  toggleSolution(): void {
    const section = this.root.querySelector<HTMLElement>('.solution');
    const button = this.root.querySelector<HTMLButtonElement>('[data-action="solution"]');
    if (!section || !button || !this.problem) return;
    const opening = section.hidden === true;
    section.hidden = !opening;
    button.setAttribute('aria-expanded', String(opening));
    button.classList.toggle('pressed', opening);
    if (opening) {
      section.classList.remove('opening');
      void section.offsetWidth;
      section.classList.add('opening');
      this.events.revealed(this.problem);
    }
  }

  revealAnswer(): void {
    const box = this.root.querySelector<HTMLElement>('.answer-reveal');
    if (!box || !this.problem) return;
    box.hidden = false;
    this.root.querySelector<HTMLButtonElement>('[data-action="answer"]')?.setAttribute('disabled', '');
    this.events.revealed(this.problem);
  }

  focusAnswer(): void {
    this.root.querySelector<HTMLInputElement>('#answer-input')?.focus();
  }

  markSolved(): void {
    const stamp = this.root.querySelector('.stamp');
    stamp?.classList.add('shown', 'pressing');
    const button = this.root.querySelector<HTMLButtonElement>('[data-action="solved"]');
    if (button) {
      button.disabled = true;
      button.textContent = 'Solved';
    }
  }

  private swap(html: string): void {
    this.root.classList.remove('entering');
    this.root.innerHTML = html;
    void this.root.offsetWidth;
    this.root.classList.add('entering');
    this.root.querySelector('form.answer-row')?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.check();
    });
    this.root.scrollTop = 0;
  }

  private check(): void {
    const problem = this.problem;
    const input = this.root.querySelector<HTMLInputElement>('#answer-input');
    const verdict = this.root.querySelector<HTMLOutputElement>('.verdict');
    if (!problem || !input || !verdict) return;
    if (input.value.trim() === '') return;
    const result = checkAnswer(input.value, problem);
    verdict.className = `verdict ${result}`;
    verdict.textContent = result === 'correct' ? 'Correct' : 'Not quite';
    if (result === 'correct') {
      input.readOnly = true;
      this.root.querySelector<HTMLElement>('.answer-reveal')?.removeAttribute('hidden');
      this.root.querySelector<HTMLButtonElement>('[data-action="answer"]')?.setAttribute('disabled', '');
      this.markSolved();
      this.events.solved(problem);
    } else {
      input.classList.remove('wrong');
      void input.offsetWidth;
      input.classList.add('wrong');
      input.select();
    }
  }

  private async copy(button: HTMLElement): Promise<void> {
    if (!this.problem) return;
    try {
      await navigator.clipboard.writeText(markdownCopy(this.problem));
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Copy failed';
    }
    setTimeout(() => (button.textContent = 'Copy'), 1600);
  }

  private handleClick(e: MouseEvent): void {
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-action], [data-cell]');
    if (!target) return;
    if (target.dataset.cell) {
      const [type, level] = target.dataset.cell.split(':');
      this.events.drawFrom(type as ProblemType, Number(level));
      return;
    }
    switch (target.dataset.action) {
      case 'hint':
        this.revealNextHint();
        break;
      case 'solution':
        this.toggleSolution();
        break;
      case 'answer':
        this.revealAnswer();
        break;
      case 'copy':
        void this.copy(target);
        break;
      case 'solved':
        if (this.problem) {
          this.markSolved();
          this.events.solved(this.problem);
        }
        break;
      case 'next':
        this.events.next();
        break;
    }
  }

  /** The bank as a grid: rows are types, columns are levels, shading is the number of problems. */
  private atlas(history: readonly HistoryEntry[]): string {
    const solvedAt = new Set(history.filter((h) => h.status === 'solved').map((h) => `${h.type}:${h.difficulty}`));
    const counts = PROBLEM_TYPES.map((type) => Array.from({ length: 10 }, (_, i) => this.bank.staticCount(type, i + 1)));
    const max = Math.max(1, ...counts.flat());
    const cellW = 40;
    const cellH = 34;
    const gap = 5;
    const left = 128;
    const top = 22;
    const parts: string[] = [];
    for (let level = 1; level <= 10; level++) {
      parts.push(`<text x="${left + (level - 1) * (cellW + gap) + cellW / 2}" y="12" class="atlas-col">${level}</text>`);
    }
    PROBLEM_TYPES.forEach((type, row) => {
      const y = top + row * (cellH + gap);
      parts.push(`<text x="0" y="${y + cellH / 2 + 4}" class="atlas-row">${TYPE_NAMES[type]}</text>`);
      for (let level = 1; level <= 10; level++) {
        const x = left + (level - 1) * (cellW + gap);
        const count = counts[row][level - 1];
        const generated = this.bank.hasGenerator(type, level);
        const lines = count === 0 ? 0 : Math.max(1, Math.round(9 * Math.sqrt(count / max)));
        const hatch: string[] = [];
        for (let k = 0; k < lines; k++) {
          const ly = y + cellH - 4 - k * ((cellH - 8) / 9);
          hatch.push(`<line x1="${x + 4}" y1="${ly}" x2="${x + cellW - 4}" y2="${ly}" />`);
        }
        const label = `${count}${generated ? '+' : ''}`;
        const solved = solvedAt.has(`${type}:${level}`);
        parts.push(`
          <g class="atlas-cell${count === 0 && !generated ? ' empty' : ''}" data-cell="${type}:${level}" data-type="${type}" role="button" tabindex="-1"
             aria-label="${TYPE_NAMES[type]}, level ${level}: ${count} problems${generated ? ' plus generated drills' : ''}">
            <title>${TYPE_NAMES[type]} · level ${level} · ${count} problem${count === 1 ? '' : 's'}${generated ? ' + generated drills' : ''}</title>
            <rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" class="atlas-box" />
            <g class="atlas-hatch">${hatch.join('')}</g>
            <text x="${x + cellW - 4}" y="${y + 11}" class="atlas-count">${label}</text>
            ${solved ? `<circle cx="${x + 6}" cy="${y + 7}" r="2.2" class="atlas-solved" />` : ''}
          </g>`);
      }
    });
    const width = left + 10 * (cellW + gap) - gap;
    const height = top + 3 * (cellH + gap) - gap + 2;
    return `<svg class="atlas" viewBox="0 0 ${width} ${height}" role="group" aria-label="Problems by type and level">${parts.join('')}</svg>`;
  }
}
