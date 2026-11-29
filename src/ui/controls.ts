import type { ProblemBank, TypeChoice } from '../lib/bank';
import { levelInfo, typicalTime } from '../lib/difficulty';
import { CATEGORIES, PROBLEM_TYPES, type ProblemType } from '../lib/types';
import { randomSeed } from '../lib/rng';
import { glyph } from '../visuals/glyphs';
import { loopAround, underline } from '../visuals/hand';
import { DifficultyDial } from './difficulty-dial';
import { escapeHtml, TYPE_NAMES } from './dom';

// The left-hand panel: type plates, an optional category filter, the
// difficulty dial, and the draw button.

export interface ControlEvents {
  typeChanged(type: TypeChoice): void;
  categoryChanged(category: string | null): void;
  difficultyChanged(level: number): void;
  draw(origin: { x: number; y: number }): void;
}

const TYPE_ORDER: TypeChoice[] = ['math', 'cs', 'project', 'random'];
const TYPE_KEYS: Record<TypeChoice, string> = { math: 'M', cs: 'C', project: 'P', random: 'R' };

export class Controls {
  private readonly bank: ProblemBank;
  private readonly events: ControlEvents;
  private readonly dial: DifficultyDial;
  private type: TypeChoice;
  private category: string | null;

  constructor(bank: ProblemBank, initial: { type: TypeChoice; difficulty: number; category: string | null }, events: ControlEvents) {
    this.bank = bank;
    this.events = events;
    this.type = initial.type;
    this.category = initial.category;

    const plates = document.querySelector<HTMLElement>('#type-plates')!;
    plates.innerHTML = TYPE_ORDER.map(
      (type) => `
      <button class="plate" role="radio" data-type="${type}" aria-checked="false">
        ${glyph(type)}
        <span class="plate-name">${TYPE_NAMES[type]}</span>
        <span class="plate-count"></span>
        <kbd class="plate-key">${TYPE_KEYS[type]}</kbd>
      </button>`,
    ).join('');
    plates.addEventListener('click', (e) => {
      const plate = (e.target as HTMLElement).closest<HTMLElement>('.plate');
      if (plate) this.setType(plate.dataset.type as TypeChoice, true);
    });
    plates.addEventListener('keydown', (e) => {
      const order = TYPE_ORDER;
      const index = order.indexOf(this.type);
      const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (step === 0) return;
      e.preventDefault();
      e.stopPropagation();
      const next = order[(index + step + order.length) % order.length];
      this.setType(next, true);
      plates.querySelector<HTMLElement>(`[data-type="${next}"]`)?.focus();
    });

    document.querySelector('#category-chips')!.addEventListener('click', (e) => {
      const chip = (e.target as HTMLElement).closest<HTMLButtonElement>('.chip');
      if (!chip || chip.disabled) return;
      this.category = chip.dataset.category || null;
      this.renderChips();
      this.events.categoryChanged(this.category);
    });

    this.dial = new DifficultyDial(document.querySelector('#difficulty-dial')!, initial.difficulty, (level) => {
      this.renderLevelText();
      this.renderCounts();
      this.renderChips();
      this.events.difficultyChanged(level);
    });

    const drawButton = document.querySelector<HTMLButtonElement>('#draw-button')!;
    drawButton.addEventListener('click', () => {
      const box = drawButton.getBoundingClientRect();
      this.events.draw({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
    });

    this.render();
  }

  get difficulty(): number {
    return this.dial.value;
  }

  get selectedType(): TypeChoice {
    return this.type;
  }

  get selectedCategory(): string | null {
    return this.type === 'random' ? null : this.category;
  }

  setType(type: TypeChoice, notify = false): void {
    const changed = type !== this.type;
    this.type = type;
    if (changed) this.category = null;
    this.render();
    if (notify && changed) {
      this.events.typeChanged(type);
      this.events.categoryChanged(null);
    }
  }

  setDifficulty(level: number, notify = false): void {
    this.dial.set(level, notify);
    if (!notify) {
      this.renderLevelText();
      this.renderCounts();
      this.renderChips();
    }
  }

  /** The draw button's center, for the terrain ripple. */
  drawOrigin(): { x: number; y: number } {
    const box = document.querySelector('#draw-button')!.getBoundingClientRect();
    return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
  }

  private render(): void {
    document.querySelectorAll<HTMLElement>('.plate').forEach((plate) => {
      const selected = plate.dataset.type === this.type;
      const wasSelected = plate.classList.contains('selected');
      plate.setAttribute('aria-checked', String(selected));
      plate.tabIndex = selected ? 0 : -1;
      plate.classList.toggle('selected', selected);
      if (selected && !wasSelected) penLoop(plate.querySelector<HTMLElement>('.plate-name')!);
      if (!selected) plate.querySelector('.pen')?.remove();
    });
    this.renderCounts();
    this.renderChips();
    this.renderLevelText();
  }

  private renderCounts(): void {
    const level = this.dial.value;
    document.querySelectorAll<HTMLElement>('.plate').forEach((plate) => {
      const type = plate.dataset.type as TypeChoice;
      const types = type === 'random' ? PROBLEM_TYPES : [type as ProblemType];
      const count = types.reduce((sum, t) => sum + this.bank.staticCount(t, level), 0);
      const generated = types.some((t) => this.bank.hasGenerator(t, level));
      plate.querySelector('.plate-count')!.textContent = `${count}${generated ? '+' : ''}`;
      plate.title = `${count} problems at level ${level}${generated ? ', plus generated drills' : ''}`;
    });
  }

  private renderChips(): void {
    const container = document.querySelector<HTMLElement>('#category-chips')!;
    if (this.type === 'random') {
      container.hidden = true;
      container.innerHTML = '';
      return;
    }
    const type = this.type;
    const level = this.dial.value;
    const available = this.bank.categoriesAt(type, level);
    const chips = [`<button class="chip${this.category === null ? ' selected' : ''}" data-category="">all</button>`];
    for (const [key, label] of Object.entries(CATEGORIES[type])) {
      const count = this.bank.staticCount(type, level, key);
      const generated = this.bank.hasGenerator(type, level, key);
      const disabled = !available.has(key);
      chips.push(
        `<button class="chip${this.category === key ? ' selected' : ''}" data-category="${key}"${disabled ? ' disabled' : ''}
          title="${count} at level ${level}${generated ? ', plus generated drills' : ''}">${escapeHtml(label.toLowerCase())}<sup class="chip-count">${count}${generated ? '+' : ''}</sup></button>`,
      );
    }
    container.hidden = false;
    container.innerHTML = chips.join('');
    const selected = container.querySelector<HTMLElement>('.chip.selected');
    if (selected) penUnderline(selected);
  }

  private renderLevelText(): void {
    const level = this.dial.value;
    const info = levelInfo(level);
    const box = document.querySelector<HTMLElement>('#level-text')!;
    box.innerHTML = `
      <p class="level-heading"><span class="level-number">${level}</span><span class="level-title">${info.name}</span><span class="level-time">${escapeHtml(typicalTime(level, this.type))}</span></p>
      <p class="level-summary">${escapeHtml(info.summary)}</p>`;
  }
}

/** Draw a pen loop around an element, different each time. */
function penLoop(target: HTMLElement): void {
  target.querySelector('.pen')?.remove();
  const w = target.offsetWidth;
  const h = target.offsetHeight;
  if (w === 0) return;
  target.insertAdjacentHTML(
    'beforeend',
    `<svg class="pen loop" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><path d="${loopAround(randomSeed(), w, h)}" pathLength="1" /></svg>`,
  );
}

/** Underline an element with a quick pen stroke. */
function penUnderline(target: HTMLElement): void {
  const w = target.offsetWidth;
  if (w === 0) return;
  target.insertAdjacentHTML(
    'beforeend',
    `<svg class="pen stroke" viewBox="0 0 ${w} 10" width="${w}" height="10" aria-hidden="true"><path d="${underline(randomSeed(), w)}" pathLength="1" /></svg>`,
  );
}
