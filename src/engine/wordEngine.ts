import { Rating, State, type Grade } from 'ts-fsrs';
import { WORD_BANK } from '../data/wordBank';
import {
  advanceDiscoveryFlow,
  INITIAL_DISCOVERY_FLOW,
  pickDiscoveryCard,
  shouldServeDiscovery,
  type DiscoveryFlowState,
} from './discovery';
import {
  getLoadedPackCards,
  normalizeSentenceText,
  normalizeTargetWord,
} from './adaptiveEngine';
import { formatInterval, initAcadexCard, isCardDue, scheduleAcadexCard } from './fsrsService';
import { buildChunkSnapPuzzle, type ChunkSnapPuzzle } from './chunkSnap';
import type { AcademicCardContent, AcadexCard, ActiveGame, GameMode } from '../types';

/**
 * Phase 7 word-centric engine.
 *
 * - FSRS state lives on the WORD (an AcadexCard), never on one static sentence.
 * - Each word carries up to 3 sentences; rep N uses sentences[N % length].
 * - ONE session object (`SessionState`) is the single source of truth for
 *   dedup: `sessionSeenWordIds` and `sessionSeenSentences`. A word or sentence
 *   never repeats in a session unless it is an explicit Retry queued at least
 *   RETRY_GAP cards after the miss.
 * - Distractors are always sampled fresh, so an answer cannot be remembered
 *   as a picture of the screen.
 */

export type WordContent = AcademicCardContent | AcadexCard;

/** A missed card returns only after this many other cards. */
export const RETRY_GAP = 4;
export const LEVEL_WINDOW = 1.5;

/** Quiz-game weights inside Mix. Discovery (~10%) is layered on top. */
export const GAME_WEIGHTS: Array<{ game: ActiveGame; weight: number }> = [
  { game: 'upgrade', weight: 0.35 },
  { game: 'meaning', weight: 0.25 },
  { game: 'recall', weight: 0.2 },
  { game: 'snap', weight: 0.12 },
];

// ---------------------------------------------------------------------------
// Word / sentence helpers
// ---------------------------------------------------------------------------

export function wordKey(card: { targetLemma?: string; targetChunk?: string }): string {
  return normalizeTargetWord(card);
}

export function wordSentences(card: WordContent): string[] {
  const list = (card.sentences ?? []).map((s) => s.trim()).filter(Boolean);
  if (list.length > 0) return list;
  return card.sentence ? [card.sentence] : [];
}

export function repsOf(card: WordContent): number {
  return 'fsrs' in card ? card.fsrs.reps : 0;
}

/** Rep 1 -> sentences[0], Rep 2 -> sentences[1], Rep 3 -> sentences[2], then cycle. */
export function currentSentenceIndex(card: WordContent): number {
  const n = wordSentences(card).length;
  return n === 0 ? 0 : repsOf(card) % n;
}

export function currentSentence(card: WordContent): string {
  const list = wordSentences(card);
  return list[currentSentenceIndex(card)] ?? card.sentence;
}

function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function targetPattern(target: string, allowSuffix: boolean): RegExp {
  const body = escapeRegex(target.trim()).replace(/\s+/g, '\\s+');
  return new RegExp(`(?<![A-Za-z])${body}${allowSuffix ? '[a-z]*' : '(?![A-Za-z])'}`, 'i');
}

export interface TargetMatch {
  start: number;
  end: number;
  text: string;
}

/** Finds the target in a sentence. `exact` forbids inflected forms. */
export function findTarget(sentence: string, target: string, exact = false): TargetMatch | null {
  const m = targetPattern(target, !exact).exec(sentence);
  if (!m) return null;
  return { start: m.index, end: m.index + m[0].length, text: m[0] };
}

// ---------------------------------------------------------------------------
// Built-in universe
// ---------------------------------------------------------------------------

/** Built-in words, richest source first: curated bank, offline packs, legacy bank. */
export function getBuiltInWords(): AcademicCardContent[] {
  const seen = new Set<string>();
  const out: AcademicCardContent[] = [];
  for (const item of [...WORD_BANK, ...getLoadedPackCards()]) {
    const key = wordKey(item);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Migration: cards (one sentence each) -> words (rotating sentences)
// ---------------------------------------------------------------------------

function pickWinner(group: AcadexCard[]): AcadexCard {
  return [...group].sort((a, b) => {
    if (b.fsrs.reps !== a.fsrs.reps) return b.fsrs.reps - a.fsrs.reps;
    const bl = b.fsrs.last_review ? new Date(b.fsrs.last_review).getTime() : 0;
    const al = a.fsrs.last_review ? new Date(a.fsrs.last_review).getTime() : 0;
    if (bl !== al) return bl - al;
    return a.createdAt.localeCompare(b.createdAt);
  })[0];
}

export interface MigrationResult {
  cards: AcadexCard[];
  /** Number of duplicate cards folded into another card of the same word. */
  merged: number;
  /** Number of words that gained extra sentences. */
  enriched: number;
  changed: boolean;
}

function sameSentence(a: string, b: string): boolean {
  return normalizeSentenceText(a) === normalizeSentenceText(b);
}

/**
 * Pure, idempotent migration to the word-centric model. It never drops a
 * word's FSRS state: duplicates of one word are folded into the card with the
 * most reviews, and every distinct sentence is kept.
 */
export function migrateToWordCentric(cards: AcadexCard[]): MigrationResult {
  const builtIn = new Map<string, AcademicCardContent>();
  for (const w of getBuiltInWords()) builtIn.set(wordKey(w), w);

  const groups = new Map<string, AcadexCard[]>();
  const order: string[] = [];
  for (const card of cards) {
    const key = wordKey(card) || card.id;
    if (!groups.has(key)) {
      groups.set(key, []);
      order.push(key);
    }
    groups.get(key)!.push(card);
  }

  let merged = 0;
  let enriched = 0;
  let changed = false;
  const out: AcadexCard[] = [];

  for (const key of order) {
    const group = groups.get(key)!;
    const winner = pickWinner(group);
    const others = group.filter((c) => c !== winner);
    merged += others.length;
    if (others.length > 0) changed = true;

    const original = wordSentences(winner);
    let sentences = [...original];
    for (const other of others) {
      for (const s of wordSentences(other)) {
        if (!sentences.some((x) => sameSentence(x, s))) sentences.push(s);
      }
    }

    const next: AcadexCard = { ...winner };
    const bi = builtIn.get(key);
    if (bi) {
      const biSentences = wordSentences(bi);
      if (bi.trueMeaningPair && biSentences.length >= 2) {
        // Adopt the curated order so the paraphrase pair stays aligned with sentences[0].
        const rest = sentences.filter((s) => !biSentences.some((b) => sameSentence(b, s)));
        sentences = [...biSentences, ...rest].slice(0, 4);
        next.trueMeaningPair = bi.trueMeaningPair;
        next.trueMeaningPairs = bi.trueMeaningPairs;
        next.decoys = bi.decoys;
      } else {
        for (const s of biSentences) {
          if (sentences.length < 4 && !sentences.some((x) => sameSentence(x, s))) sentences.push(s);
        }
        if (bi.trueMeaningPair && sentences[0] && sameSentence(sentences[0], biSentences[0] ?? '')) {
          next.trueMeaningPair = bi.trueMeaningPair;
        }
      }
      next.everyday = next.everyday ?? bi.everyday;
      next.pos = next.pos ?? bi.pos;
    }
    next.sentences = sentences;
    next.sentence = sentences[0] ?? next.sentence;
    if (group.some((c) => c.isUserMaterial)) next.isUserMaterial = true;

    if (
      !winner.sentences ||
      sentences.length !== winner.sentences.length ||
      sentences.some((s, i) => s !== winner.sentences![i]) ||
      next.everyday !== winner.everyday ||
      next.sentence !== winner.sentence
    ) {
      changed = true;
    }
    if (sentences.length > original.length) enriched++;
    out.push(next);
  }

  return { cards: out, merged, enriched, changed };
}

// ---------------------------------------------------------------------------
// Game payloads
// ---------------------------------------------------------------------------

export interface UpgradePayload {
  before: string;
  phrase: string;
  after: string;
  options: string[];
  correct: string;
}

export interface MeaningPayload {
  sentence: string;
  options: Array<{ text: string; isCorrect: boolean }>;
}

export interface RecallPayload {
  before: string;
  after: string;
  answer: string;
  clue: string;
  /** One entry per character of `answer`; revealed characters are true. */
  baseRevealed: boolean[];
  tiles: string[];
}

export type PlayItem =
  | { game: 'discovery'; card: AcademicCardContent; isRetry: false }
  | { game: 'upgrade'; card: WordContent; sentence: string; isRetry: boolean; payload: UpgradePayload }
  | { game: 'meaning'; card: WordContent; sentence: string; isRetry: boolean; payload: MeaningPayload }
  | { game: 'recall'; card: WordContent; sentence: string; isRetry: boolean; payload: RecallPayload }
  | { game: 'snap'; card: WordContent; sentence: string; isRetry: boolean; payload: ChunkSnapPuzzle };

function shuffle<T>(items: T[], rand: () => number): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function wordCount(sentence: string): number {
  return sentence.trim().split(/\s+/).length;
}

function capitalizeLike(model: string, text: string): string {
  return /^[A-Z]/.test(model) ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

/** Keeps "a"/"an" right when the everyday phrase starts with a different sound. */
function fixArticle(before: string, phrase: string): string {
  const m = /(^|[\s(])(a|an)(\s+)$/i.exec(before);
  if (!m) return before;
  const vowel = /^[aeiou]/i.test(phrase.trim());
  const art = vowel ? 'an' : 'a';
  const out = m[2][0] === 'A' ? art[0].toUpperCase() + art.slice(1) : art;
  return before.slice(0, m.index) + m[1] + out + m[3];
}

export function buildUpgradePayload(
  card: WordContent,
  sentence: string,
  _universe: WordContent[],
  rand: () => number
): UpgradePayload | null {
  const sIdx = wordSentences(card).findIndex((s) => sameSentence(s, sentence));
  const everyday = (sIdx >= 0 ? card.everydays?.[sIdx] : undefined) || card.everyday;
  if (!everyday) return null;
  const match = findTarget(sentence, card.targetChunk, true);
  if (!match) return null;

  // Only authored, same-form decoys are credible; no random universe picks.
  const picks = (card.decoys ?? [])
    .map((d) => d.trim().toLowerCase())
    .filter((d, i, arr) => d && d !== card.targetChunk.toLowerCase() && arr.indexOf(d) === i)
    .slice(0, 2);
  if (picks.length < 2) return null;

  const correct = card.targetChunk.toLowerCase();
  const options = shuffle([correct, ...picks], rand);
  return {
    before: fixArticle(sentence.slice(0, match.start), everyday),
    phrase: capitalizeLike(match.text, everyday),
    after: sentence.slice(match.end),
    options,
    correct,
  };
}

export function buildMeaningPayload(
  card: WordContent,
  sentence: string,
  rand: () => number
): MeaningPayload | null {
  const sents = wordSentences(card);
  const idx = sents.findIndex((s) => sameSentence(s, sentence));
  if (idx < 0) return null;
  const pair = card.trueMeaningPairs?.[idx] ?? (idx === 0 ? card.trueMeaningPair : undefined);
  if (!pair || !pair.correct || !pair.flippedLogic) return null;
  const options = shuffle(
    [
      { text: pair.correct, isCorrect: true },
      { text: pair.flippedLogic, isCorrect: false },
    ],
    rand
  );
  return { sentence, options };
}

export const RECALL_TILE_MAX = 14;

export function buildRecallPayload(
  card: WordContent,
  sentence: string,
  rand: () => number
): RecallPayload | null {
  const match = findTarget(sentence, card.targetChunk, false);
  if (!match || !card.l2Rephrase) return null;
  const answer = match.text.toLowerCase().replace(/\s+/g, ' ');
  const letters = answer.replace(/[^a-z]/g, '');
  if (letters.length < 3) return null;

  const chars = [...answer];
  // First letter of every word; last letter too for words of 5+ letters.
  const baseRevealed = chars.map((ch, i) => {
    if (!/[a-z]/.test(ch)) return true;
    const startOfWord = i === 0 || chars[i - 1] === ' ' || chars[i - 1] === '-';
    const endOfWord = i === chars.length - 1 || chars[i + 1] === ' ' || chars[i + 1] === '-';
    let wlen = 0;
    for (let j = i; j >= 0 && /[a-z']/.test(chars[j]); j--) wlen++;
    for (let j = i + 1; j < chars.length && /[a-z']/.test(chars[j]); j++) wlen++;
    return startOfWord || (endOfWord && wlen >= 5);
  });
  const alphabet = 'etaoinsrhldcumfpgwybvk';
  const decoys: string[] = [];
  for (const ch of shuffle([...alphabet], rand)) {
    if (decoys.length >= 3) break;
    if (!letters.includes(ch)) decoys.push(ch);
  }
  const needed = chars.filter((ch, i) => /[a-z]/.test(ch) && !baseRevealed[i]);
  return {
    before: sentence.slice(0, match.start),
    after: sentence.slice(match.end),
    answer,
    clue: card.l2Rephrase,
    baseRevealed,
    // Tiles only while the gap is small; otherwise typing only.
    tiles: needed.length <= RECALL_TILE_MAX ? shuffle([...needed, ...decoys], rand) : [],
  };
}

export function isRecallCorrect(input: string, answer: string): boolean {
  const norm = (t: string) => t.toLowerCase().replace(/[^a-z]/g, '');
  return norm(input) === norm(answer);
}

/** Positions revealed after `hints` "Reveal 1 letter" taps (left to right). */
export function recallRevealed(payload: RecallPayload, hints: number): boolean[] {
  const out = [...payload.baseRevealed];
  let left = hints;
  for (let i = 0; i < out.length && left > 0; i++) {
    if (!out[i]) {
      out[i] = true;
      left--;
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Grading + scheduling badge
// ---------------------------------------------------------------------------

export function gradeChoice(params: { correct: boolean; notSure?: boolean; elapsedMs: number }): Grade {
  if (!params.correct || params.notSure) return Rating.Again;
  return params.elapsedMs < 4000 ? Rating.Easy : Rating.Good;
}

export function gradeRecall(params: {
  correct: boolean;
  notSure?: boolean;
  hints: number;
  elapsedMs: number;
}): Grade {
  if (!params.correct || params.notSure) return Rating.Again;
  if (params.hints > 0) return Rating.Hard;
  return params.elapsedMs < 8000 ? Rating.Easy : Rating.Good;
}

export function gradeSnap(params: { correct: boolean; elapsedMs: number }): Grade {
  if (!params.correct) return Rating.Again;
  return params.elapsedMs < 10000 ? Rating.Easy : Rating.Good;
}

/**
 * Tiny scheduling badge computed from the UPDATED ts-fsrs card
 * (`scheduled_days` / `due`), e.g. `Retry soon`, `Back in 4d`, `Locked in · 12d`.
 */
export function scheduleBadge(saved: AcadexCard, grade: Grade, now = new Date()): string {
  if (grade === Rating.Again) return 'Retry soon';
  const days = saved.fsrs.scheduled_days;
  if (days >= 10) return `Locked in · ${days}d`;
  if (days >= 1) return `Back in ${days}d`;
  return `Back in ${formatInterval(now, saved.fsrs.due)}`;
}

export type VaultLabel = 'New' | 'Learning' | 'Review';

export function vaultLabel(card: AcadexCard): VaultLabel {
  if (card.fsrs.state === State.Review) return 'Review';
  if (card.fsrs.state === State.New) return 'New';
  return 'Learning';
}

export const MASTERED_DAYS = 21;

/** Memory Vault counts: words that have been practised at least once. */
export function vaultStats(cards: AcadexCard[]): {
  total: number;
  learning: number;
  mastered: number;
} {
  let learning = 0;
  let mastered = 0;
  for (const c of cards) {
    if (c.fsrs.reps === 0) continue;
    if (c.fsrs.state === State.Review && c.fsrs.scheduled_days >= MASTERED_DAYS) mastered++;
    else learning++;
  }
  return { total: learning + mastered, learning, mastered };
}

// ---------------------------------------------------------------------------
// Session: the single source of truth for dedup + retries
// ---------------------------------------------------------------------------

export interface RetryItem {
  card: WordContent;
  remainingGap: number;
}

export interface SessionState {
  sessionSeenWordIds: Set<string>;
  sessionSeenSentences: Set<string>;
  retryQueue: RetryItem[];
  recentGames: ActiveGame[];
  discoveryFlow: DiscoveryFlowState;
  usedDiscoveryIds: Set<string>;
  served: number;
}

export function createSession(): SessionState {
  return {
    sessionSeenWordIds: new Set(),
    sessionSeenSentences: new Set(),
    retryQueue: [],
    recentGames: [],
    discoveryFlow: { ...INITIAL_DISCOVERY_FLOW },
    usedDiscoveryIds: new Set(),
    served: 0,
  };
}

/** Ticks every queued retry one card closer; queues the answered word on a miss. */
export function advanceRetryQueue(
  session: SessionState,
  answered: WordContent,
  shouldRetryCard: boolean
): void {
  const key = wordKey(answered);
  const ticked = session.retryQueue
    .filter((r) => wordKey(r.card) !== key)
    .map((r) => ({ ...r, remainingGap: r.remainingGap - 1 }));
  session.retryQueue = shouldRetryCard
    ? [...ticked, { card: answered, remainingGap: RETRY_GAP }]
    : ticked;
}

/** Retry rule shared by every game: a miss, or a correct answer flagged as a guess. */
export function shouldRetry(grade: Grade, guessed = false): boolean {
  return grade === Rating.Again || guessed;
}

export interface PlayContext {
  deck: AcadexCard[];
  knownWords: Set<string>;
  userLevel: number;
  gameMode: GameMode;
  rand?: () => number;
  now?: Date;
}

function tryGame(
  card: WordContent,
  game: ActiveGame,
  session: SessionState,
  universe: WordContent[],
  rand: () => number,
  isRetry: boolean
): PlayItem | null {
  const sentence = currentSentence(card);
  if (!sentence) return null;
  if (!isRetry && session.sessionSeenSentences.has(normalizeSentenceText(sentence))) return null;
  switch (game) {
    case 'upgrade': {
      const payload = buildUpgradePayload(card, sentence, universe, rand);
      return payload ? { game, card, sentence, isRetry, payload } : null;
    }
    case 'meaning': {
      const payload = buildMeaningPayload(card, sentence, rand);
      return payload ? { game, card, sentence, isRetry, payload } : null;
    }
    case 'recall': {
      const payload = buildRecallPayload(card, sentence, rand);
      return payload ? { game, card, sentence, isRetry, payload } : null;
    }
    case 'snap': {
      if (wordCount(sentence) < 6) return null;
      return { game, card, sentence, isRetry, payload: buildChunkSnapPuzzle(sentence) };
    }
  }
}

function gameOrder(mode: GameMode, recent: ActiveGame[], rand: () => number): ActiveGame[] {
  if (mode !== 'mix') return [mode];
  const last = recent[recent.length - 1];
  const prev = recent[recent.length - 2];
  const blocked = last && last === prev ? last : null;
  const order: ActiveGame[] = [];
  let pool = GAME_WEIGHTS.filter((g) => g.game !== blocked);
  while (pool.length > 0) {
    const total = pool.reduce((s, g) => s + g.weight, 0);
    let roll = rand() * total;
    let chosen = pool[pool.length - 1];
    for (const g of pool) {
      roll -= g.weight;
      if (roll < 0) {
        chosen = g;
        break;
      }
    }
    order.push(chosen.game);
    pool = pool.filter((g) => g !== chosen);
  }
  if (blocked) order.push(blocked);
  return order;
}

function orderCandidates(
  params: {
    deck: AcadexCard[];
    builtIn: AcademicCardContent[];
    known: Set<string>;
    now: Date;
    rand: () => number;
    userLevel: number;
  },
  session: SessionState
): WordContent[] {
  const { deck, builtIn, known, now, rand, userLevel } = params;
  const unseen = (c: WordContent) => !session.sessionSeenWordIds.has(wordKey(c));
  const notKnown = (c: WordContent) => !known.has(c.targetLemma.toLowerCase());
  const deckKeys = new Set(deck.map((c) => wordKey(c)));
  const dist = (c: WordContent) => Math.abs((c.difficultyLevel ?? 6) - userLevel);

  const live = deck.filter((c) => unseen(c) && notKnown(c));
  const reviews = live
    .filter((c) => c.fsrs.reps > 0 && isCardDue(c, now))
    .sort((a, b) => a.fsrs.due.getTime() - b.fsrs.due.getTime());
  const userNew = live
    .filter((c) => c.fsrs.reps === 0 && c.isUserMaterial)
    .sort((a, b) => dist(a) - dist(b));
  const matching = userNew.filter((c) => dist(c) <= LEVEL_WINDOW);
  const otherUser = userNew.filter((c) => dist(c) > LEVEL_WINDOW);
  const otherDeckNew = live.filter((c) => c.fsrs.reps === 0 && !c.isUserMaterial);
  const fresh = builtIn
    .filter((c) => !deckKeys.has(wordKey(c)) && unseen(c) && notKnown(c))
    .map((c) => ({ c, score: dist(c) + rand() * 0.6 }))
    .sort((a, b) => a.score - b.score)
    .map((x) => x.c);

  // Seamless mix: user material that matches the level is prioritised (~65%)
  // but interleaved with the built-in feed instead of running as a block.
  const mixed: WordContent[] = [];
  let u = 0;
  let f = 0;
  while (u < matching.length || f < fresh.length) {
    const takeUser = u < matching.length && (f >= fresh.length || rand() < 0.65);
    mixed.push(takeUser ? matching[u++] : fresh[f++]);
  }
  return [...reviews, ...mixed, ...otherDeckNew, ...otherUser];
}

/**
 * Picks the next item for the unified feed and marks it served. Returns null
 * only when every eligible word has been served in this session.
 */
export function nextItem(session: SessionState, ctx: PlayContext): PlayItem | null {
  const rand = ctx.rand ?? Math.random;
  const now = ctx.now ?? new Date();
  const builtIn = getBuiltInWords();
  const universe: WordContent[] = [...ctx.deck, ...builtIn];

  const finish = (item: PlayItem): PlayItem => {
    session.sessionSeenWordIds.add(wordKey(item.card));
    session.sessionSeenSentences.add(normalizeSentenceText(item.card.sentence));
    if (item.game === 'discovery') {
      session.usedDiscoveryIds.add(item.card.id);
      session.discoveryFlow = advanceDiscoveryFlow(session.discoveryFlow, 'discovery');
    } else {
      session.sessionSeenSentences.add(normalizeSentenceText(item.sentence));
      session.recentGames = [...session.recentGames.slice(-5), item.game];
      session.discoveryFlow = advanceDiscoveryFlow(session.discoveryFlow, 'quiz');
    }
    session.served++;
    return item;
  };

  // 1. Explicit Retry (the only dedup exception), queued >= RETRY_GAP cards ago
  const dueRetry = session.retryQueue.find((r) => r.remainingGap <= 0);
  if (dueRetry) {
    session.retryQueue = session.retryQueue.filter((r) => r !== dueRetry);
    for (const game of gameOrder(ctx.gameMode, session.recentGames, rand)) {
      const item = tryGame(dueRetry.card, game, session, universe, rand, true);
      if (item) return finish(item);
    }
    // Nothing playable for this word in this mode: continue with the feed.
  }

  // 2. Rare Discovery breather (Mix only, never back-to-back, <= 2 per 10)
  if (
    shouldServeDiscovery({ gameMode: ctx.gameMode, flow: session.discoveryFlow, rand }) &&
    !session.retryQueue.some((r) => r.remainingGap <= 0)
  ) {
    const disc = pickDiscoveryCard(
      session.usedDiscoveryIds,
      rand,
      (c) =>
        session.sessionSeenSentences.has(normalizeSentenceText(c.sentence)) ||
        session.sessionSeenWordIds.has(wordKey(c))
    );
    if (disc) return finish({ game: 'discovery', card: disc, isRetry: false });
  }

  // 3. Unified adaptive feed: choose the game first, then the best eligible word
  const candidates = orderCandidates(
    { deck: ctx.deck, builtIn, known: ctx.knownWords, now, rand, userLevel: ctx.userLevel },
    session
  );
  for (const game of gameOrder(ctx.gameMode, session.recentGames, rand)) {
    for (const card of candidates) {
      const item = tryGame(card, game, session, universe, rand, false);
      if (item) return finish(item);
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Pure deck update used by the app for every answer (and tested directly)
// ---------------------------------------------------------------------------

/**
 * Applies ONE grade to the deck. Matches the word by id or lemma key. With
 * `overrideExistingCardId` (the "I guessed" regrade) the pre-grade snapshot in
 * `cardContent` is rescheduled instead of the already-saved card, so the word
 * ends with exactly one review and one final grade, never two stacked ones.
 */
export function applyAnswerToDeck(
  cards: AcadexCard[],
  params: { cardContent: AcademicCardContent; grade: Grade; overrideExistingCardId?: string },
  now = new Date()
): { savedCard: AcadexCard; nextCards: AcadexCard[] } {
  const { cardContent, grade, overrideExistingCardId } = params;
  const key = wordKey(cardContent);
  const idx = cards.findIndex((c) => c.id === cardContent.id || wordKey(c) === key);
  const existing = idx !== -1 ? cards[idx] : undefined;
  const baseCard = existing
    ? overrideExistingCardId && 'fsrs' in cardContent
      ? (cardContent as AcadexCard)
      : existing
    : initAcadexCard(cardContent, now);
  const savedCard = scheduleAcadexCard(baseCard, grade, now);
  const nextCards =
    idx !== -1 ? cards.map((c, i) => (i === idx ? savedCard : c)) : [...cards, savedCard];
  return { savedCard, nextCards };
}
