import type { Card as FSRSCard } from 'ts-fsrs';

export type CardKind = 'chunk' | 'cloze';

export type ConnectorCategoryId =
  | 'contrast'
  | 'cause_effect'
  | 'addition'
  | 'condition_assumption'
  | 'concession'
  | 'clarification_emphasis';

export interface ConnectorCategory {
  id: ConnectorCategoryId;
  label: string;
  shortLabel: string;
  explanation: string;
}

export interface ConnectorEntry {
  phrase: string;
  category: ConnectorCategoryId;
  he: string;
}

export interface ClozeOption {
  phrase: string;
  category: ConnectorCategoryId;
  isCorrect: boolean;
}

export interface AcademicCardContent {
  id: string;
  kind: CardKind;
  sentence: string;
  /** For 'chunk': the highlighted word/phrase; for 'cloze': the masked connector */
  targetChunk: string;
  /** Normalized lemma/key used for deduplication and known_words filtering */
  targetLemma: string;
  /** Plain-English B1/B2 contextual rephrase */
  l2Rephrase: string;
  /** Domain-accurate L1 (Hebrew by default) contextual translation */
  l1Translation: string;
  /** Source label e.g. "Aerospace & Physics" or "Pasted Text" */
  sourceTag?: string;
  /** Cloze-specific fields */
  clozeSentence?: string;
  clozeCategory?: ConnectorCategoryId;
  clozeOptions?: ClozeOption[];
}

export interface AcadexCard extends AcademicCardContent {
  fsrs: FSRSCard;
  createdAt: string;
}

export interface CandidateCard extends AcademicCardContent {
  /** Whether enriched by LLM or deterministic fallback */
  enriched: boolean;
  /** Score for i+1 quality */
  score: number;
  /** Unknown NAWL/academic tokens detected in this sentence */
  detectedTokens: string[];
}

export type LLMProvider = 'gemini' | 'openai_compatible';

export interface AcadexSettings {
  provider: LLMProvider;
  apiKey: string;
  modelId: string;
  openaiBaseUrl: string;
  targetL1: string;
  dailyGoal: number;
}

export interface StarterPack {
  id: string;
  title: string;
  subtitle: string;
  domain: string;
  sampleText: string;
  precomputedCards: AcademicCardContent[];
}

export interface ExportPayload {
  version: 1;
  exportedAt: string;
  cards: AcadexCard[];
  knownWords: string[];
  settings: AcadexSettings;
}
