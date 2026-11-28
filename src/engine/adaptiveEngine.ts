import nawlRaw from '../data/nawl.json';
import ngslRaw from '../data/ngsl.json';
import { SENTENCE_BANK } from '../data/sentenceBank';
import { STARTER_PACKS } from '../data/starterPacks';
import { Rating, type Grade } from 'ts-fsrs';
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

const DYNAMIC_TEMPLATES: Array<(lemma: string, register: string) => string> = [
  (lemma, register) => `Do you recognize "${lemma}" naturally when reading ${register}?`,
  (lemma, register) => `How confidently can you use "${lemma}" when writing ${register}?`,
  (lemma, register) => `Does "${lemma}" come to mind quickly while you read ${register}?`,
  (lemma, register) => `When "${lemma}" appears in ${register}, do you catch its meaning right away?`,
  (lemma, register) => `Could you explain "${lemma}" to a friend after seeing it in ${register}?`,
];

export function generateInfiniteLexiconCard(params: {
  userLevel: number;
  mood: PlayMood;
  track: PlayTrack;
  knownWords: Set<string>;
  excludeLemmas: Set<string>;
  seedOffset?: number;
  /** When given, skips any candidate whose sentence was already served this session. */
  sentenceUsed?: (sentence: string) => boolean;
}): AcademicCardContent | null {
  const { userLevel, mood, track, knownWords, excludeLemmas, seedOffset = 0, sentenceUsed } = params;
  if (mood === 'my_material' || track === 'connectors') return null;

  const pool = getDynamicLexiconPool().filter((entry) => {
    const lower = entry.lemma.toLowerCase();
    if (knownWords.has(lower) || excludeLemmas.has(lower)) return false;
    if (track === 'ngsl' && entry.track !== 'ngsl') return false;
    if (track === 'nawl' && entry.track !== 'nawl') return false;
    // Strict register separation: Chill = everyday NGSL Band 2-3, Sharp = NAWL only.
    if (mood === 'chill' && (entry.track !== 'ngsl' || entry.level < 2)) return false;
    if (mood === 'sharp' && entry.track !== 'nawl') return false;
    return true;
  });

  if (pool.length === 0) return null;

  const targetLevel =
    mood === 'chill' ? Math.min(4.0, Math.max(1.5, userLevel * 0.7)) : Math.max(4.5, userLevel);

  pool.sort((a, b) => Math.abs(a.level - targetLevel) - Math.abs(b.level - targetLevel));

  // Walk the whole pool x template space from the seed position. Templates make
  // each lemma yield several distinct sentences, so Chill/Sharp cannot run dry
  // even after every lemma has been served once in a session.
  const total = pool.length * DYNAMIC_TEMPLATES.length;
  for (let step = 0; step < total; step++) {
    const pos = seedOffset + step;
    const chosen = pool[Math.floor(pos / DYNAMIC_TEMPLATES.length) % pool.length];
    const templateIndex = pos % DYNAMIC_TEMPLATES.length;
    const register = chosen.track === 'nawl' ? 'technical articles' : 'everyday English';
    const sentence = DYNAMIC_TEMPLATES[templateIndex](chosen.lemma, register);
    if (sentenceUsed && sentenceUsed(sentence)) continue;
    const forms = chosen.variants.slice(0, 4).join(', ');
    return {
      id: `dyn-${chosen.track}-${chosen.lemma}-${templateIndex}`,
      kind: 'chunk',
      track: chosen.track,
      difficultyLevel: chosen.level,
      sourceTag: chosen.bandLabel,
      sentence,
      targetChunk: chosen.lemma,
      targetLemma: chosen.lemma.toLowerCase(),
      l2Rephrase: forms
        ? `Core ${chosen.bandLabel} word. Family forms: ${forms}.`
        : `Core ${chosen.bandLabel} word.`,
      l1Translation: 'הוסף מפתח API בהגדרות לתרגום + משפט מקורי או סמן כמוכר',
    };
  }
  return null;
}

/** Normalizes a sentence for strict intra-session cross-mechanic deduplication. */
export function normalizeSentenceText(sentence: string): string {
  return sentence
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Normalized target word/lemma key used for session-wide target-word dedup. */
export function normalizeTargetWord(card: { targetLemma?: string; targetChunk?: string }): string {
  return normalizeSentenceText(card.targetLemma || card.targetChunk || '');
}

/** Session-wide tracker of every sentence and target word already served. */
export interface SeenTracker {
  seenSentences: Set<string>;
  seenTargetWords: Set<string>;
}

export function createSeenTracker(): SeenTracker {
  return { seenSentences: new Set(), seenTargetWords: new Set() };
}

export function markCardSeen(
  tracker: SeenTracker,
  card: { sentence: string; targetLemma?: string; targetChunk?: string }
): void {
  tracker.seenSentences.add(normalizeSentenceText(card.sentence));
  const word = normalizeTargetWord(card);
  if (word) tracker.seenTargetWords.add(word);
}

export function isCardSeen(
  tracker: SeenTracker,
  card: { sentence: string; targetLemma?: string; targetChunk?: string }
): boolean {
  if (tracker.seenSentences.has(normalizeSentenceText(card.sentence))) return true;
  const word = normalizeTargetWord(card);
  return word !== '' && tracker.seenTargetWords.has(word);
}

/**
 * Register of a card: Chill (everyday, NGSL Band 2-3 style) vs Sharp (academic,
 * NAWL, formal connectors, science/engineering). Discovery and user material are
 * register-neutral.
 */
export function cardRegister(item: {
  kind: string;
  sourceTag?: string;
  difficultyLevel?: number;
  isUserMaterial?: boolean;
}): 'chill' | 'sharp' | 'neutral' {
  if (item.kind === 'discovery' || item.isUserMaterial) return 'neutral';
  const tag = item.sourceTag ?? '';
  if (/^(Chill|Everyday|Band\s*\d)/i.test(tag)) return 'chill';
  if (tag) return 'sharp';
  return (item.difficultyLevel ?? 5) <= 4.5 ? 'chill' : 'sharp';
}

function matchesMoodAndMode(
  item: {
    difficultyLevel?: number;
    track?: string;
    kind: string;
    sourceTag?: string;
    isUserMaterial?: boolean;
  },
  mood: PlayMood,
  gameMode: GameMode
): boolean {
  if (mood === 'my_material' && !item.isUserMaterial) return false;
  // Strict Chill/Sharp separation: no level-window leak in either direction.
  if (mood === 'chill' && cardRegister(item) !== 'chill') return false;
  if (mood === 'sharp' && cardRegister(item) !== 'sharp') return false;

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

/**
 * Mix quiz-kind weights among non-Discovery cards (Discovery is ~13% on top, so
 * overall: Match+Read ~55%, Fill ~16.5%, Snap ~15.5%, Discovery ~13%).
 */
export const MIX_KIND_WEIGHTS: Array<{
  kind: 'chunk' | 'synonym' | 'cloze' | 'snap';
  weight: number;
}> = [
  { kind: 'chunk', weight: 0.32 },
  { kind: 'synonym', weight: 0.31 },
  { kind: 'cloze', weight: 0.19 },
  { kind: 'snap', weight: 0.18 },
];

/** Weighted-random Mix mechanic; never the same mechanic three times in a row. */
export function pickMixKind(
  rand: () => number = Math.random,
  recentKinds: CardKind[] = []
): CardKind {
  const last = recentKinds[recentKinds.length - 1];
  const prev = recentKinds[recentKinds.length - 2];
  const blocked = last && last === prev ? last : null;
  const options = MIX_KIND_WEIGHTS.filter((o) => o.kind !== blocked);
  const total = options.reduce((sum, o) => sum + o.weight, 0);
  let roll = rand() * total;
  for (const o of options) {
    roll -= o.weight;
    if (roll < 0) return o.kind;
  }
  return options[options.length - 1].kind;
}

function toSnapCard(base: AcademicCardContent): AcademicCardContent {
  return {
    ...base,
    id: base.id.startsWith('snap-') ? base.id : `snap-${base.id}`,
    kind: 'snap',
  };
}

function sentenceWordCount(sentence: string): number {
  return sentence.trim().split(/\s+/).length;
}

export interface RetryQueueItem {
  card: AcademicCardContent;
  remainingGap: number;
}

/**
 * Selects the next playable card supporting Mix | Read | Fill | Match | Snap:
 * 1. Intra-session Retry queue when remainingGap <= 0 (the only dedup exception).
 * 2. Due FSRS review cards matching mood & mode (never a sentence/word already seen).
 * 3. Unseen hand-crafted, lazy-loaded offline pack, & AI-generated sentences.
 * 4. Infinite NGSL/NAWL dataset fallback.
 *
 * EVERY non-retry candidate must pass the session-wide `seenSentences` /
 * `seenTargetWords` check, whatever source it comes from.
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
  /** Recent quiz kinds (oldest first) used by the weighted Mix chooser. */
  recentKinds?: CardKind[];
  recentIds?: string[];
  seedOffset?: number;
  /** Normalized sentences already served this session. */
  seenSentences?: Set<string>;
  /** Normalized target words already served this session. */
  seenTargetWords?: Set<string>;
  rand?: () => number;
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
    recentKinds,
    recentIds = [],
    seedOffset = 0,
    seenSentences,
    seenTargetWords,
    rand = Math.random,
    now = new Date(),
  } = params;

  // 1. Intra-session Retry queue (explicit Retry cards are exempt from dedup)
  const dueRetry = retryQueue.find((r) => r.remainingGap <= 0);
  if (dueRetry) {
    return { card: dueRetry.card, isFromDeck: true, isRetry: true };
  }

  const recentSet = new Set(recentIds);
  const deckById = new Map(cards.map((c) => [c.id, c]));
  const desiredMixKind =
    gameMode === 'mix' ? pickMixKind(rand, recentKinds ?? (lastKind ? [lastKind] : [])) : null;

  const isNewSentence = (item: { sentence: string }) =>
    !seenSentences || !seenSentences.has(normalizeSentenceText(item.sentence));
  const isNewWord = (item: { targetLemma?: string; targetChunk?: string }) => {
    if (!seenTargetWords) return true;
    const word = normalizeTargetWord(item);
    return word === '' || !seenTargetWords.has(word);
  };
  const isFresh = (item: AcademicCardContent) => isNewSentence(item) && isNewWord(item);

  // 2. Due FSRS cards matching mood & mode (still never repeating this session's sentences/words)
  const dueDeckCards = cards
    .filter((c) => isCardDue(c, now))
    .filter((c) => !recentSet.has(c.id))
    .filter((c) => matchesMoodAndMode(c, mood, gameMode))
    .filter((c) => isFresh(c))
    .filter((c) => !desiredMixKind || c.kind === desiredMixKind)
    .sort((a, b) => a.fsrs.due.getTime() - b.fsrs.due.getTime());

  if (dueDeckCards.length > 0 && gameMode !== 'snap' && desiredMixKind !== 'snap') {
    return { card: dueDeckCards[0], isFromDeck: true, isRetry: false };
  }

  // User uploaded material mode: the ONLY mode allowed to run dry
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
      return {
        card: toSnapCard(anyUser[seedOffset % anyUser.length]),
        isFromDeck: true,
        isRetry: false,
      };
    }
    return { card: null, isFromDeck: false, isRetry: false };
  }

  const pool = [...extraGeneratedCards, ...getAllBuiltInPool()];

  // Chill opens with the easiest, shortest, most conversational cards first so
  // the first cards of a session feel effortless; Sharp stays level-targeted.
  const candidateScore = (item: AcademicCardContent): number => {
    if (mood === 'chill') {
      return (item.difficultyLevel ?? 5) * 10 + sentenceWordCount(item.sentence) * 0.1;
    }
    return distanceFromTargetLevel(item, userLevel, mood);
  };

  const pickSnapCard = (): AcademicCardContent | null => {
    const snapPool = pool
      .filter((item) => !knownWords.has(item.targetLemma.toLowerCase()))
      .filter((item) => !recentSet.has(`snap-${item.id}`) && !recentSet.has(item.id))
      .filter((item) => isFresh(item))
      .filter((item) => matchesMoodAndMode(item, mood, 'snap'))
      .filter((item) => sentenceWordCount(item.sentence) >= 6)
      .sort((a, b) => candidateScore(a) - candidateScore(b));
    return snapPool.length > 0 ? toSnapCard(snapPool[0]) : null;
  };

  if (gameMode === 'snap' || desiredMixKind === 'snap') {
    const snapCard = pickSnapCard();
    if (snapCard) {
      return { card: snapCard, isFromDeck: false, isRetry: false };
    }
  }

  // 3. Unseen hand-crafted, lazy-loaded pack, and AI sentences
  const findUnseen = (kindFilter: CardKind | null): AcademicCardContent | null => {
    const unseenCandidates = pool
      .filter((item) => !deckById.has(item.id))
      .filter((item) => !knownWords.has(item.targetLemma.toLowerCase()))
      .filter((item) => !recentSet.has(item.id))
      .filter((item) => isFresh(item))
      .filter((item) => matchesMoodAndMode(item, mood, gameMode))
      .filter((item) => !kindFilter || kindFilter === 'snap' || item.kind === kindFilter)
      .sort((a, b) => candidateScore(a) - candidateScore(b));
    return unseenCandidates.length > 0 ? unseenCandidates[0] : null;
  };

  const unseen = (desiredMixKind ? findUnseen(desiredMixKind) : null) ?? findUnseen(null);
  if (unseen) {
    return { card: unseen, isFromDeck: false, isRetry: false };
  }

  // 4. Infinite NGSL/NAWL fallback (snap-wrapped when needed). Excludes every
  // deck lemma AND every target word already served this session.
  {
    const excludeLemmas = new Set<string>(cards.map((c) => c.targetLemma.toLowerCase()));
    if (seenTargetWords) for (const w of seenTargetWords) excludeLemmas.add(w);
    const dynamicCard = generateInfiniteLexiconCard({
      userLevel,
      mood,
      track: 'mix',
      knownWords,
      excludeLemmas,
      seedOffset,
      sentenceUsed: (sentence) =>
        !!seenSentences && seenSentences.has(normalizeSentenceText(sentence)),
    });
    if (dynamicCard) {
      const wrapped =
        gameMode === 'snap' || desiredMixKind === 'snap' ? toSnapCard(dynamicCard) : dynamicCard;
      return { card: wrapped, isFromDeck: false, isRetry: false };
    }
  }

  // 5. Honest end of content: never recycle a sentence or target word from this
  // session. Null makes PlayView show the graceful completion screen.
  return { card: null, isFromDeck: false, isRetry: false };
}

/** Intra-session Retry returns a missed card after this many other cards. */
export const RETRY_GAP = 3;

/**
 * Ticks the Retry queue after a card is answered (every queued card gets one
 * card closer) and queues the answered card for Retry when it was missed.
 */
export function advanceRetryQueue(
  queue: RetryQueueItem[],
  answered: AcademicCardContent,
  shouldRetry: boolean
): RetryQueueItem[] {
  const ticked = queue
    .filter((r) => r.card.id !== answered.id)
    .map((r) => ({ ...r, remainingGap: r.remainingGap - 1 }));
  return shouldRetry ? [...ticked, { card: answered, remainingGap: RETRY_GAP }] : ticked;
}

/**
 * The ONE final answer effect for a Read card (grade, success flag for
 * streak/accuracy/level, XP, retry). Know it is only committed after the 3s
 * Undo window, so an undone answer never also counts as a success.
 */
export function resolveReadAnswer(params: {
  revealStep: 0 | 1 | 2;
  gotIt?: boolean;
  undone?: boolean;
  comboCount?: number;
}): { grade: Grade; wasCorrect: boolean; retry: boolean; xpGain: number } {
  const base = gradeReadCard(params);
  const xpGain = base.retry ? 3 : params.revealStep === 0 ? 10 + ((params.comboCount ?? 0) >= 2 ? 5 : 0) : 10;
  return { ...base, xpGain };
}

/**
 * FSRS grade for a Read (Context Chunk) card by how much help was needed:
 * - no hint + Know it (not undone): Easy
 * - Hint (Plain English) + Got it: Hard
 * - Hebrew revealed: ALWAYS Again + Retry, whatever button is pressed after
 * - "Actually, I didn't" undo, or explicit Again: Again + Retry
 */
export function gradeReadCard(params: {
  revealStep: 0 | 1 | 2;
  gotIt?: boolean;
  undone?: boolean;
}): { grade: Grade; wasCorrect: boolean; retry: boolean } {
  const { revealStep, gotIt = false, undone = false } = params;
  if (undone || revealStep === 2 || (revealStep === 1 && !gotIt)) {
    return { grade: Rating.Again, wasCorrect: false, retry: true };
  }
  if (revealStep === 1) return { grade: Rating.Hard, wasCorrect: true, retry: false };
  return { grade: Rating.Easy, wasCorrect: true, retry: false };
}
