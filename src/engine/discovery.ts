import { DISCOVERY_CARDS } from '../data/discoveryCards';
import type { AcademicCardContent, GameMode, PlayMood } from '../types';

/**
 * Phase 6 — weighted-random "Discovery" card flow.
 *
 * Discovery cards are zero-pressure insight cards woven into Mix sessions with
 * organic weighted randomness (not a rigid every-Nth pattern):
 * - Chill: ~28% of cards, Sharp: ~18% of cards.
 * - Guardrails: never two Discovery cards back-to-back, and at least one
 *   Discovery card is guaranteed after 4 consecutive quiz cards.
 *
 * All functions are pure and take an injectable RNG so they are testable.
 */

export interface DiscoveryFlowState {
  /** True when the previously served card was a Discovery card. */
  lastWasDiscovery: boolean;
  /** Count of consecutive quiz (graded) cards since the last Discovery card. */
  quizzesSinceDiscovery: number;
}

export const INITIAL_DISCOVERY_FLOW: DiscoveryFlowState = {
  lastWasDiscovery: false,
  quizzesSinceDiscovery: 0,
};

export const DISCOVERY_PROBABILITY: Record<'chill' | 'sharp', number> = {
  chill: 0.28,
  sharp: 0.18,
};

/** After this many consecutive quiz cards a Discovery card is guaranteed. */
export const DISCOVERY_GUARANTEE_AFTER = 4;

/**
 * Decides whether the next card served should be a Discovery card.
 * Only applies to Mix mode in Chill/Sharp moods; never in My Material,
 * never in single-mechanic modes, and never twice in a row.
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
  if (flow.quizzesSinceDiscovery >= DISCOVERY_GUARANTEE_AFTER) return true;
  return rand() < DISCOVERY_PROBABILITY[mood];
}

/**
 * Picks a Discovery card the session has not seen yet.
 * Returns null when every Discovery card was already served this session.
 */
export function pickDiscoveryCard(
  usedIds: Set<string>,
  rand: () => number = Math.random
): AcademicCardContent | null {
  const remaining = DISCOVERY_CARDS.filter((c) => !usedIds.has(c.id));
  if (remaining.length === 0) return null;
  return remaining[Math.floor(rand() * remaining.length) % remaining.length];
}

/** Advances the flow counters after a card is served. */
export function advanceDiscoveryFlow(
  flow: DiscoveryFlowState,
  served: 'discovery' | 'quiz'
): DiscoveryFlowState {
  if (served === 'discovery') {
    return { lastWasDiscovery: true, quizzesSinceDiscovery: 0 };
  }
  return {
    lastWasDiscovery: false,
    quizzesSinceDiscovery: flow.quizzesSinceDiscovery + 1,
  };
}
