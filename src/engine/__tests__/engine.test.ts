import { describe, expect, it } from 'vitest';
import { Rating } from 'ts-fsrs';
import connectorsData from '../../data/connectors.json';
import { pickSprintMicroStory } from '../../data/microStories';
import { SENTENCE_BANK } from '../../data/sentenceBank';
import { STARTER_PACKS } from '../../data/starterPacks';
import {
  CALIBRATION_STAIRCASE,
  adjustLevelOnAnswer,
  advanceRetryQueue,
  cardRegister,
  clearPackCacheForTesting,
  gradeReadCard,
  createSeenTracker,
  markCardSeen,
  pickMixKind,
  type RetryQueueItem,
  computeCalibratedLevel,
  generateInfiniteLexiconCard,
  getCefrBand,
  loadLevelPack,
  normalizeSentenceText,
  pickNextCalibrationItem,
  selectNextPlayableCard,
  stepCalibrationLevel,
} from '../adaptiveEngine';
import {
  advanceDiscoveryFlow,
  DISCOVERY_MAX_PER_WINDOW,
  INITIAL_DISCOVERY_FLOW,
  pickDiscoveryCard,
  shouldServeDiscovery,
  type DiscoveryFlowState,
} from '../discovery';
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

    // Mix picks a weighted-random mechanic (deterministic with an injected RNG)
    const mixSnap = selectNextPlayableCard({
      cards: [],
      knownWords: new Set(),
      mood: 'chill',
      gameMode: 'mix',
      userLevel: 3,
      rand: () => 0.99,
    });
    expect(mixSnap.card?.kind).toBe('snap');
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

describe('Phase 6.5: bulletproof dedup, mood separation, Read grading, Mix weights', () => {
  type PickResult = ReturnType<typeof selectNextPlayableCard>;

  /**
   * Mirrors PlayView: session-wide seen tracker, weighted Discovery flow, Mix
   * recentKinds, and the Retry queue (misses return 3 cards later).
   */
  const simulate = (opts: {
    mood: 'chill' | 'sharp';
    mode?: 'mix' | 'read' | 'fill' | 'match' | 'snap';
    cards: number;
    missRate?: number;
    deck?: import('../../types').AcadexCard[];
    userLevel?: number;
  }) => {
    const { mood, mode = 'mix', cards, missRate = 0, deck = [], userLevel = mood === 'chill' ? 3 : 6 } = opts;
    const seen = createSeenTracker();
    const recentKinds: import('../../types').CardKind[] = [];
    let recentIds: string[] = [];
    let retryQueue: RetryQueueItem[] = [];
    let flow: DiscoveryFlowState = INITIAL_DISCOVERY_FLOW;
    const usedDiscovery = new Set<string>();
    const served: Array<{
      idx: number;
      id: string;
      kind: string;
      sentence: string;
      word: string;
      isRetry: boolean;
      tag?: string;
    }> = [];
    const missedAt = new Map<string, number>();
    let seed = 0;

    for (let i = 0; i < cards; i++) {
      let pick: PickResult;
      const wantDiscovery =
        !retryQueue.some((r) => r.remainingGap <= 0) &&
        shouldServeDiscovery({ mood, gameMode: mode, flow, rand: Math.random });
      const disc = wantDiscovery
        ? pickDiscoveryCard(usedDiscovery, Math.random, (c) => {
            const t = createSeenTracker();
            t.seenSentences = seen.seenSentences;
            t.seenTargetWords = seen.seenTargetWords;
            return (
              seen.seenSentences.has(normalizeSentenceText(c.sentence)) ||
              seen.seenTargetWords.has(normalizeSentenceText(c.targetLemma))
            );
          })
        : null;
      if (disc) {
        usedDiscovery.add(disc.id);
        flow = advanceDiscoveryFlow(flow, 'discovery');
        pick = { card: disc, isFromDeck: false, isRetry: false };
      } else {
        pick = selectNextPlayableCard({
          cards: deck,
          retryQueue,
          knownWords: new Set(),
          mood,
          gameMode: mode,
          userLevel,
          recentKinds,
          recentIds,
          seedOffset: seed,
          seenSentences: seen.seenSentences,
          seenTargetWords: seen.seenTargetWords,
        });
        if (!pick.card) return { served, emptyAt: i, missedAt };
        flow = advanceDiscoveryFlow(flow, 'quiz');
        recentKinds.push(pick.card.kind);
      }
      const card = pick.card!;
      markCardSeen(seen, card);
      served.push({
        idx: i,
        id: card.id,
        kind: card.kind,
        sentence: card.sentence,
        word: normalizeSentenceText(card.targetLemma),
        isRetry: pick.isRetry,
        tag: card.sourceTag,
      });
      recentIds = [...recentIds.slice(-14), card.id];
      seed += 1;
      if (card.kind === 'discovery') {
        retryQueue = advanceRetryQueue(retryQueue, card, false);
        continue;
      }
      const missed = !pick.isRetry && Math.random() < missRate;
      if (missed) missedAt.set(card.id, i);
      retryQueue = advanceRetryQueue(retryQueue, card as import('../../types').AcademicCardContent, missed);
    }
    return { served, emptyAt: -1, missedAt };
  };

  const assertNoDuplicates = (served: ReturnType<typeof simulate>['served']) => {
    const fresh = served.filter((c) => !c.isRetry);
    const sentences = fresh.map((c) => normalizeSentenceText(c.sentence));
    expect(new Set(sentences).size).toBe(sentences.length);
    const words = fresh.map((c) => c.word).filter(Boolean);
    expect(new Set(words).size).toBe(words.length);
    // Back-to-back: never the same normalized sentence twice in a row
    for (let i = 1; i < served.length; i++) {
      expect(normalizeSentenceText(served[i].sentence)).not.toBe(
        normalizeSentenceText(served[i - 1].sentence)
      );
    }
  };

  it('30+ consecutive Mix cards in Chill and Sharp: 0 duplicate sentences or target words (retries excepted, spaced >= 3 apart)', () => {
    for (const mood of ['chill', 'sharp'] as const) {
      for (let run = 0; run < 25; run++) {
        const { served, emptyAt, missedAt } = simulate({ mood, cards: 40, missRate: 0.25 });
        expect(emptyAt, `${mood} ran dry`).toBe(-1);
        assertNoDuplicates(served);
        // Every Retry is spaced at least 3 cards after the miss
        for (const r of served.filter((c) => c.isRetry)) {
          const missIdx = missedAt.get(r.id);
          expect(missIdx).toBeDefined();
          expect(r.idx - missIdx!).toBeGreaterThanOrEqual(4);
        }
      }
    }
  });

  it('survives 300-card Mix and 120-card single-mechanic sessions with zero repeats', () => {
    for (const mood of ['chill', 'sharp'] as const) {
      const { served, emptyAt } = simulate({ mood, cards: 300, missRate: 0.1, userLevel: 4 });
      expect(emptyAt).toBe(-1);
      assertNoDuplicates(served);
    }
    for (const mode of ['read', 'fill', 'match', 'snap'] as const) {
      const { served, emptyAt } = simulate({ mood: 'chill', mode, cards: 120, userLevel: 4 });
      expect(emptyAt, `${mode} ran dry`).toBe(-1);
      assertNoDuplicates(served);
    }
  });

  it('never replays a due FSRS deck card (Fill saved earlier) as Snap/Read with the same sentence', () => {
    // Simulates the real-device bug: a just-answered Fill card is saved to the
    // deck and instantly due; the next Snap/Read must not reuse its sentence.
    const fillCard = SENTENCE_BANK.find((c) => c.kind === 'cloze' && cardRegister(c) === 'sharp')!;
    const deckCard = { ...initAcadexCard(fillCard) };
    const seen = createSeenTracker();
    markCardSeen(seen, fillCard);
    for (const mode of ['mix', 'snap', 'read', 'fill'] as const) {
      for (let i = 0; i < 20; i++) {
        const pick = selectNextPlayableCard({
          cards: [deckCard],
          knownWords: new Set(),
          mood: 'sharp',
          gameMode: mode,
          userLevel: 7,
          seenSentences: seen.seenSentences,
          seenTargetWords: seen.seenTargetWords,
          now: new Date(Date.now() + 86400000),
        });
        if (pick.card) {
          expect(normalizeSentenceText(pick.card.sentence)).not.toBe(
            normalizeSentenceText(fillCard.sentence)
          );
          expect(normalizeSentenceText(pick.card.targetLemma)).not.toBe(
            normalizeSentenceText(fillCard.targetLemma)
          );
        }
      }
    }
  });

  it('keeps Chill and Sharp strictly separated (no Sharp-tagged content in Chill and vice versa)', () => {
    for (const run of [0, 1, 2, 3, 4]) {
      void run;
      const chill = simulate({ mood: 'chill', cards: 120, userLevel: 4.5 + run });
      const sharp = simulate({ mood: 'sharp', cards: 120, userLevel: 3 + run });
      for (const c of chill.served.filter((x) => x.kind !== 'discovery')) {
        expect(cardRegister({ kind: c.kind, sourceTag: c.tag }), `${c.id} ${c.tag} leaked into Chill`).toBe('chill');
      }
      for (const c of sharp.served.filter((x) => x.kind !== 'discovery')) {
        expect(cardRegister({ kind: c.kind, sourceTag: c.tag }), `${c.id} ${c.tag} leaked into Sharp`).toBe('sharp');
      }
    }
    // Registers of the hand-crafted bank are consistent with their tags
    for (const c of SENTENCE_BANK) {
      expect(cardRegister(c) === 'chill').toBe(/^Chill/.test(c.sourceTag ?? ''));
    }
    // Dynamic fallback: Chill = NGSL only, Sharp = NAWL only
    for (let seed = 0; seed < 200; seed += 7) {
      const c = generateInfiniteLexiconCard({ userLevel: 5, mood: 'chill', track: 'mix', knownWords: new Set(), excludeLemmas: new Set(), seedOffset: seed });
      const s = generateInfiniteLexiconCard({ userLevel: 5, mood: 'sharp', track: 'mix', knownWords: new Set(), excludeLemmas: new Set(), seedOffset: seed });
      expect(c?.track).toBe('ngsl');
      expect(s?.track).toBe('nawl');
    }
  });

  it('Hebrew (עברית) strictly forces Again + intra-session Retry, even after pressing Next / Got it', () => {
    // Hebrew shown, user presses "Got it"/"Next": still Again + retry
    expect(gradeReadCard({ revealStep: 2, gotIt: true })).toEqual({
      grade: Rating.Again,
      wasCorrect: false,
      retry: true,
    });
    expect(gradeReadCard({ revealStep: 2, gotIt: false }).grade).toBe(Rating.Again);
    // No hint + Know it => Easy, no retry
    expect(gradeReadCard({ revealStep: 0 })).toEqual({ grade: Rating.Easy, wasCorrect: true, retry: false });
    // Undone Know it => Again + retry
    expect(gradeReadCard({ revealStep: 0, undone: true })).toEqual({ grade: Rating.Again, wasCorrect: false, retry: true });
    // Hint + Got it => Hard, no retry; Hint + Again => Again + retry
    expect(gradeReadCard({ revealStep: 1, gotIt: true })).toEqual({ grade: Rating.Hard, wasCorrect: true, retry: false });
    expect(gradeReadCard({ revealStep: 1, gotIt: false }).retry).toBe(true);

    // The retry is queued and returns exactly 3 cards later
    const card = SENTENCE_BANK[0];
    let queue = advanceRetryQueue([], card, gradeReadCard({ revealStep: 2, gotIt: true }).retry);
    expect(queue).toHaveLength(1);
    const gaps: number[] = [];
    for (let i = 0; i < 3; i++) {
      const pick = selectNextPlayableCard({ cards: [], retryQueue: queue, knownWords: new Set(), mood: 'chill', gameMode: 'mix', userLevel: 3 });
      gaps.push(pick.isRetry ? 1 : 0);
      queue = advanceRetryQueue(queue, SENTENCE_BANK[10 + i], false);
    }
    expect(gaps).toEqual([0, 0, 0]);
    const due = selectNextPlayableCard({ cards: [], retryQueue: queue, knownWords: new Set(), mood: 'chill', gameMode: 'mix', userLevel: 3 });
    expect(due.isRetry).toBe(true);
    expect(due.card?.id).toBe(card.id);
  });

  it('Mix distribution: ~55% Match+Read, ~15-20% Fill, ~15% Snap, ~10-15% Discovery (max 2 per 10, never back-to-back)', () => {
    const N = 20000;
    const counts: Record<string, number> = { chunk: 0, synonym: 0, cloze: 0, snap: 0, discovery: 0 };
    let flow: DiscoveryFlowState = INITIAL_DISCOVERY_FLOW;
    const recentKinds: import('../../types').CardKind[] = [];
    const flags: boolean[] = [];
    for (let i = 0; i < N; i++) {
      if (shouldServeDiscovery({ mood: 'sharp', gameMode: 'mix', flow, rand: Math.random })) {
        counts.discovery++;
        flags.push(true);
        flow = advanceDiscoveryFlow(flow, 'discovery');
      } else {
        const kind = pickMixKind(Math.random, recentKinds);
        counts[kind]++;
        recentKinds.push(kind);
        flags.push(false);
        flow = advanceDiscoveryFlow(flow, 'quiz');
      }
    }
    const pct = (k: string) => (counts[k] / N) * 100;
    expect(pct('chunk') + pct('synonym')).toBeGreaterThan(50);
    expect(pct('chunk') + pct('synonym')).toBeLessThan(60);
    expect(pct('cloze')).toBeGreaterThan(13);
    expect(pct('cloze')).toBeLessThan(20);
    expect(pct('snap')).toBeGreaterThan(12);
    expect(pct('snap')).toBeLessThan(18);
    expect(pct('discovery')).toBeGreaterThan(9);
    expect(pct('discovery')).toBeLessThan(15);
    for (let i = 0; i < flags.length; i++) {
      if (flags[i] && i > 0) expect(flags[i - 1], 'Discovery back-to-back').toBe(false);
      const window = flags.slice(Math.max(0, i - 9), i + 1);
      expect(window.filter(Boolean).length).toBeLessThanOrEqual(DISCOVERY_MAX_PER_WINDOW);
    }
    // Never the same mechanic 3x in a row
    for (let i = 2; i < recentKinds.length; i++) {
      expect(
        recentKinds[i] === recentKinds[i - 1] && recentKinds[i] === recentKinds[i - 2]
      ).toBe(false);
    }
  });

  it('Discovery guardrails: Mix-only, Chill/Sharp-only, no back-to-back, cap per window, picker skips seen content', () => {
    const afterDiscovery: DiscoveryFlowState = { ...INITIAL_DISCOVERY_FLOW, lastWasDiscovery: true };
    expect(shouldServeDiscovery({ mood: 'chill', gameMode: 'mix', flow: afterDiscovery, rand: () => 0 })).toBe(false);
    const capped: DiscoveryFlowState = {
      lastWasDiscovery: false,
      quizzesSinceDiscovery: 1,
      recent: [true, false, false, false, true, false, false, false, false],
    };
    expect(shouldServeDiscovery({ mood: 'sharp', gameMode: 'mix', flow: capped, rand: () => 0 })).toBe(false);
    expect(shouldServeDiscovery({ mood: 'chill', gameMode: 'mix', flow: INITIAL_DISCOVERY_FLOW, rand: () => 0.1 })).toBe(true);
    expect(shouldServeDiscovery({ mood: 'chill', gameMode: 'mix', flow: INITIAL_DISCOVERY_FLOW, rand: () => 0.2 })).toBe(false);
    expect(shouldServeDiscovery({ mood: 'chill', gameMode: 'read', flow: INITIAL_DISCOVERY_FLOW, rand: () => 0 })).toBe(false);
    expect(shouldServeDiscovery({ mood: 'my_material', gameMode: 'mix', flow: INITIAL_DISCOVERY_FLOW, rand: () => 0 })).toBe(false);

    const first = pickDiscoveryCard(new Set(), () => 0);
    expect(first?.kind).toBe('discovery');
    const again = pickDiscoveryCard(new Set([first!.id]), () => 0);
    expect(again?.id).not.toBe(first!.id);
    const skipSeen = pickDiscoveryCard(new Set(), () => 0, (c) => c.id === first!.id);
    expect(skipSeen?.id).not.toBe(first!.id);
  });

  it('keeps Phase 6 resilience: no empty queue, graceful null only at true exhaustion, retry exemption', () => {
    for (const mood of ['chill', 'sharp'] as const) {
      const { emptyAt } = simulate({ mood, cards: 40 });
      expect(emptyAt).toBe(-1);
    }
    const pick = selectNextPlayableCard({ cards: [], knownWords: new Set(), mood: 'my_material', gameMode: 'mix', userLevel: 5 });
    expect(pick.card).toBeNull();

    const missed = SENTENCE_BANK[1];
    const seen = createSeenTracker();
    SENTENCE_BANK.forEach((c) => markCardSeen(seen, c));
    const retry = selectNextPlayableCard({
      cards: [],
      retryQueue: [{ card: missed, remainingGap: 0 }],
      knownWords: new Set(),
      mood: 'chill',
      gameMode: 'mix',
      userLevel: 3,
      seenSentences: seen.seenSentences,
      seenTargetWords: seen.seenTargetWords,
    });
    expect(retry.isRetry).toBe(true);
    expect(retry.card?.id).toBe(missed.id);

    const saturated = selectNextPlayableCard({
      cards: [],
      knownWords: { has: () => true } as unknown as Set<string>,
      mood: 'chill',
      gameMode: 'mix',
      userLevel: 3,
      seenSentences: seen.seenSentences,
      seenTargetWords: seen.seenTargetWords,
    });
    expect(saturated.card).toBeNull();

    const generated = generateInfiniteLexiconCard({
      userLevel: 4, mood: 'chill', track: 'mix', knownWords: new Set(), excludeLemmas: new Set(), seedOffset: 0,
      sentenceUsed: () => true,
    });
    expect(generated).toBeNull();
  });
});
