import type { AcadexCard, AcadexSettings, ExportPayload } from '../types';

export const STORAGE_KEYS = {
  CARDS: 'acadex_cards',
  KNOWN_WORDS: 'acadex_known_words',
  SETTINGS: 'acadex_settings',
  STREAK: 'acadex_review_stats',
} as const;

export const DEFAULT_SETTINGS: AcadexSettings = {
  provider: 'gemini',
  apiKey: '',
  modelId: 'gemini-2.5-flash',
  openaiBaseUrl: 'https://api.openai.com/v1',
  targetL1: 'Hebrew',
  dailyGoal: 15,
};

export interface ReviewStats {
  lastReviewDate: string;
  reviewedToday: number;
  streakDays: number;
}

function reviveCard(raw: AcadexCard): AcadexCard {
  return {
    ...raw,
    fsrs: {
      ...raw.fsrs,
      due: new Date(raw.fsrs.due),
      last_review: raw.fsrs.last_review ? new Date(raw.fsrs.last_review) : undefined,
    },
  };
}

export function loadCards(): AcadexCard[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CARDS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(reviveCard);
  } catch {
    return [];
  }
}

export function saveCards(cards: AcadexCard[]): void {
  localStorage.setItem(STORAGE_KEYS.CARDS, JSON.stringify(cards));
}

export function loadKnownWords(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.KNOWN_WORDS);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.map((w) => String(w).toLowerCase()));
  } catch {
    return new Set();
  }
}

export function saveKnownWords(words: Set<string>): void {
  localStorage.setItem(STORAGE_KEYS.KNOWN_WORDS, JSON.stringify([...words].sort()));
}

export function loadSettings(): AcadexSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: AcadexSettings): void {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}

function todayKey(now = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function loadReviewStats(now = new Date()): ReviewStats {
  const today = todayKey(now);
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STREAK);
    if (!raw) return { lastReviewDate: today, reviewedToday: 0, streakDays: 0 };
    const parsed = JSON.parse(raw) as ReviewStats;
    if (parsed.lastReviewDate === today) {
      return parsed;
    }
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const wasYesterday = parsed.lastReviewDate === todayKey(yesterday);
    return {
      lastReviewDate: today,
      reviewedToday: 0,
      streakDays: wasYesterday ? parsed.streakDays : 0,
    };
  } catch {
    return { lastReviewDate: today, reviewedToday: 0, streakDays: 0 };
  }
}

export function recordReviewCompletion(now = new Date()): ReviewStats {
  const current = loadReviewStats(now);
  const next: ReviewStats = {
    lastReviewDate: todayKey(now),
    reviewedToday: current.reviewedToday + 1,
    streakDays: current.streakDays === 0 ? 1 : current.streakDays,
  };
  localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(next));
  return next;
}

export function buildExportPayload(
  cards: AcadexCard[],
  knownWords: Set<string>,
  settings: AcadexSettings
): ExportPayload {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    cards,
    knownWords: [...knownWords].sort(),
    settings,
  };
}

export function parseImportPayload(jsonText: string): {
  cards: AcadexCard[];
  knownWords: Set<string>;
  settings: AcadexSettings;
} {
  const data = JSON.parse(jsonText) as Partial<ExportPayload>;
  if (!data || !Array.isArray(data.cards) || !Array.isArray(data.knownWords)) {
    throw new Error('Invalid Acadex backup file format.');
  }
  return {
    cards: data.cards.map(reviveCard),
    knownWords: new Set(data.knownWords.map((w) => String(w).toLowerCase())),
    settings: { ...DEFAULT_SETTINGS, ...(data.settings ?? {}) },
  };
}

export function clearAllAcadexData(): void {
  localStorage.removeItem(STORAGE_KEYS.CARDS);
  localStorage.removeItem(STORAGE_KEYS.KNOWN_WORDS);
  localStorage.removeItem(STORAGE_KEYS.SETTINGS);
  localStorage.removeItem(STORAGE_KEYS.STREAK);
}
