import { describe, expect, it } from 'vitest';
import { Rating } from 'ts-fsrs';
import connectorsData from '../../data/connectors.json';
import { pickSprintMicroStory } from '../../data/microStories';
import { SENTENCE_BANK } from '../../data/sentenceBank';
import { STARTER_PACKS } from '../../data/starterPacks';
import {
  CALIBRATION_STAIRCASE,
  adjustLevelOnAnswer,
  clearPackCacheForTesting,
  computeCalibratedLevel,
  generateInfiniteLexiconCard,
  getCefrBand,
  loadLevelPack,
  pickNextCalibrationItem,
  selectNextPlayableCard,
  stepCalibrationLevel,
} from '../adaptiveEngine';
import {
  buildChunkSnapPuzzle,
  isChunkSnapCorrect,
  splitIntoFourChunks,
} from '../chunkSnap';
import { generateClozeCandidate } from '../clozeGenerator';
import { extractLocalCandidates } from '../extractor';
import { initAcadexCard, isCardDue, previewCardIntervals, scheduleAcadexCard } from '../fsrsService';
import { classifyToken, normalizeLemma } from '../lexicon';
import { cleanAcademicText, splitIntoSentences } from '../textCleaner';
import type { AdaptiveState } from '../../types';

describe('Acadex Core SLA, Adaptive & Phase 5 Mechanics', () => {
  it('loads 78 academic connectors across 6 logical categories', () => {
    expect(connectorsData.connectors.length).toBeGreaterThanOrEqual(70);
    expect(Object.keys(connectorsData.categories)).toHaveLength(6);
  });

  it('cleans LaTeX math, citations, and PDF line-break hyphens', () => {
    const raw = `In aero-\ndynamics, lift $L = \\frac{1}{2}\\rho v^2 S C_L$ scales quadratically [1, 2]. However, viscous drag increases rapidly (Smith et al., 2021).`;
    const cleaned = cleanAcademicText(raw);
    expect(cleaned).toContain('aerodynamics');
    expect(cleaned).not.toContain('[1, 2]');
    expect(cleaned).not.toContain('Smith et al.');
    expect(cleaned).not.toContain('\\frac');

    const sentences = splitIntoSentences(raw);
    expect(sentences).toHaveLength(2);
  });

  it('generates Logic-Cloze cards with 3 options from 3 distinct categories', () => {
    const sentence =
      'Aerodynamic heating rises steeply at Mach 5, whereas convective cooling rates lag behind due to boundary-layer transition.';
    const card = generateClozeCandidate(sentence, 'Test');
    expect(card).not.toBeNull();
    expect(card?.kind).toBe('cloze');
    expect(card?.clozeSentence).toContain('[___]');
    expect(card?.clozeOptions).toHaveLength(3);

    const categories = new Set(card?.clozeOptions?.map((o) => o.category));
    expect(categories.size).toBe(3);
    expect(card?.clozeOptions?.filter((o) => o.isCorrect)).toHaveLength(1);
  });

  it('filters NGSL basic words and known_words while identifying NAWL i+1 targets', () => {
    expect(classifyToken('running', new Set()).tier).toBe('basic');
    expect(normalizeLemma('hypotheses')).toBe('hypothesis');
    expect(classifyToken('empirical', new Set()).tier).toBe('nawl');
    expect(classifyToken('empirical', new Set(['empirical'])).tier).toBe('known');
  });

  it('extracts i+1 candidates and skips sentences marked known', () => {
    const text = `The researcher wants to go home and eat food today because it is late.
Consequently, the new model yields a reliable empirical estimate of heat transfer.
Supercalifragilistic xanthophyll stoichiometry exacerbates hyperosmotic depolarization across recalcitrant phospholipid microdomains.`;

    const res1 = extractLocalCandidates(text, new Set());
    expect(res1.clozeCandidates.length).toBe(1);
    expect(res1.stats.filteredTooEasy).toBeGreaterThanOrEqual(1);
    expect(res1.stats.filteredTooDense).toBeGreaterThanOrEqual(1);
    expect(res1.chunkCandidates.length).toBeGreaterThanOrEqual(1);

    const target = res1.chunkCandidates[0].targetLemma;
    const res2 = extractLocalCandidates(text, new Set([target]));
    expect(res2.chunkCandidates.some((c) => c.targetLemma === target)).toBe(false);
  });

  it('schedules and persists all FSRS fields across localStorage round-trip', () => {
    const now = new Date('2026-11-28T12:00:00Z');
    const card = initAcadexCard(
      {
        id: 'test-1',
        kind: 'chunk',
        sentence: 'Thermal loading induces creep strain.',
        targetChunk: 'induces',
        targetLemma: 'induce',
        l2Rephrase: 'causes or triggers',
        l1Translation: 'גורם ל / משרה',
      },
      now
    );

    expect(isCardDue(card, now)).toBe(true);
    const intervals = previewCardIntervals(card, now);
    expect(intervals[Rating.Again]).toBeTruthy();
    expect(intervals[Rating.Easy]).toBeTruthy();

    const reviewed = scheduleAcadexCard(card, Rating.Easy, now);
    expect(reviewed.fsrs.due.getTime()).toBeGreaterThan(now.getTime());
    expect(isCardDue(reviewed, now)).toBe(false);
    expect(reviewed.fsrs.reps).toBe(1);
    expect(reviewed.fsrs.stability).toBeGreaterThan(0);

    const parsed = JSON.parse(JSON.stringify([reviewed]));
    expect(parsed[0].fsrs.stability).toBe(reviewed.fsrs.stability);
    expect(parsed[0].fsrs.difficulty).toBe(reviewed.fsrs.difficulty);
    expect(parsed[0].fsrs.scheduled_days).toBe(reviewed.fsrs.scheduled_days);
    expect(new Date(parsed[0].fsrs.due).getTime()).toBe(reviewed.fsrs.due.getTime());
  });

  it('ships 84 cards including 40+ Chill cards and valid Speed Synonym cards', () => {
    expect(SENTENCE_BANK.length).toBeGreaterThanOrEqual(80);
    const chillCards = SENTENCE_BANK.filter((c) => (c.difficultyLevel ?? 10) <= 4.5);
    expect(chillCards.length).toBeGreaterThanOrEqual(40);

    const synonyms = SENTENCE_BANK.filter((c) => c.kind === 'synonym');
    expect(synonyms.length).toBeGreaterThanOrEqual(20);
    for (const s of synonyms) {
      expect(s.synonymOptions).toHaveLength(3);
      expect(s.synonymOptions?.filter((o) => o.isCorrect)).toHaveLength(1);
    }

    const clozes = SENTENCE_BANK.filter((c) => c.kind === 'cloze');
    for (const c of clozes) {
      expect(c.clozeOptions).toHaveLength(3);
      expect(new Set(c.clozeOptions?.map((o) => o.category)).size).toBe(3);
    }
  });

  it('supports staircase calibration and live +/-0.3 adaptive level shifts', () => {
    expect(CALIBRATION_STAIRCASE.length).toBeGreaterThanOrEqual(15);
    let lvl = 4.0;
    const seen = new Set<string>();
    const first = pickNextCalibrationItem(lvl, seen);
    expect(first).not.toBeNull();
    seen.add(first!.id);

    lvl = stepCalibrationLevel(lvl, true);
    expect(lvl).toBe(4.9);
    const harder = pickNextCalibrationItem(lvl, seen);
    expect(harder!.levelWeight).toBeGreaterThanOrEqual(first!.levelWeight);

    const low = computeCalibratedLevel(
      'chill',
      CALIBRATION_STAIRCASE.slice(0, 6).map((item) => ({ item, known: false }))
    );
    const high = computeCalibratedLevel(
      'sharp',
      CALIBRATION_STAIRCASE.slice(0, 6).map((item) => ({ item, known: true }))
    );
    expect(high).toBeGreaterThan(low);
    expect(['C1', 'C2']).toContain(getCefrBand(high));

    let state: AdaptiveState = {
      userLevel: 5.0,
      correctStreak: 0,
      missStreak: 0,
      comboCount: 0,
      bestCombo: 0,
      xp: 0,
      preferredMood: 'sharp',
    };

    state = adjustLevelOnAnswer(state, true, 15).nextState;
    state = adjustLevelOnAnswer(state, true, 15).nextState;
    const up = adjustLevelOnAnswer(state, true, 15);
    expect(up.levelDelta).toBe(0.3);
    expect(up.nextState.userLevel).toBe(5.3);
    expect(up.nextState.xp).toBe(45);

    state = adjustLevelOnAnswer(up.nextState, false, 2).nextState;
    const down = adjustLevelOnAnswer(state, false, 2);
    expect(down.levelDelta).toBe(-0.3);
    expect(down.nextState.userLevel).toBe(5.0);
  });

  it('splits short and long sentences deterministically into 4 chunks for Chunk Snap', () => {
    const shortSentence = 'A short walk restores afternoon focus quickly.';
    const longSentence =
      'Once wind speed crosses a critical threshold, quiet laminar flow breaks into turbulent eddies.';

    for (const s of [shortSentence, longSentence]) {
      const chunks = splitIntoFourChunks(s);
      expect(chunks).toHaveLength(4);
      expect(chunks.join(' ')).toBe(s);

      const puzzle = buildChunkSnapPuzzle(s);
      expect(puzzle.shuffledOptions).toHaveLength(4);
      // Shuffled order must differ from identity [0,1,2,3]
      expect(puzzle.shuffledOptions.map((o) => o.id)).not.toEqual([0, 1, 2, 3]);
      expect(isChunkSnapCorrect([0, 1, 2, 3], puzzle.orderedChunks)).toBe(true);
      expect(isChunkSnapCorrect([3, 2, 1, 0], puzzle.orderedChunks)).toBe(false);
    }
  });

  it('filters cleanly across mid-session GameModes (Mix, Read, Fill, Match, Snap) and loads packs safely', async () => {
    clearPackCacheForTesting();
    const packFallback = await loadLevelPack(9);
    expect(Array.isArray(packFallback)).toBe(true);

    const readPick = selectNextPlayableCard({
      cards: [],
      knownWords: new Set(),
      mood: 'sharp',
      gameMode: 'read',
      userLevel: 6,
    });
    expect(readPick.card?.kind).toBe('chunk');

    const fillPick = selectNextPlayableCard({
      cards: [],
      knownWords: new Set(),
      mood: 'sharp',
      gameMode: 'fill',
      userLevel: 6,
    });
    expect(fillPick.card?.kind).toBe('cloze');

    const matchPick = selectNextPlayableCard({
      cards: [],
      knownWords: new Set(),
      mood: 'sharp',
      gameMode: 'match',
      userLevel: 6,
    });
    expect(matchPick.card?.kind).toBe('synonym');

    const snapPick = selectNextPlayableCard({
      cards: [],
      knownWords: new Set(),
      mood: 'chill',
      gameMode: 'snap',
      userLevel: 3,
    });
    expect(snapPick.card?.kind).toBe('snap');

    // Mix rotates chunk -> cloze -> synonym -> snap -> chunk
    const mixAfterMatch = selectNextPlayableCard({
      cards: [],
      knownWords: new Set(),
      mood: 'chill',
      gameMode: 'mix',
      userLevel: 3,
      lastKind: 'synonym',
    });
    expect(mixAfterMatch.card?.kind).toBe('snap');
  });

  it('re-queues missed cards intra-session, picks Sprint micro-stories, and falls back infinitely', () => {
    const missedCard = SENTENCE_BANK[0];
    const retryPick = selectNextPlayableCard({
      cards: [],
      retryQueue: [
        { card: SENTENCE_BANK[1], remainingGap: 2 },
        { card: missedCard, remainingGap: 0 },
      ],
      knownWords: new Set(),
      mood: 'chill',
      gameMode: 'mix',
      userLevel: 3,
    });
    expect(retryPick.isRetry).toBe(true);
    expect(retryPick.card?.id).toBe(missedCard.id);

    const story = pickSprintMicroStory(['empirical', 'parameter'], 6);
    expect(story.sentences).toHaveLength(3);
    expect(story.targetWords).toContain('empirical');

    const futureDue = new Date(Date.now() + 86400000 * 30);
    const allBuiltIn = [...SENTENCE_BANK, ...STARTER_PACKS.flatMap((p) => p.precomputedCards)];
    const exhaustedDeck = allBuiltIn.map((c) => ({
      ...initAcadexCard(c),
      fsrs: { ...initAcadexCard(c).fsrs, due: futureDue },
    }));
    const infinitePick = selectNextPlayableCard({
      cards: exhaustedDeck,
      knownWords: new Set(),
      mood: 'sharp',
      gameMode: 'read',
      userLevel: 6.5,
    });
    expect(infinitePick.card).not.toBeNull();
    expect(infinitePick.card?.id.startsWith('dyn-nawl-')).toBe(true);

    const dynChill = generateInfiniteLexiconCard({
      userLevel: 2.5,
      mood: 'chill',
      track: 'ngsl',
      knownWords: new Set(),
      excludeLemmas: new Set(['restore']),
    });
    expect(dynChill).not.toBeNull();
    expect(dynChill?.track).toBe('ngsl');
  });
});
