import { describe, expect, it } from 'vitest';
import { Rating } from 'ts-fsrs';
import connectorsData from '../../data/connectors.json';
import { generateClozeCandidate } from '../clozeGenerator';
import { extractLocalCandidates } from '../extractor';
import { initAcadexCard, isCardDue, previewCardIntervals, scheduleAcadexCard } from '../fsrsService';
import { classifyToken, normalizeLemma } from '../lexicon';
import { cleanAcademicText, splitIntoSentences } from '../textCleaner';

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
});
