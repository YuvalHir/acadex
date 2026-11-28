import { SENTENCE_BANK } from '../data/sentenceBank';
import { STARTER_PACKS } from '../data/starterPacks';
import { isCardDue } from './fsrsService';
import type {
  AcademicCardContent,
  AcadexCard,
  AdaptiveState,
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

export const CALIBRATION_ITEMS: CalibrationItem[] = [
  {
    id: 'cal-1',
    word: 'offset',
    tierLabel: 'NGSL Band 2',
    levelWeight: 2,
    sample: 'Morning sales offset quiet afternoons.',
    gloss: 'balance out / compensate for',
  },
  {
    id: 'cal-2',
    word: 'erode',
    tierLabel: 'NGSL Band 3',
    levelWeight: 3.5,
    sample: 'Unexpected bills quickly erode savings.',
    gloss: 'gradually wear down or shrink',
  },
  {
    id: 'cal-3',
    word: 'consequently',
    tierLabel: 'Core Connector',
    levelWeight: 5,
    sample: 'Density drops; consequently, drag vanishes.',
    gloss: 'as a logical result',
  },
  {
    id: 'cal-4',
    word: 'empirical',
    tierLabel: 'NAWL Academic',
    levelWeight: 6.5,
    sample: 'Surveys reveal a strong empirical link.',
    gloss: 'based on observation and measured data',
  },
  {
    id: 'cal-5',
    word: 'albeit',
    tierLabel: 'Academic Concession',
    levelWeight: 8,
    sample: 'It converges faster, albeit at higher memory cost.',
    gloss: 'although / even though (trade-off)',
  },
  {
    id: 'cal-6',
    word: 'attenuate',
    tierLabel: 'Advanced Academic',
    levelWeight: 9.5,
    sample: 'Moisture strongly attenuates radar signals.',
    gloss: 'weaken the strength or amplitude',
  },
];

export function computeCalibratedLevel(
  startingMood: PlayMood,
  answers: Array<{ item: CalibrationItem; known: boolean }>
): number {
  const base = startingMood === 'chill' ? 2.5 : 5.0;
  if (answers.length === 0) return base;

  const knownWeights = answers.filter((a) => a.known).map((a) => a.item.levelWeight);
  const ratio = knownWeights.length / answers.length;
  const maxKnown = knownWeights.length > 0 ? Math.max(...knownWeights) : 1.5;

  const raw = base * 0.35 + (1 + ratio * 7.5) * 0.4 + maxKnown * 0.25;
  return Math.round(Math.min(10, Math.max(1, raw)) * 2) / 2;
}

/**
 * Dynamically adjusts userLevel (1..10):
 * - 3 correct answers in a row -> +0.5 difficulty
 * - 2 misses in a row -> -0.5 difficulty
 */
export function adjustLevelOnAnswer(
  state: AdaptiveState,
  wasCorrect: boolean
): AdaptiveState {
  if (wasCorrect) {
    const nextCorrect = state.correctStreak + 1;
    const nextCombo = state.comboCount + 1;
    if (nextCorrect >= 3) {
      return {
        ...state,
        userLevel: Math.min(10, Math.round((state.userLevel + 0.5) * 2) / 2),
        correctStreak: 0,
        missStreak: 0,
        comboCount: nextCombo,
      };
    }
    return {
      ...state,
      correctStreak: nextCorrect,
      missStreak: 0,
      comboCount: nextCombo,
    };
  }

  const nextMiss = state.missStreak + 1;
  if (nextMiss >= 2) {
    return {
      ...state,
      userLevel: Math.max(1, Math.round((state.userLevel - 0.5) * 2) / 2),
      correctStreak: 0,
      missStreak: 0,
      comboCount: 0,
    };
  }

  return {
    ...state,
    correctStreak: 0,
    missStreak: nextMiss,
    comboCount: 0,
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

function matchesMoodAndTrack(
  item: { difficultyLevel?: number; track?: string; kind: string; isUserMaterial?: boolean },
  mood: PlayMood,
  track: PlayTrack
): boolean {
  if (mood === 'my_material') {
    if (!item.isUserMaterial) return false;
  }

  if (track !== 'mix') {
    const inferredTrack = item.track ?? (item.kind === 'cloze' ? 'connectors' : 'nawl');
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
      ? Math.min(4.5, Math.max(1.5, userLevel * 0.6))
      : Math.max(4.5, userLevel);
  const lvl = item.difficultyLevel ?? (item.kind === 'cloze' ? 6 : 6.5);
  return Math.abs(lvl - target);
}

/**
 * Selects the next playable card for the Play sprint feed:
 * 1. Prioritizes due FSRS cards in the active mood/track.
 * 2. Falls back seamlessly to unseen NGSL/NAWL/Connector cards matching userLevel.
 * 3. Interleaves chunk and cloze cards so the rhythm stays varied and never runs dry.
 */
export function selectNextPlayableCard(params: {
  cards: AcadexCard[];
  knownWords: Set<string>;
  mood: PlayMood;
  track: PlayTrack;
  userLevel: number;
  lastKind?: 'chunk' | 'cloze' | null;
  recentIds?: string[];
  now?: Date;
}): { card: AcademicCardContent | AcadexCard | null; isFromDeck: boolean } {
  const {
    cards,
    knownWords,
    mood,
    track,
    userLevel,
    lastKind = null,
    recentIds = [],
    now = new Date(),
  } = params;

  const recentSet = new Set(recentIds);
  const deckById = new Map(cards.map((c) => [c.id, c]));

  // 1. Due FSRS cards matching active mood & track
  const dueDeckCards = cards
    .filter((c) => isCardDue(c, now))
    .filter((c) => !recentSet.has(c.id))
    .filter((c) => {
      if (mood === 'my_material') return Boolean(c.isUserMaterial);
      if (mood === 'chill' && (c.difficultyLevel ?? 6) > 5 && !c.isUserMaterial) return false;
      return matchesMoodAndTrack(c, mood, track);
    })
    .sort((a, b) => {
      const aAlt = lastKind && a.kind !== lastKind ? -1 : 0;
      const bAlt = lastKind && b.kind !== lastKind ? -1 : 0;
      if (aAlt !== bAlt) return aAlt - bAlt;
      return a.fsrs.due.getTime() - b.fsrs.due.getTime();
    });

  if (dueDeckCards.length > 0) {
    return { card: dueDeckCards[0], isFromDeck: true };
  }

  // In 'my_material' mood, also allow reviewing user-uploaded cards even if ahead of schedule
  if (mood === 'my_material') {
    const anyUserCards = cards
      .filter((c) => c.isUserMaterial && !recentSet.has(c.id))
      .filter((c) => matchesMoodAndTrack(c, mood, track));
    if (anyUserCards.length > 0) {
      return { card: anyUserCards[0], isFromDeck: true };
    }
    return { card: null, isFromDeck: false };
  }

  // 2. Unseen built-in NGSL / NAWL / Connector cards tuned to userLevel & mood
  const pool = getAllBuiltInPool();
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
      const distA = distanceFromTargetLevel(a, userLevel, mood);
      const distB = distanceFromTargetLevel(b, userLevel, mood);
      const interleaveA = lastKind && a.kind !== lastKind ? -0.75 : 0;
      const interleaveB = lastKind && b.kind !== lastKind ? -0.75 : 0;
      return distA + interleaveA - (distB + interleaveB);
    });

  if (unseenCandidates.length > 0) {
    return { card: unseenCandidates[0], isFromDeck: false };
  }

  // 3. Endless fallback: recycle lowest-interval / least-recent cards in mood/track
  const fallbackPool = pool
    .filter((item) => !knownWords.has(item.targetLemma.toLowerCase()))
    .filter((item) => matchesMoodAndTrack(item, mood, track))
    .filter((item) => !recentSet.has(item.id));

  if (fallbackPool.length > 0) {
    const existing = deckById.get(fallbackPool[0].id);
    return { card: existing ?? fallbackPool[0], isFromDeck: Boolean(existing) };
  }

  const anyPool = pool.filter((item) => matchesMoodAndTrack(item, mood, track));
  if (anyPool.length > 0) {
    return { card: anyPool[0], isFromDeck: deckById.has(anyPool[0].id) };
  }

  return { card: null, isFromDeck: false };
}
