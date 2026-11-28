import { DISCOVERY_CARDS } from '../data/discoveryCards';
import { initAcadexCard } from './fsrsService';
import type { AcadexCard, AcademicCardContent, GameMode, PlayMood } from '../types';

/**
 * Phase 6.5: weighted-random "Discovery" card flow.
 *
 * Discovery cards are zero-pressure insight cards woven into Mix sessions with
 * organic weighted randomness (not a rigid every-Nth pattern):
 * - ~13% of Mix cards (target 10-15%), the same for Chill and Sharp.
 * - Guardrails: never two Discovery cards back-to-back, and at most
 *   DISCOVERY_MAX_PER_WINDOW (2) in any 10 consecutive cards.
 * - Actions: Skip (seen, not saved) and Practice (saved to the FSRS deck).
 *
 * All functions are pure and take an injectable RNG so they are testable.
 */

export const DISCOVERY_WINDOW = 10;
export const DISCOVERY_MAX_PER_WINDOW = 2;

export interface DiscoveryFlowState {
  /** True when the previously served card was a Discovery card. */
  lastWasDiscovery: boolean;
  /** Count of consecutive quiz (graded) cards since the last Discovery card. */
  quizzesSinceDiscovery: number;
  /** Most recent served cards, oldest first; true = Discovery. Max 9 kept. */
  recent: boolean[];
}

export const INITIAL_DISCOVERY_FLOW: DiscoveryFlowState = {
  lastWasDiscovery: false,
  quizzesSinceDiscovery: 0,
  recent: [],
};

export const DISCOVERY_PROBABILITY: Record<'chill' | 'sharp', number> = {
  chill: 0.13,
  sharp: 0.13,
};

/**
 * Decides whether the next card served should be a Discovery card.
 * Only applies to Mix mode in Chill/Sharp moods; never in My Material,
 * never in single-mechanic modes, never twice in a row, never more than
 * 2 within any 10 consecutive cards.
 */
export function shouldServeDiscovery(params: {
  mood: PlayMood;
  gameMode: GameMode;
  flow: DiscoveryFlowState;
  rand: () => number;
}): boolean {
  const { mood, gameMode, flow, rand } = params;
  if (gameMode !== 'mix') return false;
  if (mood !== 'chill' && mood !== 'sharp') return false;
  if (flow.lastWasDiscovery) return false;
  const inWindow = flow.recent.slice(-(DISCOVERY_WINDOW - 1)).filter(Boolean).length;
  if (inWindow >= DISCOVERY_MAX_PER_WINDOW) return false;
  return rand() < DISCOVERY_PROBABILITY[mood];
}

/**
 * Picks a Discovery card the session has not seen yet.
 * `isSeen` rejects cards whose sentence or target word was already served.
 * Returns null when every Discovery card was already served this session.
 */
export function pickDiscoveryCard(
  usedIds: Set<string>,
  rand: () => number = Math.random,
  isSeen?: (card: AcademicCardContent) => boolean
): AcademicCardContent | null {
  const remaining = DISCOVERY_CARDS.filter((c) => !usedIds.has(c.id) && !(isSeen && isSeen(c)));
  if (remaining.length === 0) return null;
  return remaining[Math.floor(rand() * remaining.length) % remaining.length];
}

/**
 * Discovery "Practice": adds exactly one reviewable FSRS card (idempotent).
 * Discovery "Skip" never calls this, so nothing is saved.
 * Returns the same array reference when the card is already in the deck.
 */
export function addDiscoveryToDeck(cards: AcadexCard[], content: AcademicCardContent): AcadexCard[] {
  if (cards.some((c) => c.id === content.id)) return cards;
  return [...cards, initAcadexCard(content)];
}

/** Advances the flow counters after a card is served. */
export function advanceDiscoveryFlow(
  flow: DiscoveryFlowState,
  served: 'discovery' | 'quiz'
): DiscoveryFlowState {
  const recent = [...flow.recent, served === 'discovery'].slice(-(DISCOVERY_WINDOW - 1));
  if (served === 'discovery') {
    return { lastWasDiscovery: true, quizzesSinceDiscovery: 0, recent };
  }
  return {
    lastWasDiscovery: false,
    quizzesSinceDiscovery: flow.quizzesSinceDiscovery + 1,
    recent,
  };
}
