import 'katex/dist/katex.min.css';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import './styles/main.css';

import { GENERATORS } from './generators/index';
import { ProblemBank, type TypeChoice } from './lib/bank';
import { loadProblems } from './lib/content';
import { store } from './lib/store';
import type { Problem } from './lib/types';
import { Controls } from './ui/controls';
import { $ } from './ui/dom';
import { Notebook } from './ui/notebook';
import { Sheet } from './ui/sheet';
import { logoMark } from './visuals/glyphs';
import { Terrain } from './visuals/terrain';

// ---- Theme and accent -------------------------------------------------------

const root = document.documentElement;
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

function applyTheme(): void {
  const theme = store.settings.theme ?? (systemDark.matches ? 'dark' : 'light');
  root.dataset.theme = theme;
  terrain?.readColors();
}

function setAccent(type: TypeChoice): void {
  root.dataset.accent = type;
  terrain?.readColors();
}

// ---- Background ------------------------------------------------------------

let terrain: Terrain | null = null;
try {
  terrain = new Terrain($<HTMLCanvasElement>('#terrain'));
} catch {
  terrain = null; // No canvas support: the page still works, just without the map.
}
applyTheme();
setAccent(store.settings.type);
terrain?.setDifficulty(store.settings.difficulty);
terrain?.start();
systemDark.addEventListener('change', applyTheme);

$('#brand-mark').innerHTML = logoMark();

// ---- App -------------------------------------------------------------------

async function main(): Promise<void> {
  const problems = await loadProblems();
  const bank = new ProblemBank(problems, GENERATORS);
  const drawButton = $<HTMLButtonElement>('#draw-button');

  let pendingNote: { id: string; note?: string } | null = null;

  // Time on the current problem, saved to history every 15 seconds and when leaving.
  let unsaved = 0;
  let shownSeconds = 0;
  function flushTime(): void {
    const current = sheet.current;
    if (current && unsaved > 0) store.addTime(current.id, unsaved);
    unsaved = 0;
  }
  window.setInterval(() => {
    if (document.hidden || !sheet.current) return;
    unsaved++;
    shownSeconds++;
    sheet.setElapsed(shownSeconds);
    if (unsaved >= 15) flushTime();
  }, 1000);
  document.addEventListener('visibilitychange', () => document.hidden && flushTime());
  window.addEventListener('pagehide', flushTime);

  const sheet = new Sheet($('#sheet'), bank, {
    solved(problem) {
      store.setStatus(problem.id, 'solved');
    },
    revealed(problem) {
      store.setStatus(problem.id, 'revealed');
    },
    next() {
      draw();
    },
    drawFrom(type, level) {
      controls.setType(type);
      controls.setDifficulty(level);
      saveSelection();
      draw();
    },
  });

  const notebook = new Notebook($('#notebook'), {
    open(id) {
      navigate(id);
    },
    clear() {
      store.clearHistory();
      updateTicket();
      if (!sheet.current) sheet.showLanding(store.history);
    },
  });

  const controls = new Controls(bank, store.settings, {
    typeChanged(type) {
      setAccent(type);
      saveSelection();
    },
    categoryChanged() {
      saveSelection();
    },
    difficultyChanged(level) {
      terrain?.setDifficulty(level);
      saveSelection();
    },
    draw(origin) {
      draw(origin);
    },
  });

  function saveSelection(): void {
    store.updateSettings({
      type: controls.selectedType,
      difficulty: controls.difficulty,
      category: controls.selectedCategory,
    });
    setAccent(controls.selectedType);
    terrain?.setDifficulty(controls.difficulty);
  }

  function draw(origin = controls.drawOrigin()): void {
    const result = bank.draw({
      type: controls.selectedType,
      difficulty: controls.difficulty,
      category: controls.selectedCategory,
      seen: store.seenIds(),
      currentId: sheet.current?.id,
    });
    if (!result) {
      drawButton.classList.add('empty');
      window.setTimeout(() => drawButton.classList.remove('empty'), 900);
      return;
    }
    terrain?.ripple(origin.x, origin.y);
    pendingNote = { id: result.problem.id, note: result.note };
    navigate(result.problem.id);
  }

  /** The ticket shows the number the next sheet will get, and sits at a new slight angle after each draw. */
  function updateTicket(): void {
    $('#stub-number').textContent = String(store.sheetCount + 1).padStart(4, '0');
    drawButton.style.setProperty('--ticket-tilt', `${((Math.random() - 0.5) * 2.4).toFixed(2)}deg`);
  }

  function navigate(id: string): void {
    const hash = `#/p/${encodeURIComponent(id)}`;
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  function show(problem: Problem): void {
    flushTime();
    const entry = store.recordSeen(problem);
    const drawn = pendingNote?.id === problem.id;
    const note = drawn ? pendingNote?.note : undefined;
    pendingNote = null;
    // Opened from a link or the notebook: match the controls to it, so "Next problem" stays nearby.
    if (!drawn) {
      const typeDiffers = controls.selectedType !== 'random' && controls.selectedType !== problem.type;
      if (typeDiffers || controls.difficulty !== problem.difficulty) {
        if (typeDiffers) controls.setType(problem.type);
        controls.setDifficulty(problem.difficulty);
        saveSelection();
      }
    }
    shownSeconds = entry.seconds;
    sheet.showProblem(problem, entry.sheet, entry, note);
    sheet.setElapsed(shownSeconds);
    updateTicket();
    document.title = `${problem.title.replace(/\$/g, '')} · Problem Set`;
    if (window.matchMedia('(max-width: 900px)').matches) {
      $('#sheet').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function route(): void {
    const match = /^#\/p\/(.+)$/.exec(location.hash);
    const problem = match ? bank.get(decodeURIComponent(match[1])) : undefined;
    if (problem) {
      show(problem);
    } else {
      flushTime();
      sheet.showLanding(store.history);
      document.title = 'Problem Set · random math, CS and project problems';
    }
  }

  window.addEventListener('hashchange', route);
  route();
  updateTicket();
  drawButton.disabled = false;
  document.body.classList.add('ready');

  // ---- Masthead buttons ----
  $('#notebook-button').addEventListener('click', () => notebook.toggle(store.history));
  $('#theme-button').addEventListener('click', toggleTheme);

  function toggleTheme(): void {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    store.updateSettings({ theme: next });
    applyTheme();
  }

  // ---- Keyboard ----
  const TYPE_KEYS: Record<string, TypeChoice> = { m: 'math', c: 'cs', p: 'project', r: 'random' };
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const target = e.target as HTMLElement;
    if (target.closest('input, textarea, select, [contenteditable="true"]')) {
      if (e.key === 'Escape') (target as HTMLElement).blur();
      return;
    }
    if (notebook.isOpen) {
      if (e.key === 'Escape' || e.key.toLowerCase() === 'n') notebook.close();
      return;
    }
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const onControl = target.closest('button, a, [role="slider"]');

    if ((key === 'Enter' || key === ' ') && !onControl) {
      e.preventDefault();
      draw();
    } else if (key in TYPE_KEYS) {
      controls.setType(TYPE_KEYS[key]);
      saveSelection();
    } else if (/^[0-9]$/.test(key)) {
      controls.setDifficulty(key === '0' ? 10 : Number(key));
      saveSelection();
    } else if (key === 'ArrowLeft' || key === 'ArrowRight') {
      if (target.closest('[role="radiogroup"]')) return;
      controls.setDifficulty(controls.difficulty + (key === 'ArrowLeft' ? -1 : 1));
      saveSelection();
    } else if (key === 'h') {
      sheet.revealNextHint();
    } else if (key === 's') {
      sheet.toggleSolution();
    } else if (key === 'a') {
      e.preventDefault();
      sheet.focusAnswer();
    } else if (key === 'n') {
      notebook.toggle(store.history);
    } else if (key === 't') {
      toggleTheme();
    } else {
      return;
    }
  });
}

main().catch((error) => {
  console.error(error);
  $('#sheet').innerHTML = `<p class="load-error">The problem bank could not be loaded. Try reloading the page.</p>`;
});

