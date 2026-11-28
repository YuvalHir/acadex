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
  GameMode,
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

interface OfflinePackEntry {
  lemma: string;
  level: number;
  chillSentence: string;
  sharpSentence: string;
  l2Rephrase: string;
  synonymDistractors: [string, string];
  l1Hebrew: string;
}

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

function convertPackEntries(entries: OfflinePackEntry[]): AcademicCardContent[] {
  const out: AcademicCardContent[] = [];
  entries.forEach((entry, idx) => {
    const lvl = Math.min(10, Math.max(1, Number(entry.level) || 5));
    const useChill = lvl <= 4.5;
    const isSynonym = idx % 2 === 1;
    const sentence = useChill ? entry.chillSentence : entry.sharpSentence;
    const track = lvl <= 4.5 ? 'ngsl' : 'nawl';

    out.push({
      id: `pack-lvl${lvl}-${entry.lemma.toLowerCase()}`,
      kind: isSynonym ? 'synonym' : 'chunk',
      track,
      difficultyLevel: lvl,
      sourceTag: useChill ? 'Everyday' : 'Academic',
      sentence,
      targetChunk: entry.lemma,
      targetLemma: entry.lemma.toLowerCase(),
      l2Rephrase: entry.l2Rephrase,
      l1Translation: entry.l1Hebrew,
      synonymOptions: isSynonym
        ? [
            { text: entry.l2Rephrase, isCorrect: true },
            { text: entry.synonymDistractors[0], isCorrect: false },
            { text: entry.synonymDistractors[1], isCorrect: false },
          ].sort((a, b) => a.text.localeCompare(b.text))
        : undefined,
    });
  });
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
  for (const item of [...SENTENCE_BANK, ...getLoadedPackCards(), ...starterItems]) {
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
        bandLabel: `Band ${bandNum}`,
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
      bandLabel: 'Academic',
      level: 6.5,
      track: 'nawl',
    });
  }

  cachedLexiconPool = list;
  return list;
}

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
    sourceTag: chosen.bandLabel,
    sentence: `Do you recognize "${chosen.lemma}" naturally when reading ${
      chosen.track === 'nawl' ? 'technical articles' : 'everyday English'
    }?`,
    targetChunk: chosen.lemma,
    targetLemma: chosen.lemma.toLowerCase(),
    l2Rephrase: forms
      ? `Core ${chosen.bandLabel} word. Family forms: ${forms}.`
      : `Core ${chosen.bandLabel} word.`,
    l1Translation: 'הוסף מפתח API בהגדרות לתרגום + משפט מקורי או סמן כמוכר',
  };
}

function matchesMoodAndMode(
  item: { difficultyLevel?: number; track?: string; kind: string; isUserMaterial?: boolean },
  mood: PlayMood,
  gameMode: GameMode
): boolean {
  if (mood === 'my_material' && !item.isUserMaterial) return false;
  if (mood === 'chill' && (item.difficultyLevel ?? 5) > 4.5 && !item.isUserMaterial) return false;

  if (gameMode === 'read') return item.kind === 'chunk';
  if (gameMode === 'fill') return item.kind === 'cloze';
  if (gameMode === 'match') return item.kind === 'synonym';
  // 'snap' can wrap any sentence with >= 6 words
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

function getNextMixKind(lastKind: CardKind | null): CardKind {
  if (lastKind === 'chunk') return 'cloze';
  if (lastKind === 'cloze') return 'synonym';
  if (lastKind === 'synonym') return 'snap';
  return 'chunk';
}

function toSnapCard(base: AcademicCardContent): AcademicCardContent {
  return {
    ...base,
    id: base.id.startsWith('snap-') ? base.id : `snap-${base.id}`,
    kind: 'snap',
  };
}

export interface RetryQueueItem {
  card: AcademicCardContent;
  remainingGap: number;
}

/**
 * Selects the next playable card supporting Mix | Read | Fill | Match | Snap:
 * 1. Intra-session Retry queue when remainingGap <= 0.
 * 2. Due FSRS review cards matching active mood & mode.
 * 3. Unseen hand-crafted, lazy-loaded offline pack, & AI-generated sentences.
 * 4. Infinite NGSL/NAWL dataset fallback.
 */
export function selectNextPlayableCard(params: {
  cards: AcadexCard[];
  extraGeneratedCards?: AcademicCardContent[];
  retryQueue?: RetryQueueItem[];
  knownWords: Set<string>;
  mood: PlayMood;
  gameMode: GameMode;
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
    gameMode,
    userLevel,
    lastKind = null,
    recentIds = [],
    seedOffset = 0,
    now = new Date(),
  } = params;

  // 1. Intra-session Retry queue
  const dueRetry = retryQueue.find((r) => r.remainingGap <= 0);
  if (dueRetry) {
    return { card: dueRetry.card, isFromDeck: true, isRetry: true };
  }

  const recentSet = new Set(recentIds);
  const deckById = new Map(cards.map((c) => [c.id, c]));
  const desiredMixKind = gameMode === 'mix' ? getNextMixKind(lastKind) : null;

  // 2. Due FSRS cards matching mood & mode
  const dueDeckCards = cards
    .filter((c) => isCardDue(c, now))
    .filter((c) => !recentSet.has(c.id))
    .filter((c) => matchesMoodAndMode(c, mood, gameMode))
    .sort((a, b) => {
      if (desiredMixKind) {
        const aHit = a.kind === desiredMixKind ? -1 : 0;
        const bHit = b.kind === desiredMixKind ? -1 : 0;
        if (aHit !== bHit) return aHit - bHit;
      }
      return a.fsrs.due.getTime() - b.fsrs.due.getTime();
    });

  if (dueDeckCards.length > 0 && gameMode !== 'snap' && desiredMixKind !== 'snap') {
    return { card: dueDeckCards[0], isFromDeck: true, isRetry: false };
  }

  // User uploaded material mode
  if (mood === 'my_material') {
    const userCards = cards
      .filter((c) => c.isUserMaterial && !recentSet.has(c.id))
      .filter((c) => matchesMoodAndMode(c, mood, gameMode));

    if (userCards.length > 0) {
      const chosen = userCards[0];
      return {
        card: gameMode === 'snap' || desiredMixKind === 'snap' ? toSnapCard(chosen) : chosen,
        isFromDeck: true,
        isRetry: false,
      };
    }

    const anyUser = cards.filter((c) => c.isUserMaterial);
    if (anyUser.length > 0 && gameMode === 'snap') {
      return { card: toSnapCard(anyUser[seedOffset % anyUser.length]), isFromDeck: true, isRetry: false };
    }
    return { card: null, isFromDeck: false, isRetry: false };
  }

  const pool = [...extraGeneratedCards, ...getAllBuiltInPool()];

  // Handle Snap directly (or Snap turn inside Mix) by picking a clean >=6-word sentence
  if (gameMode === 'snap' || desiredMixKind === 'snap') {
    const snapPool = pool
      .filter((item) => !knownWords.has(item.targetLemma.toLowerCase()))
      .filter((item) => !recentSet.has(`snap-${item.id}`) && !recentSet.has(item.id))
      .filter((item) => (mood === 'chill' ? (item.difficultyLevel ?? 5) <= 4.5 : true))
      .filter((item) => item.sentence.trim().split(/\s+/).length >= 6)
      .sort(
        (a, b) =>
          distanceFromTargetLevel(a, userLevel, mood) -
          distanceFromTargetLevel(b, userLevel, mood)
      );

    if (snapPool.length > 0) {
      return { card: toSnapCard(snapPool[0]), isFromDeck: false, isRetry: false };
    }
  }

  // 3. Unseen hand-crafted, lazy-loaded pack, and AI sentences
  const unseenCandidates = pool
    .filter((item) => !deckById.has(item.id))
    .filter((item) => !knownWords.has(item.targetLemma.toLowerCase()))
    .filter((item) => !recentSet.has(item.id))
    .filter((item) => matchesMoodAndMode(item, mood, gameMode))
    .sort((a, b) => {
      const mixBonusA = desiredMixKind && a.kind === desiredMixKind ? -2.0 : 0;
      const mixBonusB = desiredMixKind && b.kind === desiredMixKind ? -2.0 : 0;
      const scoreA = distanceFromTargetLevel(a, userLevel, mood) + mixBonusA;
      const scoreB = distanceFromTargetLevel(b, userLevel, mood) + mixBonusB;
      return scoreA - scoreB;
    });

  if (unseenCandidates.length > 0) {
    return { card: unseenCandidates[0], isFromDeck: false, isRetry: false };
  }

  // 4. Infinite NGSL/NAWL fallback (for read/mix when bank is exhausted)
  if (gameMode === 'read' || gameMode === 'mix') {
    const excludeLemmas = new Set<string>([
      ...cards.map((c) => c.targetLemma.toLowerCase()),
      ...pool.map((c) => c.targetLemma.toLowerCase()),
    ]);
    const dynamicCard = generateInfiniteLexiconCard({
      userLevel,
      mood,
      track: 'mix',
      knownWords,
      excludeLemmas,
      seedOffset,
    });
    if (dynamicCard) {
      return { card: dynamicCard, isFromDeck: false, isRetry: false };
    }
  }

  // 5. Final fallback: recycle least-recent matching cards
  const fallbackPool = pool
    .filter((item) => !knownWords.has(item.targetLemma.toLowerCase()))
    .filter((item) => matchesMoodAndMode(item, mood, gameMode))
    .filter((item) => !recentSet.has(item.id));

  if (fallbackPool.length > 0) {
    const existing = deckById.get(fallbackPool[0].id);
    return { card: existing ?? fallbackPool[0], isFromDeck: Boolean(existing), isRetry: false };
  }

  const anyMatch = pool.filter((item) => matchesMoodAndMode(item, mood, gameMode));
  if (anyMatch.length > 0) {
    return {
      card: anyMatch[seedOffset % anyMatch.length],
      isFromDeck: false,
      isRetry: false,
    };
  }

  return { card: null, isFromDeck: false, isRetry: false };
}
