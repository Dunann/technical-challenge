import type { TypeChoice } from './bank';
import type { ProblemType } from './types';

export type Status = 'seen' | 'revealed' | 'solved';

export interface HistoryEntry {
  id: string;
  title: string;
  type: ProblemType;
  difficulty: number;
  /** When the problem was first drawn (ms since epoch). */
  at: number;
  status: Status;
  /** Seconds spent with the problem on screen. */
  seconds: number;
  /** The sheet number this problem got when it was first drawn. */
  sheet: number;
}

export interface Settings {
  type: TypeChoice;
  difficulty: number;
  category: string | null;
  theme: 'light' | 'dark' | null;
}

interface Saved {
  version: 1;
  settings: Settings;
  history: HistoryEntry[];
  /** Running count of problems drawn; shown as the sheet number. */
  sheetCount: number;
}

const KEY = 'problem-set:v1';
const MAX_HISTORY = 1000;

const DEFAULTS: Saved = {
  version: 1,
  settings: { type: 'random', difficulty: 5, category: null, theme: null },
  history: [],
  sheetCount: 0,
};

function load(): Saved {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULTS);
    const parsed = JSON.parse(raw) as Partial<Saved>;
    return {
      ...structuredClone(DEFAULTS),
      ...parsed,
      settings: { ...DEFAULTS.settings, ...parsed.settings },
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return structuredClone(DEFAULTS);
  }
}

const data = load();

function save(): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Storage full or blocked: progress just isn't kept.
  }
}

const STATUS_RANK: Record<Status, number> = { seen: 0, revealed: 1, solved: 2 };

export const store = {
  get settings(): Settings {
    return data.settings;
  },

  updateSettings(changes: Partial<Settings>): void {
    Object.assign(data.settings, changes);
    save();
  },

  get history(): readonly HistoryEntry[] {
    return data.history;
  },

  entry(id: string): HistoryEntry | undefined {
    return data.history.find((e) => e.id === id);
  },

  /** Record that a problem was shown, and return its history entry. */
  recordSeen(problem: { id: string; title: string; type: ProblemType; difficulty: number }): HistoryEntry {
    const existing = data.history.findIndex((e) => e.id === problem.id);
    let entry: HistoryEntry;
    if (existing >= 0) {
      // Move it to the front so the notebook lists it as most recent.
      [entry] = data.history.splice(existing, 1);
      entry.at = Date.now();
      entry.sheet ??= data.sheetCount;
    } else {
      data.sheetCount += 1;
      entry = { ...pick(problem), at: Date.now(), status: 'seen', seconds: 0, sheet: data.sheetCount };
    }
    data.history.unshift(entry);
    if (data.history.length > MAX_HISTORY) data.history.length = MAX_HISTORY;
    save();
    return entry;
  },

  /** Raise a problem's status (never lowers it: solved stays solved). */
  setStatus(id: string, status: Status, force = false): void {
    const entry = data.history.find((e) => e.id === id);
    if (!entry) return;
    if (force || STATUS_RANK[status] > STATUS_RANK[entry.status]) entry.status = status;
    save();
  },

  addTime(id: string, seconds: number): void {
    const entry = data.history.find((e) => e.id === id);
    if (!entry || seconds <= 0) return;
    entry.seconds += Math.round(seconds);
    save();
  },

  get sheetCount(): number {
    return data.sheetCount;
  },

  seenIds(): Set<string> {
    return new Set(data.history.map((e) => e.id));
  },

  clearHistory(): void {
    data.history = [];
    data.sheetCount = 0;
    save();
  },
};

function pick(p: { id: string; title: string; type: ProblemType; difficulty: number }) {
  return { id: p.id, title: p.title, type: p.type, difficulty: p.difficulty };
}
