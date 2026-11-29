import { migrateToWordCentric } from '../engine/wordEngine';
import type { AcadexCard, AcadexSettings, AdaptiveState, ExportPayload } from '../types';

export const STORAGE_KEYS = {
  CARDS: 'acadex_cards',
  KNOWN_WORDS: 'acadex_known_words',
  SETTINGS: 'acadex_settings',
  STREAK: 'acadex_review_stats',
  ONBOARDED: 'acadex_onboarded',
  ADAPTIVE: 'acadex_adaptive_state',
  /** Phase 7: schema marker ('3' = word-centric). */
  SCHEMA: 'acadex_schema',
  /** Phase 7: untouched copy of the stored cards taken just before migration. */
  CARDS_BACKUP: 'acadex_cards_pre_phase7',
} as const;

export const WORD_SCHEMA_VERSION = '3';

export const DEFAULT_SETTINGS: AcadexSettings = {
  provider: 'gemini',
  apiKey: '',
  modelId: 'gemini-3.5-flash-lite',
  openaiBaseUrl: 'https://api.openai.com/v1',
  targetL1: 'Hebrew',
  dailyGoal: 10,
  theme: 'auto',
  soundEnabled: true,
};

export const DEFAULT_ADAPTIVE_STATE: AdaptiveState = {
  userLevel: 4.5,
  correctStreak: 0,
  missStreak: 0,
  comboCount: 0,
  bestCombo: 0,
  xp: 0,
  preferredMood: 'sharp',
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
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.SCHEMA, WORD_SCHEMA_VERSION);
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const cards = parsed.map(reviveCard);
    if (localStorage.getItem(STORAGE_KEYS.SCHEMA) === WORD_SCHEMA_VERSION) return cards;

    // One-time, non-destructive migration to the word-centric model. The raw
    // pre-migration cards are kept under CARDS_BACKUP and are never overwritten.
    const result = migrateToWordCentric(cards);
    try {
      if (localStorage.getItem(STORAGE_KEYS.CARDS_BACKUP) === null) {
        localStorage.setItem(STORAGE_KEYS.CARDS_BACKUP, raw);
      }
      localStorage.setItem(STORAGE_KEYS.CARDS, JSON.stringify(result.cards));
      localStorage.setItem(STORAGE_KEYS.SCHEMA, WORD_SCHEMA_VERSION);
    } catch {
      // Storage full or blocked: keep the in-memory migrated cards for this run.
    }
    return result.cards;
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

export function loadOnboarded(): boolean {
  return localStorage.getItem(STORAGE_KEYS.ONBOARDED) === 'true';
}

export function saveOnboarded(value: boolean): void {
  if (value) localStorage.setItem(STORAGE_KEYS.ONBOARDED, 'true');
  else localStorage.removeItem(STORAGE_KEYS.ONBOARDED);
}

export function loadAdaptiveState(): AdaptiveState {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ADAPTIVE);
    if (!raw) return { ...DEFAULT_ADAPTIVE_STATE };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_ADAPTIVE_STATE,
      ...parsed,
      userLevel: Math.min(
        10,
        Math.max(1, Number(parsed.userLevel ?? DEFAULT_ADAPTIVE_STATE.userLevel))
      ),
    };
  } catch {
    return { ...DEFAULT_ADAPTIVE_STATE };
  }
}

export function saveAdaptiveState(state: AdaptiveState): void {
  localStorage.setItem(STORAGE_KEYS.ADAPTIVE, JSON.stringify(state));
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

export function saveReviewStats(stats: ReviewStats): void {
  localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(stats));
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
  settings: AcadexSettings,
  adaptive?: AdaptiveState,
  reviewStats?: ReviewStats
): ExportPayload {
  return {
    version: 3,
    exportedAt: new Date().toISOString(),
    cards,
    knownWords: [...knownWords].sort(),
    settings,
    adaptive,
    reviewStats,
  };
}

export function parseImportPayload(jsonText: string): {
  cards: AcadexCard[];
  knownWords: Set<string>;
  settings: AcadexSettings;
  adaptive?: AdaptiveState;
  reviewStats?: ReviewStats;
} {
  const data = JSON.parse(jsonText) as Partial<ExportPayload>;
  if (!data || !Array.isArray(data.cards) || !Array.isArray(data.knownWords)) {
    throw new Error('Invalid Acadex backup file format.');
  }
  return {
    cards: migrateToWordCentric(data.cards.map(reviveCard)).cards,
    knownWords: new Set(data.knownWords.map((w) => String(w).toLowerCase())),
    settings: { ...DEFAULT_SETTINGS, ...(data.settings ?? {}) },
    adaptive: data.adaptive ? { ...DEFAULT_ADAPTIVE_STATE, ...data.adaptive } : undefined,
    reviewStats:
      data.reviewStats &&
      typeof data.reviewStats.lastReviewDate === 'string' &&
      Number.isFinite(data.reviewStats.reviewedToday) &&
      Number.isFinite(data.reviewStats.streakDays)
        ? {
            lastReviewDate: data.reviewStats.lastReviewDate,
            reviewedToday: data.reviewStats.reviewedToday,
            streakDays: data.reviewStats.streakDays,
          }
        : undefined,
  };
}

export function clearAllAcadexData(): void {
  localStorage.removeItem(STORAGE_KEYS.CARDS);
  localStorage.removeItem(STORAGE_KEYS.KNOWN_WORDS);
  localStorage.removeItem(STORAGE_KEYS.SETTINGS);
  localStorage.removeItem(STORAGE_KEYS.STREAK);
  localStorage.removeItem(STORAGE_KEYS.ONBOARDED);
  localStorage.removeItem(STORAGE_KEYS.ADAPTIVE);
  localStorage.removeItem(STORAGE_KEYS.SCHEMA);
  localStorage.removeItem(STORAGE_KEYS.CARDS_BACKUP);
}
