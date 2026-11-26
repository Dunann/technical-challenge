import type { HistoryEntry } from '../lib/store';
import { PROBLEM_TYPES } from '../lib/types';
import { escapeHtml, formatTotal, TYPE_NAMES, TYPE_SHORT } from './dom';

// A drawer listing every problem drawn in this browser, with simple totals.

export interface NotebookEvents {
  open(id: string): void;
  clear(): void;
}

const STATUS_LABEL = { seen: 'Seen', revealed: 'Solution viewed', solved: 'Solved' } as const;

function dayLabel(timestamp: number): string {
  const date = new Date(timestamp);
  const today = new Date();
  const yesterday = new Date(Date.now() - 86_400_000);
  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return date.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
}

export class Notebook {
  private readonly root: HTMLElement;
  private readonly events: NotebookEvents;
  private confirmTimer = 0;

  constructor(root: HTMLElement, events: NotebookEvents) {
    this.root = root;
    this.events = events;
    root.addEventListener('click', (e) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>('[data-open], [data-action]');
      if (!target) return;
      if (target.dataset.open) {
        this.events.open(target.dataset.open);
        this.close();
      } else if (target.dataset.action === 'close') {
        this.close();
      } else if (target.dataset.action === 'clear') {
        this.confirmClear(target);
      }
    });
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        this.close();
      }
    });
    document.querySelector('.scrim')?.addEventListener('click', () => this.close());
  }

  get isOpen(): boolean {
    return document.body.classList.contains('notebook-open');
  }

  toggle(history: readonly HistoryEntry[]): void {
    if (this.isOpen) this.close();
    else this.open(history);
  }

  open(history: readonly HistoryEntry[]): void {
    this.render(history);
    document.body.classList.add('notebook-open');
    this.root.setAttribute('aria-hidden', 'false');
    this.root.removeAttribute('inert');
    this.root.querySelector<HTMLElement>('[data-action="close"]')?.focus();
  }

  close(): void {
    document.body.classList.remove('notebook-open');
    this.root.setAttribute('aria-hidden', 'true');
    this.root.setAttribute('inert', '');
  }

  private confirmClear(button: HTMLElement): void {
    if (button.dataset.armed === 'true') {
      window.clearTimeout(this.confirmTimer);
      this.events.clear();
      this.render([]);
      return;
    }
    button.dataset.armed = 'true';
    button.textContent = 'Click again to clear';
    this.confirmTimer = window.setTimeout(() => {
      button.dataset.armed = 'false';
      button.textContent = 'Clear history';
    }, 3000);
  }

  private render(history: readonly HistoryEntry[]): void {
    const solved = history.filter((h) => h.status === 'solved');
    const totalSeconds = history.reduce((sum, h) => sum + h.seconds, 0);

    const grid = PROBLEM_TYPES.map((type) => {
      const cells = Array.from({ length: 10 }, (_, i) => {
        const level = i + 1;
        const n = solved.filter((h) => h.type === type && h.difficulty === level).length;
        const seen = history.some((h) => h.type === type && h.difficulty === level);
        const strength = n === 0 ? 0 : Math.min(1, 0.25 + n * 0.15);
        return `<span class="tally-cell${seen ? ' seen' : ''}" style="--strength:${strength}" title="${TYPE_NAMES[type]} · level ${level}: ${n} solved"></span>`;
      }).join('');
      return `<div class="tally-row"><span class="tally-label">${TYPE_SHORT[type]}</span>${cells}</div>`;
    }).join('');

    let lastDay = '';
    const items = history
      .map((h) => {
        const day = dayLabel(h.at);
        const heading = day !== lastDay ? `<li class="day">${escapeHtml(day)}</li>` : '';
        lastDay = day;
        const minutes = h.seconds >= 60 ? `${Math.round(h.seconds / 60)} min` : h.seconds > 0 ? '< 1 min' : '';
        return `${heading}
          <li>
            <button class="entry" data-open="${escapeHtml(h.id)}" data-type="${h.type}">
              <span class="entry-status ${h.status}" title="${STATUS_LABEL[h.status]}" aria-label="${STATUS_LABEL[h.status]}"></span>
              <span class="entry-title">${escapeHtml(h.title.replace(/\$/g, ''))}</span>
              <span class="entry-meta">${TYPE_SHORT[h.type]} · ${h.difficulty}${minutes ? ` · ${minutes}` : ''}</span>
            </button>
          </li>`;
      })
      .join('');

    this.root.innerHTML = `
      <header class="notebook-head">
        <h2>Notebook</h2>
        <button class="icon-button" data-action="close" aria-label="Close notebook">×</button>
      </header>
      <p class="notebook-totals">
        <span><strong>${history.length}</strong> drawn</span>
        <span><strong>${solved.length}</strong> solved</span>
        <span><strong>${formatTotal(totalSeconds)}</strong> spent</span>
      </p>
      <div class="tally" aria-label="Solved problems by type and level">
        <div class="tally-row tally-axis"><span class="tally-label"></span>${Array.from({ length: 10 }, (_, i) => `<span>${i + 1}</span>`).join('')}</div>
        ${grid}
      </div>
      ${history.length > 0 ? `<ol class="entries">${items}</ol>` : '<p class="notebook-empty">Problems you draw will be listed here. Everything stays in this browser.</p>'}
      ${history.length > 0 ? '<button class="text-button" data-action="clear">Clear history</button>' : ''}`;
  }
}
