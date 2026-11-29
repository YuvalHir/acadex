import type { Card as FSRSCard } from 'ts-fsrs';

export type CardKind = 'chunk' | 'cloze' | 'synonym' | 'snap' | 'discovery';

/** Home filter pills: Mix serves all four active games (+ rare Discovery). */
export type GameMode = 'mix' | 'upgrade' | 'meaning' | 'recall' | 'snap';
/** The four active mechanics of the unified feed. */
export type ActiveGame = 'upgrade' | 'meaning' | 'recall' | 'snap';

export interface TrueMeaningPair {
  /** Plain-English paraphrase that keeps the sentence's logic. */
  correct: string;
  /** Plain-English paraphrase that subtly flips the logic. */
  flippedLogic: string;
}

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

export interface SynonymOption {
  text: string;
  isCorrect: boolean;
}

export type PlayMood = 'chill' | 'sharp' | 'my_material';
export type PlayTrack = 'mix' | 'ngsl' | 'nawl' | 'connectors';
export type ThemeMode = 'auto' | 'light' | 'dark';

export interface AcademicCardContent {
  id: string;
  kind: CardKind;
  sentence: string;
  /** For 'chunk'/'synonym': highlighted word/phrase; for 'cloze': masked connector */
  targetChunk: string;
  /** Normalized lemma/key used for deduplication and known_words filtering */
  targetLemma: string;
  /** Plain-English B1/B2 contextual rephrase */
  l2Rephrase: string;
  /** Domain-accurate L1 (Hebrew by default) contextual translation */
  l1Translation: string;
  /** Source label e.g. "Chill · Habits", "Physics", or "PDF Upload" */
  sourceTag?: string;
  /** Reference URL backing a Discovery card's factual claim, for auditing. */
  sourceUrl?: string;
  /** Difficulty tier 1-10 for adaptive leveling */
  difficultyLevel?: number;
  /** Pedagogical track */
  track?: Exclude<PlayTrack, 'mix'>;
  /** Whether this card originated from user-uploaded/pasted material */
  isUserMaterial?: boolean;
  /** Cloze-specific fields */
  clozeSentence?: string;
  clozeCategory?: ConnectorCategoryId;
  clozeOptions?: ClozeOption[];
  /** Speed Synonym-specific fields */
  synonymOptions?: SynonymOption[];
  /**
   * Phase 7 word-centric content: up to three distinct sentences for ONE word.
   * `sentence` always equals `sentences[0]`. Rep N uses `sentences[N % length]`.
   */
  sentences?: string[];
  /** Everyday phrase that can replace the target in a sentence (Upgrade game). */
  everyday?: string;
  /** Optional per-sentence everyday phrases, aligned with `sentences`; falls back to `everyday`. */
  everydays?: string[];
  /** Part of speech bucket, used to pick Upgrade distractors of the same kind. */
  pos?: 'adj' | 'verb' | 'conn' | 'chunk';
  /** Paraphrase pair for the True Meaning game; written for `sentences[0]`. */
  trueMeaningPair?: TrueMeaningPair;
  /** One pair per sentence, aligned by index with `sentences` (index 0 equals `trueMeaningPair`). */
  trueMeaningPairs?: TrueMeaningPair[];
  /** Authored same-form, wrong-meaning alternatives for the Upgrade game. */
  decoys?: string[];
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
  /** Unknown academic tokens detected in this sentence */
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
  theme: ThemeMode;
  soundEnabled: boolean;
}

export interface AdaptiveState {
  userLevel: number; // 1.0 to 10.0
  correctStreak: number;
  missStreak: number;
  comboCount: number;
  bestCombo: number;
  xp: number;
  preferredMood: PlayMood;
}

export interface StarterPack {
  id: string;
  title: string;
  subtitle: string;
  domain: string;
  sampleText: string;
  precomputedCards: AcademicCardContent[];
}

export interface MicroStory {
  id: string;
  title: string;
  targetWords: string[];
  minLevel: number;
  maxLevel: number;
  sentences: [string, string, string];
}

export interface ExportPayload {
  version: 1 | 2 | 3;
  exportedAt: string;
  cards: AcadexCard[];
  knownWords: string[];
  settings: AcadexSettings;
  adaptive?: AdaptiveState;
  /** v2: streak and daily review counters. */
  reviewStats?: { lastReviewDate: string; reviewedToday: number; streakDays: number };
}
