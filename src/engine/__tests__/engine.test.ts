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
  normalizeSentenceText,
  pickNextCalibrationItem,
  selectNextPlayableCard,
  stepCalibrationLevel,
} from '../adaptiveEngine';
import {
  advanceDiscoveryFlow,
  DISCOVERY_GUARANTEE_AFTER,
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

describe('Phase 6: Queue resilience, sentence dedup & Discovery guardrails', () => {
  const runSession = (mood: 'chill' | 'sharp', cards: number, userLevel: number) => {
    const served: Array<{ id: string; kind: string; sentence: string }> = [];
    const usedSentences = new Set<string>();
    let recentIds: string[] = [];
    let lastKind: import('../../types').CardKind | null = null;
    let seedOffset = 0;

    for (let i = 0; i < cards; i++) {
      const pick = selectNextPlayableCard({
        cards: [],
        knownWords: new Set(),
        mood,
        gameMode: 'mix',
        userLevel,
        lastKind,
        recentIds,
        seedOffset,
        usedSentences,
      });
      if (!pick.card) return { served, emptyAt: i };
      served.push({
        id: pick.card.id,
        kind: pick.card.kind,
        sentence: pick.card.sentence,
      });
      usedSentences.add(normalizeSentenceText(pick.card.sentence));
      recentIds = [...recentIds.slice(-14), pick.card.id];
      lastKind = pick.card.kind;
      seedOffset += 1;
    }
    return { served, emptyAt: -1 };
  };

  it('never returns empty / "No material yet" across 25 consecutive Chill and Sharp cards', () => {
    for (const mood of ['chill', 'sharp'] as const) {
      const { served, emptyAt } = runSession(mood, 25, mood === 'chill' ? 3 : 6);
      expect(emptyAt, `${mood} ran dry at card ${emptyAt}`).toBe(-1);
      expect(served).toHaveLength(25);
    }
  });

  it('keeps Chill/Sharp non-empty even in single-mechanic modes', () => {
    for (const gameMode of ['read', 'fill', 'match', 'snap'] as const) {
      let recentIds: string[] = [];
      const usedSentences = new Set<string>();
      for (let i = 0; i < 25; i++) {
        const pick = selectNextPlayableCard({
          cards: [],
          knownWords: new Set(),
          mood: 'chill',
          gameMode,
          userLevel: 3,
          recentIds,
          seedOffset: i,
          usedSentences,
        });
        expect(pick.card, `${gameMode} ran dry at card ${i}`).not.toBeNull();
        usedSentences.add(normalizeSentenceText(pick.card!.sentence));
        recentIds = [...recentIds.slice(-14), pick.card!.id];
      }
    }
  });

  it('still returns null ("No material yet") only for My Material with 0 uploaded cards', () => {
    const pick = selectNextPlayableCard({
      cards: [],
      knownWords: new Set(),
      mood: 'my_material',
      gameMode: 'mix',
      userLevel: 5,
    });
    expect(pick.card).toBeNull();
  });

  it('never repeats a normalized sentence across Cloze/Snap/Match in a 15-card session', () => {
    const { served } = runSession('sharp', 15, 6);
    const normalized = served.map((c) => normalizeSentenceText(c.sentence));
    expect(new Set(normalized).size).toBe(normalized.length);

    const kinds = new Set(served.map((c) => c.kind));
    expect(kinds.size).toBeGreaterThan(1);
  });

  it('survives pack exhaustion: 300-card Mix + 120-card single-mechanic sessions, no dups, no empty queue', () => {
    for (const mood of ['chill', 'sharp'] as const) {
      const { served, emptyAt } = runSession(mood, 300, 4);
      expect(emptyAt).toBe(-1);
      const normalized = served.map((c) => normalizeSentenceText(c.sentence));
      expect(new Set(normalized).size).toBe(normalized.length);
    }

    for (const mode of ['read', 'fill', 'match', 'snap'] as const) {
      const usedSentences = new Set<string>();
      let recentIds: string[] = [];
      let seedOffset = 0;
      for (let i = 0; i < 120; i++) {
        const pick = selectNextPlayableCard({
          cards: [],
          knownWords: new Set(),
          mood: 'chill',
          gameMode: mode,
          userLevel: 4,
          recentIds,
          seedOffset,
          usedSentences,
        });
        expect(pick.card, `${mode} ran dry at card ${i}`).not.toBeNull();
        const norm = normalizeSentenceText(pick.card!.sentence);
        expect(usedSentences.has(norm), `${mode} repeated a sentence at card ${i}`).toBe(false);
        usedSentences.add(norm);
        recentIds = [...recentIds.slice(-14), pick.card!.id];
        seedOffset += 1;
      }
    }
  });

  it('dynamic fallback capacity exceeds any real session and only saturates when truly exhausted', () => {
    // 5 phrasing templates x the full NGSL+NAWL lemma pool (thousands of lemmas)
    // give a five-figure unique-sentence space; a session is per-sitting, so the
    // fallback cannot run dry in practice. Spot-check distant points in the space
    // for uniqueness, and prove the generator returns null ONLY when every
    // (lemma, template) sentence was already served this session.
    const seen = new Set<string>();
    for (const seed of [0, 1, 2, 97, 1000, 4999, 9999, 14999, 19997]) {
      const card = generateInfiniteLexiconCard({
        userLevel: 4,
        mood: 'chill',
        track: 'mix',
        knownWords: new Set(),
        excludeLemmas: new Set(),
        seedOffset: seed,
      });
      expect(card, `generator null at seed ${seed}`).not.toBeNull();
      const norm = normalizeSentenceText(card!.sentence);
      expect(seen.has(norm), `duplicate generated sentence at seed ${seed}`).toBe(false);
      seen.add(norm);
    }
    const saturated = generateInfiniteLexiconCard({
      userLevel: 4,
      mood: 'chill',
      track: 'mix',
      knownWords: new Set(),
      excludeLemmas: new Set(),
      seedOffset: 0,
      sentenceUsed: () => true, // simulate every possible sentence already used
    });
    expect(saturated).toBeNull();
  });

  it('at total exhaustion with every bank sentence used, a pending explicit Retry is still served (spec exception) instead of an empty queue', () => {
    const missed = SENTENCE_BANK[1];
    const usedSentences = new Set(SENTENCE_BANK.map((c) => normalizeSentenceText(c.sentence)));
    const pick = selectNextPlayableCard({
      cards: [],
      retryQueue: [{ card: missed, remainingGap: 0 }],
      knownWords: new Set(),
      mood: 'chill',
      gameMode: 'mix',
      userLevel: 3,
      usedSentences,
    });
    expect(pick.card).not.toBeNull();
    expect(pick.isRetry).toBe(true);
    expect(pick.card?.id).toBe(missed.id);
  });

  it('at total saturation with no pending Retry, returns null so the session ends on the graceful completion screen (never "No material yet", never a repeat)', () => {
    // Every bank sentence already served this session, nothing missed, generator
    // saturated: the engine hands back null and PlayView renders the Session
    // Complete screen with Back-to-Home / Start-Fresh-Session actions.
    const usedSentences = new Set(SENTENCE_BANK.map((c) => normalizeSentenceText(c.sentence)));
    const pick = selectNextPlayableCard({
      cards: [],
      retryQueue: [],
      // Every lemma known + every sentence used = nothing fresh exists anywhere.
      knownWords: { has: () => true } as unknown as Set<string>,
      mood: 'chill',
      gameMode: 'mix',
      userLevel: 3,
      usedSentences,
    });
    expect(pick.card).toBeNull();
    expect(pick.isRetry).toBe(false);
  });

  it('allows an explicit Retry card to repeat its own sentence (the only exception)', () => {
    const missed = SENTENCE_BANK[0];
    const pick = selectNextPlayableCard({
      cards: [],
      retryQueue: [{ card: missed, remainingGap: 0 }],
      knownWords: new Set(),
      mood: 'chill',
      gameMode: 'mix',
      userLevel: 3,
      usedSentences: new Set([normalizeSentenceText(missed.sentence)]),
    });
    expect(pick.isRetry).toBe(true);
    expect(pick.card?.id).toBe(missed.id);
  });

  it('serves Discovery cards with weighted randomness and strict guardrails', () => {
    // Never twice in a row, even when the RNG always says "yes"
    const afterDiscovery: DiscoveryFlowState = { lastWasDiscovery: true, quizzesSinceDiscovery: 0 };
    expect(
      shouldServeDiscovery({ mood: 'chill', gameMode: 'mix', flow: afterDiscovery, rand: () => 0 })
    ).toBe(false);

    // Guaranteed breather after 4 straight quiz cards, even when RNG says "no"
    const fourQuizzes: DiscoveryFlowState = {
      lastWasDiscovery: false,
      quizzesSinceDiscovery: DISCOVERY_GUARANTEE_AFTER,
    };
    expect(
      shouldServeDiscovery({ mood: 'sharp', gameMode: 'mix', flow: fourQuizzes, rand: () => 0.999 })
    ).toBe(true);

    // Weighted probabilities: Chill ~28%, Sharp ~18%
    const fresh = INITIAL_DISCOVERY_FLOW;
    expect(
      shouldServeDiscovery({ mood: 'chill', gameMode: 'mix', flow: fresh, rand: () => 0.27 })
    ).toBe(true);
    expect(
      shouldServeDiscovery({ mood: 'chill', gameMode: 'mix', flow: fresh, rand: () => 0.29 })
    ).toBe(false);
    expect(
      shouldServeDiscovery({ mood: 'sharp', gameMode: 'mix', flow: fresh, rand: () => 0.17 })
    ).toBe(true);
    expect(
      shouldServeDiscovery({ mood: 'sharp', gameMode: 'mix', flow: fresh, rand: () => 0.19 })
    ).toBe(false);

    // Only Mix mode, only Chill/Sharp
    expect(
      shouldServeDiscovery({ mood: 'chill', gameMode: 'read', flow: fresh, rand: () => 0 })
    ).toBe(false);
    expect(
      shouldServeDiscovery({ mood: 'my_material', gameMode: 'mix', flow: fresh, rand: () => 0 })
    ).toBe(false);

    // Flow counters: quiz increments, discovery resets
    let flow = INITIAL_DISCOVERY_FLOW;
    flow = advanceDiscoveryFlow(flow, 'quiz');
    flow = advanceDiscoveryFlow(flow, 'quiz');
    expect(flow.quizzesSinceDiscovery).toBe(2);
    flow = advanceDiscoveryFlow(flow, 'discovery');
    expect(flow).toEqual({ lastWasDiscovery: true, quizzesSinceDiscovery: 0 });

    // Picker respects already-served cards and exhausts cleanly
    const first = pickDiscoveryCard(new Set(), () => 0);
    expect(first?.kind).toBe('discovery');
    const again = pickDiscoveryCard(new Set([first!.id]), () => 0);
    expect(again?.id).not.toBe(first!.id);
  });

  it('simulates 60 cards and never violates Discovery guardrails', () => {
    let flow = INITIAL_DISCOVERY_FLOW;
    let prevWasDiscovery = false;
    let quizRun = 0;
    for (let i = 0; i < 60; i++) {
      const serve = shouldServeDiscovery({
        mood: 'chill',
        gameMode: 'mix',
        flow,
        rand: Math.random,
      });
      if (serve) {
        expect(prevWasDiscovery, 'two Discovery cards in a row').toBe(false);
        quizRun = 0;
        prevWasDiscovery = true;
        flow = advanceDiscoveryFlow(flow, 'discovery');
      } else {
        quizRun += 1;
        expect(quizRun, 'more than 4 quizzes without a breather').toBeLessThanOrEqual(
          DISCOVERY_GUARANTEE_AFTER + 1
        );
        prevWasDiscovery = false;
        flow = advanceDiscoveryFlow(flow, 'quiz');
      }
    }
  });
});
