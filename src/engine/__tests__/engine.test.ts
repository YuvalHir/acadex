import { describe, expect, it } from 'vitest';
import { Rating } from 'ts-fsrs';
import connectorsData from '../../data/connectors.json';
import { SENTENCE_BANK } from '../../data/sentenceBank';
import {
  CALIBRATION_ITEMS,
  adjustLevelOnAnswer,
  computeCalibratedLevel,
  selectNextPlayableCard,
} from '../adaptiveEngine';
import { generateClozeCandidate } from '../clozeGenerator';
import { extractLocalCandidates } from '../extractor';
import { initAcadexCard, isCardDue, previewCardIntervals, scheduleAcadexCard } from '../fsrsService';
import { classifyToken, normalizeLemma } from '../lexicon';
import { cleanAcademicText, splitIntoSentences } from '../textCleaner';
import type { AdaptiveState } from '../../types';

describe('Acadex Core SLA & Extraction Engine', () => {
  it('loads ~70-80 academic connectors across 6 logical categories', () => {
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

  it('schedules and previews intervals accurately with ts-fsrs', () => {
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
    expect(reviewed.fsrs.difficulty).toBeGreaterThan(0);
    expect(reviewed.fsrs.scheduled_days).toBeGreaterThan(0);
    expect(reviewed.fsrs.state).toBeDefined();

    // Verify localStorage JSON serialization & Date revival round-trip
    const serialized = JSON.stringify([reviewed]);
    const parsed = JSON.parse(serialized);
    expect(parsed[0].fsrs.stability).toBe(reviewed.fsrs.stability);
    expect(parsed[0].fsrs.difficulty).toBe(reviewed.fsrs.difficulty);
    expect(parsed[0].fsrs.elapsed_days).toBe(reviewed.fsrs.elapsed_days);
    expect(parsed[0].fsrs.scheduled_days).toBe(reviewed.fsrs.scheduled_days);
    expect(parsed[0].fsrs.reps).toBe(1);
    expect(new Date(parsed[0].fsrs.due).getTime()).toBe(reviewed.fsrs.due.getTime());
  });

  it('ships 60+ playable cards in SENTENCE_BANK with valid 3-category Logic-Cloze distractors', () => {
    expect(SENTENCE_BANK.length).toBeGreaterThanOrEqual(60);

    const clozeCards = SENTENCE_BANK.filter((c) => c.kind === 'cloze');
    expect(clozeCards.length).toBeGreaterThanOrEqual(20);
    for (const card of clozeCards) {
      expect(card.clozeOptions).toHaveLength(3);
      const cats = new Set(card.clozeOptions?.map((o) => o.category));
      expect(cats.size).toBe(3);
      expect(card.clozeOptions?.filter((o) => o.isCorrect)).toHaveLength(1);
    }
  });

  it('calibrates and dynamically adjusts userLevel (+0.5 on 3 correct, -0.5 on 2 misses)', () => {
    const low = computeCalibratedLevel(
      'chill',
      CALIBRATION_ITEMS.map((item) => ({ item, known: false }))
    );
    const high = computeCalibratedLevel(
      'sharp',
      CALIBRATION_ITEMS.map((item) => ({ item, known: true }))
    );
    expect(high).toBeGreaterThan(low);
    expect(low).toBeGreaterThanOrEqual(1);
    expect(high).toBeLessThanOrEqual(10);

    let state: AdaptiveState = {
      userLevel: 5,
      correctStreak: 0,
      missStreak: 0,
      comboCount: 0,
      preferredMood: 'sharp',
    };

    state = adjustLevelOnAnswer(state, true);
    state = adjustLevelOnAnswer(state, true);
    expect(state.userLevel).toBe(5);
    state = adjustLevelOnAnswer(state, true);
    expect(state.userLevel).toBe(5.5);
    expect(state.comboCount).toBe(3);

    state = adjustLevelOnAnswer(state, false);
    expect(state.userLevel).toBe(5.5);
    expect(state.comboCount).toBe(0);
    state = adjustLevelOnAnswer(state, false);
    expect(state.userLevel).toBe(5);
  });

  it('selects playable cards by mood/track and supports Auto-FSRS Logic-Cloze re-grading', () => {
    const chillPick = selectNextPlayableCard({
      cards: [],
      knownWords: new Set(),
      mood: 'chill',
      track: 'mix',
      userLevel: 2,
    });
    expect(chillPick.card).not.toBeNull();
    expect(chillPick.card?.difficultyLevel ?? 0).toBeLessThanOrEqual(4.5);

    const nawlPick = selectNextPlayableCard({
      cards: [],
      knownWords: new Set(),
      mood: 'sharp',
      track: 'nawl',
      userLevel: 7,
    });
    expect(nawlPick.card?.kind).toBe('chunk');

    const emptyMaterial = selectNextPlayableCard({
      cards: [],
      knownWords: new Set(),
      mood: 'my_material',
      track: 'mix',
      userLevel: 5,
    });
    expect(emptyMaterial.card).toBeNull();

    // Verify Auto-FSRS snapshot override for "I guessed" (Easy -> Hard from same pre-grade card)
    const now = new Date('2026-11-28T12:00:00Z');
    const base = initAcadexCard(SENTENCE_BANK[0], now);
    const autoEasy = scheduleAcadexCard(base, Rating.Easy, now);
    const guessedHard = scheduleAcadexCard(base, Rating.Hard, now);
    expect(guessedHard.fsrs.due.getTime()).toBeLessThan(autoEasy.fsrs.due.getTime());
  });
});
