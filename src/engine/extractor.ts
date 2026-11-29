import { generateClozeCandidate } from './clozeGenerator';
import { classifyToken, isConnectorWord } from './lexicon';
import { normalizeTargetWord } from './adaptiveEngine';
import { extractWordsWithLLM } from './llmClient';
import { splitIntoSentences } from './textCleaner';
import type { AcadexSettings, CandidateCard } from '../types';

export interface ExtractionStats {
  totalSentences: number;
  clozeCount: number;
  chunkCount: number;
  filteredTooEasy: number;
  filteredTooDense: number;
  llmEnriched: boolean;
  llmError?: string;
}

export interface ExtractionResult {
  candidates: CandidateCard[];
  stats: ExtractionStats;
}

function stableId(prefix: string, text: string): string {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `${prefix}-${Math.abs(h).toString(36)}`;
}

interface ScoredSentence {
  sentence: string;
  targetToken: string;
  targetLemma: string;
  isNawl: boolean;
  unknownAcademicCount: number;
  score: number;
  detectedTokens: string[];
}

function scoreSentenceForIPlusOne(
  sentence: string,
  knownWords: Set<string>
): { status: 'too_easy' | 'too_dense' | 'candidate'; data?: ScoredSentence } {
  // Split sentence into word tokens while tracking capitalization for proper noun filtering
  const rawMatches = [...sentence.matchAll(/[A-Za-z][A-Za-z'-]{1,}/g)];
  const unknownMap = new Map<
    string,
    { raw: string; lemma: string; isNawl: boolean }
  >();

  for (const m of rawMatches) {
    const rawWord = m[0];
    const index = m.index ?? 0;

    // Skip likely proper nouns mid-sentence (capitalized and not at start)
    const isMidSentenceCapitalized = index > 1 && /^[A-Z][a-z]+$/.test(rawWord);
    if (isMidSentenceCapitalized) continue;
    // Skip ALL-CAPS acronyms (e.g. NASA, GPU, DNA)
    if (/^[A-Z]{2,}$/.test(rawWord)) continue;
    // Skip hyphenated compound noise by evaluating constituent parts or skipping >2 hyphens
    if ((rawWord.match(/-/g) || []).length > 1) continue;

    if (isConnectorWord(rawWord)) continue;

    const { lemma, tier } = classifyToken(rawWord, knownWords);
    if (tier === 'nawl' || tier === 'advanced') {
      if (!unknownMap.has(lemma)) {
        unknownMap.set(lemma, {
          raw: rawWord,
          lemma,
          isNawl: tier === 'nawl',
        });
      }
    }
  }

  const unknowns = [...unknownMap.values()];
  if (unknowns.length === 0) {
    return { status: 'too_easy' };
  }
  if (unknowns.length > 3) {
    return { status: 'too_dense' };
  }

  // Prefer NAWL words over rare domain-only words, and 1 unknown (true i+1) over 2-3
  const nawlTargets = unknowns.filter((u) => u.isNawl);
  const primary = nawlTargets[0] ?? unknowns[0];
  const wordCount = sentence.split(/\s+/).length;

  let score = 100;
  if (unknowns.length === 1) score += 30;
  else if (unknowns.length === 2) score += 12;
  else score -= 10;

  if (primary.isNawl) score += 25;
  if (wordCount >= 11 && wordCount <= 28) score += 10;

  return {
    status: 'candidate',
    data: {
      sentence,
      targetToken: primary.raw,
      targetLemma: primary.lemma,
      isNawl: primary.isNawl,
      unknownAcademicCount: unknowns.length,
      score,
      detectedTokens: unknowns.map((u) => u.raw),
    },
  };
}

/**
 * Step 1: Deterministic local pre-processing (0ms, zero LLM).
 * Generates Logic-Cloze cards and scores i+1 academic sentences against NGSL/NAWL/knownWords.
 */
export function extractLocalCandidates(
  rawText: string,
  knownWords: Set<string>,
  existingLemmas: Set<string> = new Set(),
  sourceTag = 'Pasted Text'
): {
  clozeCandidates: CandidateCard[];
  chunkCandidates: CandidateCard[];
  stats: Omit<ExtractionStats, 'llmEnriched' | 'llmError'>;
} {
  const sentences = splitIntoSentences(rawText);
  const clozeCandidates: CandidateCard[] = [];
  const scoredChunks: ScoredSentence[] = [];
  const seenClozeSentences = new Set<string>();
  const seenChunkLemmas = new Set<string>(existingLemmas);

  let filteredTooEasy = 0;
  let filteredTooDense = 0;

  for (const sentence of sentences) {
    const cloze = generateClozeCandidate(sentence, sourceTag);
    if (cloze && !seenClozeSentences.has(sentence) && clozeCandidates.length < 8) {
      clozeCandidates.push(cloze);
      seenClozeSentences.add(sentence);
    }

    const scored = scoreSentenceForIPlusOne(sentence, knownWords);
    if (scored.status === 'too_easy') {
      filteredTooEasy++;
      continue;
    }
    if (scored.status === 'too_dense') {
      filteredTooDense++;
      continue;
    }
    if (scored.data) {
      scoredChunks.push(scored.data);
    }
  }

  // Sort i+1 sentences best-first and deduplicate by target lemma, keeping top 12
  scoredChunks.sort((a, b) => b.score - a.score);
  const chunkCandidates: CandidateCard[] = [];

  for (const item of scoredChunks) {
    if (seenChunkLemmas.has(item.targetLemma)) continue;
    seenChunkLemmas.add(item.targetLemma);

    chunkCandidates.push({
      id: stableId('chunk', item.sentence + item.targetLemma),
      kind: 'chunk',
      sentence: item.sentence,
      targetChunk: item.targetToken,
      targetLemma: item.targetLemma,
      l2Rephrase: item.isNawl
        ? `Core academic term (${item.targetLemma}) detected in an i+1 sentence. Add a BYOK API key in Settings for an AI plain-English rephrase.`
        : `Academic/technical term (${item.targetLemma}) detected in an i+1 sentence. Add a BYOK API key in Settings for an AI plain-English rephrase.`,
      l1Translation: 'הוסף מפתח API בהגדרות לקבלת תרגום הקשרי בעברית',
      sourceTag,
      enriched: false,
      score: item.score,
      detectedTokens: item.detectedTokens,
    });

    if (chunkCandidates.length >= 12) break;
  }

  return {
    clozeCandidates,
    chunkCandidates,
    stats: {
      totalSentences: sentences.length,
      clozeCount: clozeCandidates.length,
      chunkCount: chunkCandidates.length,
      filteredTooEasy,
      filteredTooDense,
    },
  };
}

/**
 * Full Hybrid Extraction Pipeline:
 * 1. Runs local deterministic Logic-Cloze + NGSL/NAWL i+1 scoring.
 * 2. If a BYOK API key is present, enriches ONLY the top ~12 chunk candidates in one batch.
 */
export async function runHybridExtraction(
  rawText: string,
  knownWords: Set<string>,
  settings: AcadexSettings,
  existingLemmas: Set<string> = new Set(),
  sourceTag = 'Pasted Text'
): Promise<ExtractionResult> {
  const local = extractLocalCandidates(rawText, knownWords, existingLemmas, sourceTag);
  let llmError: string | undefined;

  // LLM-first: with a key, the model returns finished word cards (3 sentences, pair, meaning).
  if (settings.apiKey.trim()) {
    try {
      const keys = new Set(
        [...existingLemmas].map((l) => normalizeTargetWord({ targetLemma: l, targetChunk: l }))
      );
      const words = await extractWordsWithLLM(rawText, settings, sourceTag, keys, knownWords);
      if (words.length > 0) {
        return {
          candidates: words,
          stats: { ...local.stats, clozeCount: 0, chunkCount: words.length, llmEnriched: true },
        };
      }
      llmError = 'The model returned no usable words; using local cards.';
    } catch (err) {
      llmError = err instanceof Error ? err.message : 'LLM extraction failed; using local cards.';
    }
  }

  const enrichedChunks = local.chunkCandidates;
  const llmEnriched = false;

  // Interleave Cloze and Chunk cards with highest-scoring items first
  const combined = [...local.clozeCandidates, ...enrichedChunks].sort((a, b) => {
    if (a.enriched !== b.enriched) return a.enriched ? -1 : 1;
    return b.score - a.score;
  });

  return {
    candidates: combined,
    stats: {
      ...local.stats,
      llmEnriched,
      llmError,
    },
  };
}
