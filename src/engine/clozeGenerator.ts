import { CONNECTOR_CATEGORIES, CONNECTORS } from './lexicon';
import type { CandidateCard, ClozeOption, ConnectorCategoryId, ConnectorEntry } from '../types';

const LOWER_PRIORITY_CONNECTORS = new Set(['while', 'yet', 'instead', 'unless', 'unlike', 'indeed']);

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function stableHash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function matchCase(phrase: string, capitalize: boolean): string {
  if (!capitalize) return phrase.toLowerCase();
  return phrase.charAt(0).toUpperCase() + phrase.slice(1);
}

function isSentenceInitialPosition(sentence: string, matchIndex: number): boolean {
  if (matchIndex === 0) return true;
  const prefix = sentence.slice(0, matchIndex).trimEnd();
  return prefix.endsWith('.') || prefix.endsWith(';') || prefix.endsWith(':');
}

function pickDistinctDistractors(
  target: ConnectorEntry,
  capitalize: boolean,
  seed: number
): ClozeOption[] {
  const otherCategories = (Object.keys(CONNECTOR_CATEGORIES) as ConnectorCategoryId[]).filter(
    (cat) => cat !== target.category
  );

  // Pick 2 different categories deterministically based on sentence hash
  const cat1 = otherCategories[seed % otherCategories.length];
  const cat2 = otherCategories[(seed + 2) % otherCategories.length] === cat1
    ? otherCategories[(seed + 1) % otherCategories.length]
    : otherCategories[(seed + 2) % otherCategories.length];

  const pickFromCategory = (cat: ConnectorCategoryId, offset: number): ConnectorEntry => {
    const pool = CONNECTORS.filter(
      (c) => c.category === cat && !LOWER_PRIORITY_CONNECTORS.has(c.phrase)
    );
    const fallbackPool = pool.length > 0 ? pool : CONNECTORS.filter((c) => c.category === cat);
    return fallbackPool[(seed + offset) % fallbackPool.length];
  };

  const d1 = pickFromCategory(cat1, 3);
  const d2 = pickFromCategory(cat2, 7);

  const options: ClozeOption[] = [
    {
      phrase: matchCase(target.phrase, capitalize),
      category: target.category,
      isCorrect: true,
    },
    {
      phrase: matchCase(d1.phrase, capitalize),
      category: d1.category,
      isCorrect: false,
    },
    {
      phrase: matchCase(d2.phrase, capitalize),
      category: d2.category,
      isCorrect: false,
    },
  ];

  // Deterministic rotation so the correct answer isn't always first
  const shift = seed % 3;
  return [options[shift], options[(shift + 1) % 3], options[(shift + 2) % 3]];
}

/**
 * Generates deterministic zero-LLM Logic-Cloze cards from sentences containing
 * academic connectors, selecting 2 distractors from distinct logical categories.
 */
export function generateClozeCandidate(
  sentence: string,
  sourceTag = 'Pasted Text'
): CandidateCard | null {
  const matches: Array<{ entry: ConnectorEntry; index: number; matchedText: string }> = [];

  for (const entry of CONNECTORS) {
    const pattern = new RegExp(`(?<![\\w-])${escapeRegex(entry.phrase)}(?![\\w-])`, 'i');
    const m = pattern.exec(sentence);
    if (m && m.index !== undefined) {
      // Avoid matching verbs inside awkward mid-word contexts or inside quotes
      matches.push({ entry, index: m.index, matchedText: m[0] });
    }
  }

  if (matches.length === 0) return null;

  // Prefer high-signal academic connectors over ambiguous short ones like "while" / "yet"
  matches.sort((a, b) => {
    const aLow = LOWER_PRIORITY_CONNECTORS.has(a.entry.phrase) ? 1 : 0;
    const bLow = LOWER_PRIORITY_CONNECTORS.has(b.entry.phrase) ? 1 : 0;
    if (aLow !== bLow) return aLow - bLow;
    return b.entry.phrase.length - a.entry.phrase.length;
  });

  const best = matches[0];
  const capitalize =
    /^[A-Z]/.test(best.matchedText) || isSentenceInitialPosition(sentence, best.index);
  const clozeSentence =
    sentence.slice(0, best.index) +
    '[___]' +
    sentence.slice(best.index + best.matchedText.length);

  const seed = stableHash(sentence);
  const categoryInfo = CONNECTOR_CATEGORIES[best.entry.category];
  const clozeOptions = pickDistinctDistractors(best.entry, capitalize, seed);

  return {
    id: `cloze-${seed.toString(36)}`,
    kind: 'cloze',
    sentence,
    clozeSentence,
    targetChunk: best.matchedText,
    targetLemma: best.entry.phrase.toLowerCase(),
    l2Rephrase: `${categoryInfo.label}: ${categoryInfo.explanation}`,
    l1Translation: best.entry.he,
    clozeCategory: best.entry.category,
    clozeOptions,
    sourceTag,
    enriched: true,
    score: LOWER_PRIORITY_CONNECTORS.has(best.entry.phrase) ? 75 : 95,
    detectedTokens: [best.entry.phrase],
  };
}
