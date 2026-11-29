import { beforeEach, describe, expect, it } from 'vitest';
import {
  STORAGE_KEYS,
  buildExportPayload,
  loadAdaptiveState,
  loadCards,
  loadKnownWords,
  loadReviewStats,
  loadSettings,
  parseImportPayload,
  saveAdaptiveState,
  saveCards,
  saveKnownWords,
  saveReviewStats,
  saveSettings,
} from '../acadexStorage';
import { initAcadexCard } from '../../engine/fsrsService';

function stubStorage() {
  const m = new Map<string, string>();
  (globalThis as unknown as { localStorage: Storage }).localStorage = {
    getItem: (k: string) => (m.has(k) ? (m.get(k) as string) : null),
    setItem: (k: string, v: string) => void m.set(k, String(v)),
    removeItem: (k: string) => void m.delete(k),
    clear: () => m.clear(),
    key: () => null,
    length: 0,
  } as Storage;
  return m;
}

describe('backup round trip', () => {
  beforeEach(() => {
    stubStorage();
  });

  it('restores every persisted key (cards, words, settings, adaptive, review stats)', () => {
    const today = new Date().toISOString().slice(0, 10);
    const card = initAcadexCard({
      id: 'c1',
      targetWord: 'restore',
      sentence: 'A walk can restore focus.',
    } as never);
    saveCards([card]);
    saveKnownWords(new Set(['alpha', 'beta']));
    saveSettings({ ...loadSettings(), apiKey: 'TEST-KEY', theme: 'light', dailyGoal: 33 });
    saveAdaptiveState({ ...loadAdaptiveState(), userLevel: 7.2, xp: 123, bestCombo: 9 });
    saveReviewStats({ lastReviewDate: today, reviewedToday: 4, streakDays: 6 });

    const json = JSON.stringify(
      buildExportPayload(
        loadCards(),
        loadKnownWords(),
        loadSettings(),
        loadAdaptiveState(),
        loadReviewStats()
      )
    );
    const keysBefore = Object.values(STORAGE_KEYS).filter((k) => k !== STORAGE_KEYS.ONBOARDED);

    // Simulate a fresh install: empty storage.
    const m = stubStorage();
    expect(m.size).toBe(0);
    const parsed = parseImportPayload(json);
    saveCards(parsed.cards);
    saveKnownWords(parsed.knownWords);
    saveSettings(parsed.settings);
    if (parsed.adaptive) saveAdaptiveState(parsed.adaptive);
    if (parsed.reviewStats) saveReviewStats(parsed.reviewStats);

    expect(loadCards()).toHaveLength(1);
    expect(loadCards()[0].id).toBe('c1');
    expect(loadCards()[0].fsrs.due instanceof Date).toBe(true);
    expect([...loadKnownWords()].sort()).toEqual(['alpha', 'beta']);
    expect(loadSettings().apiKey).toBe('TEST-KEY');
    expect(loadSettings().dailyGoal).toBe(33);
    expect(loadAdaptiveState().userLevel).toBe(7.2);
    expect(loadAdaptiveState().xp).toBe(123);
    expect(loadReviewStats()).toEqual({ lastReviewDate: today, reviewedToday: 4, streakDays: 6 });
    // every key that was populated is populated again
    for (const k of keysBefore) expect(m.has(k)).toBe(true);
  });

  it('still imports an old v1 backup without review stats', () => {
    const v1 = JSON.stringify({ version: 1, exportedAt: 'x', cards: [], knownWords: ['x'], settings: {} });
    const parsed = parseImportPayload(v1);
    expect(parsed.reviewStats).toBeUndefined();
    expect(parsed.knownWords.has('x')).toBe(true);
  });
});

describe('Phase 7 storage migration', () => {
  it('backs up raw cards once, migrates, sets the schema marker, keeps FSRS, and is stable on reload', () => {
    const m = stubStorage();
    const mk = (id: string, sentence: string) => {
      const c = initAcadexCard({
        id,
        kind: 'chunk',
        sentence,
        targetChunk: 'mitigate',
        targetLemma: 'mitigate',
        l2Rephrase: 'x',
        l1Translation: 'y',
        difficultyLevel: 6,
      });
      return { ...c, fsrs: { ...c.fsrs, reps: id === 'b' ? 4 : 1 } };
    };
    saveCards([mk('a', 'We mitigate risk here.'), mk('b', 'Filters mitigate the noise.')]);
    m.delete(STORAGE_KEYS.SCHEMA);
    const raw = m.get(STORAGE_KEYS.CARDS)!;
    const first = loadCards();
    expect(first).toHaveLength(1);
    expect(first[0].fsrs.reps).toBe(4);
    expect(m.get(STORAGE_KEYS.CARDS_BACKUP)).toBe(raw);
    expect(m.get(STORAGE_KEYS.SCHEMA)).toBe('3');
    const second = loadCards();
    expect(second).toHaveLength(1);
    expect(m.get(STORAGE_KEYS.CARDS_BACKUP)).toBe(raw);
    expect(buildExportPayload(second, new Set(), loadSettings()).version).toBe(3);
  });
});
