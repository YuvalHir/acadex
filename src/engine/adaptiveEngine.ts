import type { AcademicCardContent, AdaptiveState, PlayMood } from '../types';

export interface CalibrationItem {
  id: string;
  word: string;
  tierLabel: string;
  levelWeight: number;
  sample: string;
  gloss: string;
}

export const CALIBRATION_STAIRCASE: CalibrationItem[] = [
  {
    id: 'cal-1.5',
    word: 'restore',
    tierLabel: 'Band 1 · B1',
    levelWeight: 1.5,
    sample: 'A short walk can restore your focus.',
    gloss: 'bring back to normal strength',
  },
  {
    id: 'cal-2.0',
    word: 'overlook',
    tierLabel: 'Band 2 · B1',
    levelWeight: 2.0,
    sample: 'People often overlook hidden settings.',
    gloss: 'fail to notice or miss',
  },
  {
    id: 'cal-2.5',
    word: 'offset',
    tierLabel: 'Band 2 · B1+',
    levelWeight: 2.5,
    sample: 'Busy weekends offset quiet Tuesdays.',
    gloss: 'balance out a weaker side',
  },
  {
    id: 'cal-3.0',
    word: 'curb',
    tierLabel: 'Band 3 · B1+',
    levelWeight: 3.0,
    sample: 'Timers help curb late-night scrolling.',
    gloss: 'keep under control or limit',
  },
  {
    id: 'cal-3.5',
    word: 'erode',
    tierLabel: 'Band 3 · B1+',
    levelWeight: 3.5,
    sample: 'Impulse fees slowly erode savings.',
    gloss: 'gradually wear down or shrink',
  },
  {
    id: 'cal-4.0',
    word: 'streamline',
    tierLabel: 'Band 3 · B2',
    levelWeight: 4.0,
    sample: 'Shorter menus streamline checkout.',
    gloss: 'make simpler, faster, and smoother',
  },
  {
    id: 'cal-4.5',
    word: 'distort',
    tierLabel: 'Band 3 · B2',
    levelWeight: 4.5,
    sample: 'Fatigue can distort risk judgment.',
    gloss: 'twist or warp accuracy',
  },
  {
    id: 'cal-5.0',
    word: 'consequently',
    tierLabel: 'Connector · B2',
    levelWeight: 5.0,
    sample: 'Density drops; consequently, drag vanishes.',
    gloss: 'as a direct logical result',
  },
  {
    id: 'cal-5.5',
    word: 'empirical',
    tierLabel: 'Academic · B2',
    levelWeight: 5.5,
    sample: 'Surveys reveal a strong empirical link.',
    gloss: 'based on observation and measured data',
  },
  {
    id: 'cal-6.0',
    word: 'viable',
    tierLabel: 'Academic · B2',
    levelWeight: 6.0,
    sample: 'Fermentation acts as a viable backup.',
    gloss: 'practical and able to work',
  },
  {
    id: 'cal-6.5',
    word: 'whereas',
    tierLabel: 'Contrast · B2+',
    levelWeight: 6.5,
    sample: 'Fiber carries terabits, whereas copper lags.',
    gloss: 'in direct contrast to',
  },
  {
    id: 'cal-7.0',
    word: 'allocate',
    tierLabel: 'Academic · B2+',
    levelWeight: 7.0,
    sample: 'Systems allocate memory dynamically.',
    gloss: 'distribute resources purposefully',
  },
  {
    id: 'cal-7.5',
    word: 'intrinsic',
    tierLabel: 'Academic · B2+',
    levelWeight: 7.5,
    sample: 'Pure silicon exhibits intrinsic behavior.',
    gloss: 'belonging naturally to the thing itself',
  },
  {
    id: 'cal-8.0',
    word: 'albeit',
    tierLabel: 'Concession · C1',
    levelWeight: 8.0,
    sample: 'It converges faster, albeit at higher cost.',
    gloss: 'although / even though (trade-off)',
  },
  {
    id: 'cal-8.5',
    word: 'alleviate',
    tierLabel: 'Academic · C1',
    levelWeight: 8.5,
    sample: 'Quantization helps alleviate bottlenecks.',
    gloss: 'ease or reduce severity',
  },
  {
    id: 'cal-9.0',
    word: 'attenuate',
    tierLabel: 'Academic · C1+',
    levelWeight: 9.0,
    sample: 'Moisture attenuates radar signals.',
    gloss: 'weaken strength or amplitude',
  },
  {
    id: 'cal-9.5',
    word: 'notwithstanding',
    tierLabel: 'High Register · C2',
    levelWeight: 9.5,
    sample: 'Notwithstanding high scores, noise breaks it.',
    gloss: 'in spite of / contrasting with',
  },
];

export const CALIBRATION_STEP_COUNT = 10;

export function getCefrBand(level: number): string {
  if (level < 2.8) return 'B1';
  if (level < 4.5) return 'B1+';
  if (level < 6.2) return 'B2';
  if (level < 7.8) return 'B2+';
  if (level < 9.0) return 'C1';
  return 'C2';
}

export function stepCalibrationLevel(currentLevel: number, known: boolean): number {
  const delta = known ? 0.85 : -0.7;
  return Math.round(Math.min(10, Math.max(1, currentLevel + delta)) * 10) / 10;
}

export function pickNextCalibrationItem(
  targetLevel: number,
  seenIds: Set<string>
): CalibrationItem | null {
  const remaining = CALIBRATION_STAIRCASE.filter((item) => !seenIds.has(item.id));
  if (remaining.length === 0) return null;
  remaining.sort(
    (a, b) => Math.abs(a.levelWeight - targetLevel) - Math.abs(b.levelWeight - targetLevel)
  );
  return remaining[0];
}

export function computeCalibratedLevel(
  startingMood: PlayMood,
  answers: Array<{ item: CalibrationItem; known: boolean }>
): number {
  const base = startingMood === 'chill' ? 3.0 : 4.5;
  if (answers.length === 0) return base;

  let level = startingMood === 'chill' ? 3.5 : 4.0;
  for (const ans of answers) {
    level = stepCalibrationLevel(level, ans.known);
  }
  return Math.round(Math.min(10, Math.max(1, level)) * 10) / 10;
}

export function adjustLevelOnAnswer(
  state: AdaptiveState,
  wasCorrect: boolean,
  xpGain = 0
): { nextState: AdaptiveState; levelDelta: number } {
  const nextXp = state.xp + xpGain;

  if (wasCorrect) {
    const nextCorrect = state.correctStreak + 1;
    const nextCombo = state.comboCount + 1;
    const nextBest = Math.max(state.bestCombo, nextCombo);

    if (nextCorrect >= 3) {
      const nextLevel = Math.min(10, Math.round((state.userLevel + 0.3) * 10) / 10);
      const levelDelta = Math.round((nextLevel - state.userLevel) * 10) / 10;
      return {
        nextState: {
          ...state,
          userLevel: nextLevel,
          correctStreak: 0,
          missStreak: 0,
          comboCount: nextCombo,
          bestCombo: nextBest,
          xp: nextXp,
        },
        levelDelta,
      };
    }

    return {
      nextState: {
        ...state,
        correctStreak: nextCorrect,
        missStreak: 0,
        comboCount: nextCombo,
        bestCombo: nextBest,
        xp: nextXp,
      },
      levelDelta: 0,
    };
  }

  const nextMiss = state.missStreak + 1;
  if (nextMiss >= 2) {
    const nextLevel = Math.max(1, Math.round((state.userLevel - 0.3) * 10) / 10);
    const levelDelta = Math.round((nextLevel - state.userLevel) * 10) / 10;
    return {
      nextState: {
        ...state,
        userLevel: nextLevel,
        correctStreak: 0,
        missStreak: 0,
        comboCount: 0,
        xp: nextXp,
      },
      levelDelta,
    };
  }

  return {
    nextState: {
      ...state,
      correctStreak: 0,
      missStreak: nextMiss,
      comboCount: 0,
      xp: nextXp,
    },
    levelDelta: 0,
  };
}

// =========================================================================
// Lazy-Loaded Offline Packs (/packs/level-{N}.json)
// =========================================================================

/** Phase 7 pack entry (matches scripts/generatePacks.ts output). */
export interface WordPackEntry {
  word: string;
  difficulty: number;
  sentences: string[];
  plainMeaning: string;
  everyday?: string;
  everydays?: string[];
  trueMeaningPair?: { correct: string; flippedLogic: string };
  /** One pair per sentence, aligned by index. */
  trueMeaningPairs?: { correct: string; flippedLogic: string }[];
  /** Two same-form, wrong-meaning alternatives for Upgrade. */
  decoys?: string[];
  hebrew: string;
}

/** Pre-Phase 7 pack entry: two sentences, no True Meaning pair. */
interface LegacyPackEntry {
  lemma: string;
  level: number;
  chillSentence: string;
  sharpSentence: string;
  l2Rephrase: string;
  synonymDistractors: [string, string];
  l1Hebrew: string;
}

export type OfflinePackEntry = WordPackEntry | LegacyPackEntry;

const packCache = new Map<number, AcademicCardContent[]>();
const packPending = new Map<number, Promise<AcademicCardContent[]>>();
let availableLevelsPromise: Promise<Set<number>> | null = null;

function getAvailablePackLevels(): Promise<Set<number>> {
  if (availableLevelsPromise) return availableLevelsPromise;
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    availableLevelsPromise = Promise.resolve(new Set());
    return availableLevelsPromise;
  }

  availableLevelsPromise = fetch('/packs/index.json')
    .then(async (res) => {
      if (!res.ok) return new Set<number>();
      const data = (await res.json()) as { levels?: number[] };
      return new Set(Array.isArray(data?.levels) ? data.levels : []);
    })
    .catch(() => new Set<number>());

  return availableLevelsPromise;
}

/** Converts new- and legacy-schema pack entries into word-centric content. */
export function convertPackEntries(entries: OfflinePackEntry[]): AcademicCardContent[] {
  const out: AcademicCardContent[] = [];
  for (const entry of entries) {
    if ('word' in entry) {
      const sentences = (entry.sentences ?? []).map((s) => String(s).trim()).filter(Boolean);
      if (!entry.word || sentences.length === 0) continue;
      const lvl = Math.min(10, Math.max(1, Number(entry.difficulty) || 5));
      out.push({
        id: `pack-${entry.word.toLowerCase().replace(/\s+/g, '-')}`,
        kind: 'chunk',
        track: lvl <= 4.5 ? 'ngsl' : 'nawl',
        difficultyLevel: lvl,
        sourceTag: 'Academic',
        sentence: sentences[0],
        sentences,
        targetChunk: entry.word,
        targetLemma: entry.word.toLowerCase(),
        l2Rephrase: entry.plainMeaning,
        l1Translation: entry.hebrew,
        everyday: entry.everyday,
        everydays: entry.everydays,
        trueMeaningPair: entry.trueMeaningPairs?.[0] ?? entry.trueMeaningPair,
        trueMeaningPairs: entry.trueMeaningPairs,
        decoys: entry.decoys,
      });
      continue;
    }
    const lvl = Math.min(10, Math.max(1, Number(entry.level) || 5));
    const sentences = [entry.chillSentence, entry.sharpSentence].filter(Boolean);
    if (!entry.lemma || sentences.length === 0) continue;
    out.push({
      id: `pack-lvl${lvl}-${entry.lemma.toLowerCase()}`,
      kind: 'chunk',
      track: lvl <= 4.5 ? 'ngsl' : 'nawl',
      difficultyLevel: lvl,
      sourceTag: lvl <= 4.5 ? 'Everyday' : 'Academic',
      sentence: sentences[0],
      sentences,
      targetChunk: entry.lemma,
      targetLemma: entry.lemma.toLowerCase(),
      l2Rephrase: entry.l2Rephrase,
      l1Translation: entry.l1Hebrew,
    });
  }
  return out;
}

export async function loadLevelPack(level: number): Promise<AcademicCardContent[]> {
  const rounded = Math.min(10, Math.max(1, Math.round(level)));
  const cached = packCache.get(rounded);
  if (cached) return cached;

  const existingPromise = packPending.get(rounded);
  if (existingPromise) return existingPromise;

  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    packCache.set(rounded, []);
    return [];
  }

  const req = getAvailablePackLevels()
    .then(async (levels) => {
      if (!levels.has(rounded)) return [];
      const res = await fetch(`/packs/level-${rounded}.json`);
      if (!res.ok) return [];
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('json')) return [];
      const data = (await res.json()) as OfflinePackEntry[];
      if (!Array.isArray(data)) return [];
      return convertPackEntries(data);
    })
    .catch(() => [])
    .then((cards) => {
      packCache.set(rounded, cards);
      packPending.delete(rounded);
      return cards;
    });

  packPending.set(rounded, req);
  return req;
}

export function getLoadedPackCards(): AcademicCardContent[] {
  const all: AcademicCardContent[] = [];
  for (const cards of packCache.values()) {
    all.push(...cards);
  }
  return all;
}

export function clearPackCacheForTesting(): void {
  packCache.clear();
  packPending.clear();
  availableLevelsPromise = null;
}

/** Normalizes a sentence for strict intra-session deduplication. */
export function normalizeSentenceText(sentence: string): string {
  return sentence
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Normalized target word/lemma key: the identity of a word across sources. */
export function normalizeTargetWord(card: { targetLemma?: string; targetChunk?: string }): string {
  return normalizeSentenceText(card.targetLemma || card.targetChunk || '');
}
