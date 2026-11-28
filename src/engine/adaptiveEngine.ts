import nawlRaw from '../data/nawl.json';
import ngslRaw from '../data/ngsl.json';
import { SENTENCE_BANK } from '../data/sentenceBank';
import { STARTER_PACKS } from '../data/starterPacks';
import { isCardDue } from './fsrsService';
import type {
  AcademicCardContent,
  AcadexCard,
  AdaptiveState,
  CardKind,
  PlayMood,
  PlayTrack,
} from '../types';

export interface CalibrationItem {
  id: string;
  word: string;
  tierLabel: string;
  levelWeight: number;
  sample: string;
  gloss: string;
}

/**
 * 18-item staircase calibration pool spanning Level 1.5 -> 9.5 across NGSL Bands 1-3,
 * Academic Connectors, and NAWL/Advanced Academic vocabulary.
 */
export const CALIBRATION_STAIRCASE: CalibrationItem[] = [
  {
    id: 'cal-1.5',
    word: 'restore',
    tierLabel: 'NGSL Band 1 · B1',
    levelWeight: 1.5,
    sample: 'A short walk can restore your focus.',
    gloss: 'bring back to normal strength',
  },
  {
    id: 'cal-2.0',
    word: 'overlook',
    tierLabel: 'NGSL Band 2 · B1',
    levelWeight: 2.0,
    sample: 'People often overlook hidden settings.',
    gloss: 'fail to notice or miss',
  },
  {
    id: 'cal-2.5',
    word: 'offset',
    tierLabel: 'NGSL Band 2 · B1+',
    levelWeight: 2.5,
    sample: 'Busy weekends offset quiet Tuesdays.',
    gloss: 'balance out a weaker side',
  },
  {
    id: 'cal-3.0',
    word: 'curb',
    tierLabel: 'NGSL Band 3 · B1+',
    levelWeight: 3.0,
    sample: 'Timers help curb late-night scrolling.',
    gloss: 'keep under control or limit',
  },
  {
    id: 'cal-3.5',
    word: 'erode',
    tierLabel: 'NGSL Band 3 · B1+',
    levelWeight: 3.5,
    sample: 'Impulse fees slowly erode savings.',
    gloss: 'gradually wear down or shrink',
  },
  {
    id: 'cal-4.0',
    word: 'streamline',
    tierLabel: 'NGSL Band 3 · B2',
    levelWeight: 4.0,
    sample: 'Shorter menus streamline checkout.',
    gloss: 'make simpler, faster, and smoother',
  },
  {
    id: 'cal-4.5',
    word: 'distort',
    tierLabel: 'NGSL Band 3 · B2',
    levelWeight: 4.5,
    sample: 'Fatigue can distort risk judgment.',
    gloss: 'twist or warp accuracy',
  },
  {
    id: 'cal-5.0',
    word: 'consequently',
    tierLabel: 'Core Connector · B2',
    levelWeight: 5.0,
    sample: 'Density drops; consequently, drag vanishes.',
    gloss: 'as a direct logical result',
  },
  {
    id: 'cal-5.5',
    word: 'empirical',
    tierLabel: 'NAWL · B2',
    levelWeight: 5.5,
    sample: 'Surveys reveal a strong empirical link.',
    gloss: 'based on observation and measured data',
  },
  {
    id: 'cal-6.0',
    word: 'viable',
    tierLabel: 'NAWL · B2',
    levelWeight: 6.0,
    sample: 'Fermentation acts as a viable backup.',
    gloss: 'practical and able to work',
  },
  {
    id: 'cal-6.5',
    word: 'whereas',
    tierLabel: 'Academic Contrast · B2+',
    levelWeight: 6.5,
    sample: 'Fiber carries terabits, whereas copper lags.',
    gloss: 'in direct contrast to',
  },
  {
    id: 'cal-7.0',
    word: 'allocate',
    tierLabel: 'NAWL · B2+',
    levelWeight: 7.0,
    sample: 'Systems allocate memory dynamically.',
    gloss: 'distribute resources purposefully',
  },
  {
    id: 'cal-7.5',
    word: 'intrinsic',
    tierLabel: 'NAWL · B2+',
    levelWeight: 7.5,
    sample: 'Pure silicon exhibits intrinsic behavior.',
    gloss: 'belonging naturally to the thing itself',
  },
  {
    id: 'cal-8.0',
    word: 'albeit',
    tierLabel: 'Academic Concession · C1',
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

  // Walk staircase from initial base so latest answers reflect settled ability
  let level = startingMood === 'chill' ? 3.5 : 4.0;
  for (const ans of answers) {
    level = stepCalibrationLevel(level, ans.known);
  }
  return Math.round(Math.min(10, Math.max(1, level)) * 10) / 10;
}

/**
 * Dynamically adjusts userLevel (1.0..10.0) during Play:
 * - 3 correct answers in a row -> +0.3 difficulty
 * - 2 misses in a row -> -0.3 difficulty
 * Returns updated state + levelDelta if a shift occurred.
 */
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

function getAllBuiltInPool(): AcademicCardContent[] {
  const starterItems: AcademicCardContent[] = STARTER_PACKS.flatMap((pack) =>
    pack.precomputedCards.map((c) => ({
      ...c,
      difficultyLevel: c.kind === 'cloze' ? 7 : 8,
      track: c.kind === 'cloze' ? 'connectors' : 'nawl',
    }))
  );

  const seen = new Set<string>();
  const combined: AcademicCardContent[] = [];
  for (const item of [...SENTENCE_BANK, ...starterItems]) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    combined.push(item);
  }
  return combined;
}

type WordFamilyMap = Record<string, string[]>;
type NgslBands = Record<string, WordFamilyMap>;

interface DynamicLexiconItem {
  lemma: string;
  variants: string[];
  bandLabel: string;
  level: number;
  track: 'ngsl' | 'nawl';
}

let cachedLexiconPool: DynamicLexiconItem[] | null = null;

function getDynamicLexiconPool(): DynamicLexiconItem[] {
  if (cachedLexiconPool) return cachedLexiconPool;

  const list: DynamicLexiconItem[] = [];
  const ngsl = ngslRaw as NgslBands;

  for (const [bandKey, bandMap] of Object.entries(ngsl)) {
    const bandLevel = bandKey === '1000' ? 1.5 : bandKey === '2000' ? 2.5 : 3.8;
    const bandNum = bandKey === '1000' ? '1' : bandKey === '2000' ? '2' : '3';
    for (const [lemma, variants] of Object.entries(bandMap)) {
      if (lemma.length < 4) continue;
      list.push({
        lemma,
        variants,
        bandLabel: `NGSL Band ${bandNum}`,
        level: bandLevel,
        track: 'ngsl',
      });
    }
  }

  const nawl = nawlRaw as WordFamilyMap;
  for (const [lemma, variants] of Object.entries(nawl)) {
    if (lemma.length < 4) continue;
    list.push({
      lemma,
      variants,
      bandLabel: 'NAWL Academic',
      level: 6.5,
      track: 'nawl',
    });
  }

  cachedLexiconPool = list;
  return list;
}

/**
 * Generates an endless fallback card directly from the bundled NGSL (2,801 lemmas)
 * and NAWL (963 lemmas) datasets matched to userLevel, excluding knownWords & seen lemmas.
 */
export function generateInfiniteLexiconCard(params: {
  userLevel: number;
  mood: PlayMood;
  track: PlayTrack;
  knownWords: Set<string>;
  excludeLemmas: Set<string>;
  seedOffset?: number;
}): AcademicCardContent | null {
  const { userLevel, mood, track, knownWords, excludeLemmas, seedOffset = 0 } = params;
  if (mood === 'my_material' || track === 'connectors') return null;

  const pool = getDynamicLexiconPool().filter((entry) => {
    const lower = entry.lemma.toLowerCase();
    if (knownWords.has(lower) || excludeLemmas.has(lower)) return false;
    if (track === 'ngsl' && entry.track !== 'ngsl') return false;
    if (track === 'nawl' && entry.track !== 'nawl') return false;
    if (mood === 'chill' && entry.track !== 'ngsl') return false;
    return true;
  });

  if (pool.length === 0) return null;

  const targetLevel =
    mood === 'chill' ? Math.min(4.0, Math.max(1.5, userLevel * 0.7)) : Math.max(4.5, userLevel);

  pool.sort((a, b) => Math.abs(a.level - targetLevel) - Math.abs(b.level - targetLevel));
  const slice = pool.slice(0, Math.min(40, pool.length));
  const chosen = slice[seedOffset % slice.length];
  const forms = chosen.variants.slice(0, 4).join(', ');

  return {
    id: `dyn-${chosen.track}-${chosen.lemma}`,
    kind: 'chunk',
    track: chosen.track,
    difficultyLevel: chosen.level,
    sourceTag: `${chosen.bandLabel} · Live Pool`,
    sentence: `Do you recognize "${chosen.lemma}" naturally when reading ${
      chosen.track === 'nawl' ? 'academic papers' : 'everyday English'
    }?`,
    targetChunk: chosen.lemma,
    targetLemma: chosen.lemma.toLowerCase(),
    l2Rephrase: forms
      ? `Core ${chosen.bandLabel} headword. Related word-family forms: ${forms}.`
      : `Core ${chosen.bandLabel} headword in high-frequency academic/general usage.`,
    l1Translation: 'הוסף מפתח API בהגדרות לתרגום + משפט מקורי או סמן כמוכר',
  };
}

function matchesMoodAndTrack(
  item: { difficultyLevel?: number; track?: string; kind: string; isUserMaterial?: boolean },
  mood: PlayMood,
  track: PlayTrack
): boolean {
  if (mood === 'my_material') {
    if (!item.isUserMaterial) return false;
  }

  if (track !== 'mix') {
    const inferredTrack =
      item.track ?? (item.kind === 'cloze' ? 'connectors' : 'nawl');
    if (inferredTrack !== track) return false;
  }

  return true;
}

function distanceFromTargetLevel(
  item: AcademicCardContent,
  userLevel: number,
  mood: PlayMood
): number {
  const target =
    mood === 'chill'
      ? Math.min(4.5, Math.max(1.5, userLevel * 0.65))
      : Math.max(4.5, userLevel);
  const lvl = item.difficultyLevel ?? (item.kind === 'cloze' ? 6 : 6.5);
  return Math.abs(lvl - target);
}

function getInterleavePreference(kind: CardKind, lastKind: CardKind | null): number {
  if (!lastKind) return 0;
  if (kind === lastKind) return 1.5;
  // Encourage smooth 3-way rotation: chunk -> cloze -> synonym -> chunk
  if (lastKind === 'chunk' && kind === 'cloze') return -1.0;
  if (lastKind === 'cloze' && kind === 'synonym') return -1.0;
  if (lastKind === 'synonym' && kind === 'chunk') return -1.0;
  return -0.5;
}

export interface RetryQueueItem {
  card: AcademicCardContent;
  remainingGap: number;
}

/**
 * Selects the next playable card for the Endless Flow feed:
 * 1. Checks intra-session Retry queue (cards missed 3-4 turns ago).
 * 2. Prioritizes due FSRS review cards in active mood/track.
 * 3. Interleaves hand-crafted 3-mechanic cards (chunk / cloze / synonym) at userLevel.
 * 4. Falls back infinitely to bundled NGSL (2,801) & NAWL (963) datasets.
 */
export function selectNextPlayableCard(params: {
  cards: AcadexCard[];
  extraGeneratedCards?: AcademicCardContent[];
  retryQueue?: RetryQueueItem[];
  knownWords: Set<string>;
  mood: PlayMood;
  track: PlayTrack;
  userLevel: number;
  lastKind?: CardKind | null;
  recentIds?: string[];
  seedOffset?: number;
  now?: Date;
}): {
  card: AcademicCardContent | AcadexCard | null;
  isFromDeck: boolean;
  isRetry: boolean;
} {
  const {
    cards,
    extraGeneratedCards = [],
    retryQueue = [],
    knownWords,
    mood,
    track,
    userLevel,
    lastKind = null,
    recentIds = [],
    seedOffset = 0,
    now = new Date(),
  } = params;

  // 1. Intra-session Retry queue takes priority once gap reaches 0
  const dueRetry = retryQueue.find((r) => r.remainingGap <= 0);
  if (dueRetry) {
    return { card: dueRetry.card, isFromDeck: true, isRetry: true };
  }

  const recentSet = new Set(recentIds);
  const deckById = new Map(cards.map((c) => [c.id, c]));

  // 2. Due FSRS cards matching active mood & track
  const dueDeckCards = cards
    .filter((c) => isCardDue(c, now))
    .filter((c) => !recentSet.has(c.id))
    .filter((c) => {
      if (mood === 'my_material') return Boolean(c.isUserMaterial);
      if (mood === 'chill' && (c.difficultyLevel ?? 6) > 4.5 && !c.isUserMaterial) return false;
      return matchesMoodAndTrack(c, mood, track);
    })
    .sort((a, b) => {
      const aPref = getInterleavePreference(a.kind, lastKind);
      const bPref = getInterleavePreference(b.kind, lastKind);
      if (aPref !== bPref) return aPref - bPref;
      return a.fsrs.due.getTime() - b.fsrs.due.getTime();
    });

  if (dueDeckCards.length > 0) {
    return { card: dueDeckCards[0], isFromDeck: true, isRetry: false };
  }

  // In 'my_material', allow reviewing uploaded material even ahead of FSRS schedule
  if (mood === 'my_material') {
    const anyUserCards = cards
      .filter((c) => c.isUserMaterial && !recentSet.has(c.id))
      .filter((c) => matchesMoodAndTrack(c, mood, track));
    if (anyUserCards.length > 0) {
      return { card: anyUserCards[0], isFromDeck: true, isRetry: false };
    }
    return { card: null, isFromDeck: false, isRetry: false };
  }

  // 3. Unseen hand-crafted & LLM-generated sentences tuned to userLevel & 3-mechanic rotation
  const pool = [...extraGeneratedCards, ...getAllBuiltInPool()];
  const unseenCandidates = pool
    .filter((item) => !deckById.has(item.id))
    .filter((item) => !knownWords.has(item.targetLemma.toLowerCase()))
    .filter((item) => !recentSet.has(item.id))
    .filter((item) => matchesMoodAndTrack(item, mood, track))
    .filter((item) => {
      if (mood === 'chill') return (item.difficultyLevel ?? 5) <= 4.5;
      return true;
    })
    .sort((a, b) => {
      const scoreA =
        distanceFromTargetLevel(a, userLevel, mood) + getInterleavePreference(a.kind, lastKind);
      const scoreB =
        distanceFromTargetLevel(b, userLevel, mood) + getInterleavePreference(b.kind, lastKind);
      return scoreA - scoreB;
    });

  if (unseenCandidates.length > 0) {
    return { card: unseenCandidates[0], isFromDeck: false, isRetry: false };
  }

  // 4. Infinite NGSL/NAWL fallback when hand-crafted sentences are exhausted
  const excludeLemmas = new Set<string>([
    ...cards.map((c) => c.targetLemma.toLowerCase()),
    ...pool.map((c) => c.targetLemma.toLowerCase()),
  ]);
  const dynamicCard = generateInfiniteLexiconCard({
    userLevel,
    mood,
    track,
    knownWords,
    excludeLemmas,
    seedOffset,
  });
  if (dynamicCard) {
    return { card: dynamicCard, isFromDeck: false, isRetry: false };
  }

  // 5. Final fallback: recycle least-recent cards in mood/track
  const fallbackPool = pool
    .filter((item) => !knownWords.has(item.targetLemma.toLowerCase()))
    .filter((item) => matchesMoodAndTrack(item, mood, track))
    .filter((item) => (mood === 'chill' ? (item.difficultyLevel ?? 5) <= 4.5 : true))
    .filter((item) => !recentSet.has(item.id));

  if (fallbackPool.length > 0) {
    const existing = deckById.get(fallbackPool[0].id);
    return { card: existing ?? fallbackPool[0], isFromDeck: Boolean(existing), isRetry: false };
  }

  return { card: null, isFromDeck: false, isRetry: false };
}
