import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { Rating, State } from 'ts-fsrs';
import { WORD_BANK } from '../../data/wordBank';
import {
  DISCOVERY_MAX_PER_WINDOW,
  INITIAL_DISCOVERY_FLOW,
  advanceDiscoveryFlow,
  pickDiscoveryCard,
  shouldServeDiscovery,
  type DiscoveryFlowState,
} from '../discovery';
import { convertPackEntries, normalizeSentenceText } from '../adaptiveEngine';
import { initAcadexCard, scheduleAcadexCard } from '../fsrsService';
import { parseWordItems } from '../llmClient';
import {
  RETRY_GAP,
  advanceRetryQueue,
  applyAnswerToDeck,
  buildMeaningPayload,
  buildRecallPayload,
  buildUpgradePayload,
  createSession,
  currentSentence,
  currentSentenceIndex,
  findTarget,
  gradeChoice,
  gradeRecall,
  migrateToWordCentric,
  nextItem,
  recallRevealed,
  scheduleBadge,
  shouldRetry,
  vaultLabel,
  vaultStats,
  wordKey,
  type PlayItem,
} from '../wordEngine';
import type { AcadexCard } from '../../types';

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('Phase 7: curated word bank integrity', () => {
  it('every word has 3 sentences with the target in the same form, an everyday phrase and a pair', () => {
    expect(WORD_BANK.length).toBeGreaterThanOrEqual(40);
    for (const w of WORD_BANK) {
      expect(w.sentences, w.targetChunk).toHaveLength(3);
      expect(w.sentence).toBe(w.sentences![0]);
      for (const s of w.sentences!) {
        expect(findTarget(s, w.targetChunk, true), `${w.targetChunk} in "${s}"`).not.toBeNull();
      }
      expect(w.everyday, w.targetChunk).toBeTruthy();
      expect(w.trueMeaningPair?.correct).toBeTruthy();
      expect(w.trueMeaningPair?.flippedLogic).toBeTruthy();
      expect(w.difficultyLevel).toBeGreaterThanOrEqual(1);
      expect(w.difficultyLevel).toBeLessThanOrEqual(10);
    }
    expect(new Set(WORD_BANK.map(wordKey)).size).toBe(WORD_BANK.length);
  });
});

describe('Phase 7: unified session dedup', () => {
  it('serves 30 cards with 0 duplicate words or sentences (retries spaced >= 4 excepted)', () => {
    let totalRetries = 0;
    for (let run = 0; run < 25; run++) {
      const rand = seeded(run + 1);
      const session = createSession();
      const deck: AcadexCard[] = [];
      const served: Array<{ item: PlayItem; idx: number }> = [];
      for (let i = 0; i < 30; i++) {
        const item = nextItem(session, { deck, knownWords: new Set(), userLevel: 6, gameMode: 'mix', rand });
        expect(item, `run ${run} card ${i}`).not.toBeNull();
        served.push({ item: item!, idx: i });
        if (item!.game === 'discovery') continue;
        // Simulate a miss on every 4th graded card so retries really occur.
        const miss = i % 4 === 1;
        advanceRetryQueue(
          session,
          'fsrs' in item!.card ? item!.card : scheduleAcadexCard(initAcadexCard(item!.card), Rating.Again),
          miss && !item!.isRetry
        );
      }
      const words = new Map<string, number>();
      const sentences = new Map<string, number>();
      for (const { item, idx } of served) {
        const wk = wordKey(item.card);
        const sk = normalizeSentenceText(item.game === 'discovery' ? item.card.sentence : item.sentence);
        if (item.isRetry) {
          const first = words.get(wk);
          expect(first, 'retry must follow an earlier miss').toBeDefined();
          // at least RETRY_GAP intervening served cards between the miss and its retry
          expect(idx - first! - 1).toBeGreaterThanOrEqual(RETRY_GAP);
          totalRetries++;
          if ((item.card.sentences?.length ?? 1) > 1) {
            const firstSentence = [...sentences.entries()].find(([, i]) => i === first)![0];
            expect(sk, 'retry rotates to another sentence').not.toBe(firstSentence);
          }
          continue;
        }
        expect(words.has(wk), `duplicate word ${wk} (run ${run})`).toBe(false);
        expect(sentences.has(sk), `duplicate sentence (run ${run})`).toBe(false);
        words.set(wk, idx);
        sentences.set(sk, idx);
      }
    }
      expect(totalRetries).toBeGreaterThan(10);
  });

  it('single-game filters only produce that game', () => {
    for (const game of ['upgrade', 'meaning', 'recall', 'snap'] as const) {
      const session = createSession();
      for (let i = 0; i < 8; i++) {
        const item = nextItem(session, { deck: [], knownWords: new Set(), userLevel: 6, gameMode: game, rand: seeded(i + 3) });
        expect(item?.game).toBe(game);
      }
    }
  });

  it('prioritises user material inside the level window, mixed with built-in words', () => {
    const mine = WORD_BANK.slice(0, 2).map((w, i) =>
      initAcadexCard({ ...w, id: `mine-${i}`, isUserMaterial: true, difficultyLevel: 6 })
    );
    // Unique lemmas so they are not built-in duplicates
    mine[0].targetLemma = mine[0].targetChunk = mine[0].targetChunk;
    const session = createSession();
    const firstWords: string[] = [];
    for (let i = 0; i < 6; i++) {
      const item = nextItem(session, { deck: mine, knownWords: new Set(), userLevel: 6, gameMode: 'mix', rand: seeded(9 + i) });
      if (item && item.game !== 'discovery') firstWords.push(wordKey(item.card));
    }
    const mineKeys = mine.map(wordKey);
    expect(firstWords.some((k) => mineKeys.includes(k))).toBe(true);
  });
});

describe('Phase 7: word-centric FSRS', () => {
  it('rotates sentences[0..2] with reps and computes a real scheduled_days', () => {
    const word = WORD_BANK.find((w) => w.trueMeaningPair)!;
    let card = initAcadexCard(word);
    const seen: number[] = [];
    let t = new Date('2026-01-01T09:00:00Z');
    for (let i = 0; i < 6; i++) {
      seen.push(currentSentenceIndex(card));
      expect(currentSentence(card)).toBe(word.sentences![currentSentenceIndex(card)]);
      card = scheduleAcadexCard(card, Rating.Good, t);
      t = new Date(card.fsrs.due.getTime() + 1000);
    }
    expect(seen).toEqual([0, 1, 2, 0, 1, 2]);
    expect(card.fsrs.reps).toBe(6);
    expect(card.fsrs.scheduled_days).toBeGreaterThanOrEqual(1);
    expect(card.fsrs.state).toBe(State.Review);
  });

  it('badge text comes from scheduled_days / due', () => {
    const base = initAcadexCard(WORD_BANK[0], new Date('2026-01-01T09:00:00Z'));
    const again = scheduleAcadexCard(base, Rating.Again, new Date('2026-01-01T09:00:00Z'));
    expect(scheduleBadge(again, Rating.Again, new Date('2026-01-01T09:00:00Z'))).toBe('Retry soon');
    const mk = (days: number): AcadexCard => ({
      ...base,
      fsrs: { ...base.fsrs, scheduled_days: days, due: new Date(Date.now() + days * 86400000) },
    });
    expect(scheduleBadge(mk(4), Rating.Good)).toBe('Back in 4d');
    expect(scheduleBadge(mk(1), Rating.Good)).toBe('Back in 1d');
    expect(scheduleBadge(mk(12), Rating.Easy)).toBe('Locked in · 12d');
    expect(scheduleBadge(mk(0), Rating.Good)).toMatch(/^Back in /);
  });

  it('grading rules: hints are Hard, wrong or Not sure is Again, guessed answers retry', () => {
    expect(gradeChoice({ correct: true, elapsedMs: 1000 })).toBe(Rating.Easy);
    expect(gradeChoice({ correct: true, elapsedMs: 9000 })).toBe(Rating.Good);
    expect(gradeChoice({ correct: false, elapsedMs: 100 })).toBe(Rating.Again);
    expect(gradeChoice({ correct: true, notSure: true, elapsedMs: 100 })).toBe(Rating.Again);
    expect(gradeRecall({ correct: true, hints: 1, elapsedMs: 100 })).toBe(Rating.Hard);
    expect(gradeRecall({ correct: true, hints: 0, elapsedMs: 100 })).toBe(Rating.Easy);
    expect(shouldRetry(Rating.Again)).toBe(true);
    expect(shouldRetry(Rating.Good, true)).toBe(true);
    expect(shouldRetry(Rating.Good)).toBe(false);
  });

  it('vault stats ignore unpractised words and count mastered at 21+ days', () => {
    const fresh = initAcadexCard(WORD_BANK[0]);
    const learning = scheduleAcadexCard(initAcadexCard(WORD_BANK[1]), Rating.Good);
    const mastered: AcadexCard = {
      ...initAcadexCard(WORD_BANK[2]),
      fsrs: { ...fresh.fsrs, reps: 5, state: State.Review, scheduled_days: 30 },
    };
    expect(vaultStats([fresh, learning, mastered])).toEqual({ total: 2, learning: 1, mastered: 1 });
    expect(vaultLabel(fresh)).toBe('New');
    expect(vaultLabel(mastered)).toBe('Review');
  });
});

describe('Phase 7: all four mechanics produce valid payloads', () => {
  const word = WORD_BANK.find((w) => w.trueMeaningPair && w.everyday)!;
  const universe = WORD_BANK;

  it('Upgrade: everyday phrase swapped in, 3 tiles incl. the answer', () => {
    const p = buildUpgradePayload(word, word.sentence, universe, seeded(5))!;
    expect(p).not.toBeNull();
    expect(p.options).toHaveLength(3);
    expect(new Set(p.options).size).toBe(3);
    expect(p.options).toContain(p.correct);
    expect(p.before + p.phrase + p.after).not.toContain(word.targetChunk);
  });

  it('True Meaning: exactly one keeps the logic, and the pair follows the rotating sentence', () => {
    for (const w of WORD_BANK) {
      for (let i = 0; i < 3; i++) {
        const p = buildMeaningPayload(w, w.sentences![i], seeded(1))!;
        expect(p, `${w.targetChunk} sentence ${i}`).not.toBeNull();
        expect(p.sentence).toBe(w.sentences![i]);
        expect(p.options).toHaveLength(2);
        expect(p.options.filter((o) => o.isCorrect)).toHaveLength(1);
        const correct = p.options.find((o) => o.isCorrect)!.text;
        expect(correct).toBe(w.trueMeaningPairs![i].correct);
      }
    }
  });

  it('True Meaning is served on reps 2 and 3 of a word, with its own pair', () => {
    let card: AcadexCard = initAcadexCard(word);
    const seen: string[] = [];
    for (let rep = 0; rep < 3; rep++) {
      const s = currentSentence(card);
      const p = buildMeaningPayload(card, s, seeded(rep + 1));
      expect(p, `rep ${rep + 1}`).not.toBeNull();
      seen.push(p!.options.find((o) => o.isCorrect)!.text);
      card = scheduleAcadexCard(card, Rating.Good);
    }
    expect(new Set(seen).size).toBe(3);
  });

  it('Upgrade pre-answer prompt never contains the target, decoys are authored and distinct', () => {
    let checked = 0;
    for (const w of WORD_BANK) {
      for (const s of w.sentences!) {
        const p = buildUpgradePayload(w, s, WORD_BANK, seeded(7));
        expect(p, `${w.targetChunk}: ${s}`).not.toBeNull();
        const pre = (p!.before + p!.phrase + p!.after).toLowerCase();
        const stem = w.targetChunk.toLowerCase();
        expect(pre, `${stem} leaks`).not.toContain(stem);
        expect(p!.options).toHaveLength(3);
        expect(new Set(p!.options).size).toBe(3);
        for (const o of p!.options) {
          if (o !== p!.correct) expect(w.decoys).toContain(o);
        }
        checked++;
      }
    }
    expect(checked).toBe(WORD_BANK.length * 3);
  });

  it('Upgrade is not offered for a word without authored decoys', () => {
    const bare = { ...word, decoys: undefined };
    expect(buildUpgradePayload(bare, bare.sentence, WORD_BANK, seeded(1))).toBeNull();
  });

  it('Recall handles long words and multi-word chunks (no 13-letter cap)', () => {
    const long = { ...word, targetChunk: 'notwithstanding', targetLemma: 'notwithstanding', l2Rephrase: 'despite' };
    const pl = buildRecallPayload(long, 'The flight left on time, notwithstanding the storm.', seeded(2))!;
    expect(pl).not.toBeNull();
    expect(pl.answer).toBe('notwithstanding');
    expect(pl.baseRevealed[0]).toBe(true);
    expect(pl.baseRevealed[pl.answer.length - 1]).toBe(true);
    // 15 letters, 2 revealed, 13 missing: tiles allowed
    expect(pl.tiles.length).toBeGreaterThan(0);
    const chunk = { ...word, targetChunk: 'on the grounds that', targetLemma: 'on the grounds that', l2Rephrase: 'because' };
    const pc = buildRecallPayload(chunk, 'The request was rejected on the grounds that it was incomplete.', seeded(2))!;
    expect(pc).not.toBeNull();
    // first letter of every word is revealed
    const starts = [...pc.answer].map((_, i) => i).filter((i) => i === 0 || pc.answer[i - 1] === ' ');
    for (const i of starts) expect(pc.baseRevealed[i]).toBe(true);
    // 'grounds' (7 letters) also shows its last letter
    expect(pc.baseRevealed[pc.answer.indexOf('grounds') + 6]).toBe(true);
    const huge = { ...word, targetChunk: 'a very long academic expression', targetLemma: 'a very long academic expression' };
    const ph = buildRecallPayload(huge, 'It is a very long academic expression indeed.', seeded(2))!;
    expect(ph).not.toBeNull();
    expect(ph.tiles).toHaveLength(0); // too many gaps: typing only
  });

  it('every curated word is Recall-eligible on all three sentences', () => {
    for (const w of WORD_BANK) {
      for (const s of w.sentences!) {
        expect(buildRecallPayload(w, s, seeded(3)), `${w.targetChunk}: ${s}`).not.toBeNull();
      }
    }
  });

  it('"I guessed": one review, one final Hard grade, retry carries the final saved card', () => {
    const base = initAcadexCard(word);
    const first = applyAnswerToDeck([base], { cardContent: base, grade: Rating.Easy });
    const pre = base; // snapshot before the answer
    const regrade = applyAnswerToDeck(first.nextCards, {
      cardContent: pre,
      grade: Rating.Hard,
      overrideExistingCardId: pre.id,
    });
    expect(first.savedCard.fsrs.reps).toBe(1);
    expect(regrade.nextCards).toHaveLength(1);
    expect(regrade.savedCard.fsrs.reps).toBe(1); // not 2: replaced, not stacked
    const expected = scheduleAcadexCard(pre, Rating.Hard);
    expect(regrade.savedCard.fsrs.scheduled_days).toBe(expected.fsrs.scheduled_days);
    expect(regrade.savedCard.fsrs.due.getTime()).toBeGreaterThan(0);
    expect(regrade.nextCards[0]).toBe(regrade.savedCard);
    // the retry queue holds the FINAL saved card
    const session = createSession();
    advanceRetryQueue(session, regrade.savedCard, shouldRetry(Rating.Hard, true));
    expect(session.retryQueue.length).toBe(1);
    expect(session.retryQueue[0].card).toBe(regrade.savedCard);
  });

  it('applyAnswerToDeck adds an unseen word and matches by lemma key', () => {
    const r = applyAnswerToDeck([], { cardContent: word, grade: Rating.Good });
    expect(r.nextCards).toHaveLength(1);
    const again = applyAnswerToDeck(r.nextCards, { cardContent: { ...word, id: 'other-id' }, grade: Rating.Good });
    expect(again.nextCards).toHaveLength(1);
    expect(again.savedCard.fsrs.reps).toBe(2);
  });

  it('Recall: masked word, plain clue, first/last-letter scaffold, tiles, left-to-right hints', () => {
    const w = WORD_BANK.find((x) => x.targetChunk.length >= 8 && !x.targetChunk.includes(' '))!;
    const p = buildRecallPayload(w, w.sentence, seeded(2))!;
    expect(p.clue).toBe(w.l2Rephrase);
    expect(p.baseRevealed[0]).toBe(true);
    expect(p.baseRevealed[p.answer.length - 1]).toBe(true);
    expect(p.tiles.length).toBe(p.baseRevealed.filter((r) => !r).length + 3);
    const h1 = recallRevealed(p, 1);
    expect(h1.filter(Boolean).length).toBe(p.baseRevealed.filter(Boolean).length + 1);
    const firstHidden = p.baseRevealed.indexOf(false);
    expect(h1[firstHidden]).toBe(true);
  });

  it('Snap: 4-chunk puzzle from any rotated sentence', () => {
    const session = createSession();
    const item = nextItem(session, { deck: [], knownWords: new Set(), userLevel: 6, gameMode: 'snap', rand: seeded(4) })!;
    expect(item.game).toBe('snap');
    if (item.game === 'snap') {
      expect(item.payload.orderedChunks.length).toBeGreaterThanOrEqual(2);
      expect(item.payload.shuffledOptions).toHaveLength(item.payload.orderedChunks.length);
    }
  });
});

describe('Phase 7: migration to word-centric cards', () => {
  const old = (id: string, sentence: string, lemma: string, reps: number, last?: string): AcadexCard => {
    const base = initAcadexCard({
      id,
      kind: 'chunk',
      sentence,
      targetChunk: lemma,
      targetLemma: lemma,
      l2Rephrase: 'x',
      l1Translation: 'y',
      isUserMaterial: id.startsWith('u'),
      difficultyLevel: 6,
    });
    return {
      ...base,
      fsrs: { ...base.fsrs, reps, stability: reps * 3, last_review: last ? new Date(last) : undefined },
    };
  };

  it('dedupes by word, keeps FSRS of the most-reviewed card, unions sentences, never drops state', () => {
    const cards = [
      old('a1', 'We must mitigate the risk early.', 'mitigate', 2, '2026-01-02'),
      old('u2', 'Filters mitigate noise in the signal.', 'mitigate', 5, '2026-01-03'),
      old('a3', 'Plain unrelated sentence about zebras here.', 'zebrafish', 1),
    ];
    const r = migrateToWordCentric(cards);
    expect(r.cards).toHaveLength(2);
    expect(r.merged).toBe(1);
    const m = r.cards.find((c) => c.targetLemma === 'mitigate')!;
    expect(m.fsrs.reps).toBe(5);
    expect(m.fsrs.stability).toBe(15);
    expect(m.isUserMaterial).toBe(true);
    expect(m.sentences!.length).toBeGreaterThanOrEqual(2);
    expect(m.sentence).toBe(m.sentences![0]);
    expect(r.cards.find((c) => c.targetLemma === 'zebrafish')!.fsrs.reps).toBe(1);
  });

  it('is idempotent and pure', () => {
    const cards = [old('a1', 'We must mitigate the risk early.', 'mitigate', 2, '2026-01-02')];
    const before = JSON.stringify(cards);
    const once = migrateToWordCentric(cards);
    expect(JSON.stringify(cards)).toBe(before);
    const twice = migrateToWordCentric(once.cards);
    expect(twice.changed).toBe(false);
    expect(JSON.stringify(twice.cards)).toBe(JSON.stringify(once.cards));
  });

  it('adopts curated sentences and pair from the word bank when the word matches', () => {
    const w = WORD_BANK.find((x) => x.trueMeaningPair)!;
    const r = migrateToWordCentric([old('a1', w.sentence, w.targetLemma, 3, '2026-01-02')]);
    expect(r.cards[0].sentences!.length).toBeGreaterThanOrEqual(3);
    expect(r.cards[0].trueMeaningPair).toEqual(w.trueMeaningPair);
    expect(r.cards[0].fsrs.reps).toBe(3);
  });
});

describe('Phase 7: LLM JSON validation', () => {
  const good = {
    word: 'mitigate',
    difficulty: 7.4,
    sentences: ['We mitigate risk.', 'Rules mitigate harm.', 'Shade can mitigate heat.'],
    plainMeaning: 'to make less severe; ease',
    trueMeaningPair: { correct: 'We reduce risk.', flippedLogic: 'We increase risk.' },
    hebrew: 'להקל',
    everyday: 'make less bad',
  };
  it('accepts a valid item, clamps difficulty and keeps the optional everyday', () => {
    const out = parseWordItems([good]);
    expect(out).toHaveLength(1);
    expect(out[0].difficulty).toBe(7);
    expect(out[0].everyday).toBe('make less bad');
  });
  it('keeps per-sentence pairs and decoys only when complete and aligned', () => {
    const pairs = [0, 1, 2].map((i) => ({ correct: `ok ${i}`, flippedLogic: `flip ${i}` }));
    const rich = parseWordItems([{ ...good, trueMeaningPairs: pairs, decoys: ['Predict', 'celebrate', 'mitigate'] }]);
    expect(rich[0].trueMeaningPairs).toHaveLength(3);
    expect(rich[0].decoys).toEqual(['predict', 'celebrate']);
    const partial = parseWordItems([{ ...good, trueMeaningPairs: [pairs[0], { correct: 'x' }, pairs[2]], decoys: ['one'] }]);
    expect(partial[0].trueMeaningPairs).toBeUndefined();
    expect(partial[0].decoys).toBeUndefined();
  });
  it('drops items missing sentences, pair, or the word inside a sentence; dedupes', () => {
    const bad1 = { ...good, word: 'alpha', sentences: ['one alpha.', 'two.'] };
    const bad2 = { ...good, word: 'beta', trueMeaningPair: { correct: 'x' } };
    const bad3 = { ...good, word: 'gamma', sentences: ['gamma a.', 'gamma b.', 'nothing here.'] };
    expect(parseWordItems([bad1, bad2, bad3, good, good])).toHaveLength(1);
    expect(parseWordItems({ items: [good] })).toHaveLength(1);
    expect(parseWordItems('nope')).toEqual([]);
  });
});

describe('Phase 7: Discovery guardrails', () => {
  it('Mix-only, ~10%, no back-to-back, cap per window, picker skips seen content', () => {
    const after: DiscoveryFlowState = { ...INITIAL_DISCOVERY_FLOW, lastWasDiscovery: true };
    expect(shouldServeDiscovery({ gameMode: 'mix', flow: after, rand: () => 0 })).toBe(false);
    expect(shouldServeDiscovery({ gameMode: 'mix', flow: INITIAL_DISCOVERY_FLOW, rand: () => 0.05 })).toBe(true);
    expect(shouldServeDiscovery({ gameMode: 'mix', flow: INITIAL_DISCOVERY_FLOW, rand: () => 0.2 })).toBe(false);
    expect(shouldServeDiscovery({ gameMode: 'recall', flow: INITIAL_DISCOVERY_FLOW, rand: () => 0 })).toBe(false);
    const first = pickDiscoveryCard(new Set(), () => 0)!;
    expect(pickDiscoveryCard(new Set([first.id]), () => 0)?.id).not.toBe(first.id);
    for (let run = 0; run < 40; run++) {
      let flow: DiscoveryFlowState = INITIAL_DISCOVERY_FLOW;
      const flags: boolean[] = [];
      for (let i = 0; i < 60; i++) {
        const serve = shouldServeDiscovery({ gameMode: 'mix', flow, rand: Math.random });
        flags.push(serve);
        flow = advanceDiscoveryFlow(flow, serve ? 'discovery' : 'quiz');
        if (serve && i > 0) expect(flags[i - 1]).toBe(false);
        expect(flags.slice(Math.max(0, i - 9), i + 1).filter(Boolean).length).toBeLessThanOrEqual(DISCOVERY_MAX_PER_WINDOW);
      }
    }
  });
});

describe('Phase 7: extraction source check and offline pack compatibility', () => {
  const item = {
    word: 'mitigate',
    difficulty: 7,
    sentences: ['Filters mitigate noise in the signal.', 'Rules mitigate harm.', 'Shade can mitigate heat.'],
    plainMeaning: 'to make less severe; ease',
    trueMeaningPair: { correct: 'Filters reduce noise.', flippedLogic: 'Filters add noise.' },
    hebrew: 'להקל',
  };
  it('requires sentences[0] to be verbatim from the learner text', () => {
    const text = 'Intro. Filters mitigate  noise in the signal! Other text.';
    expect(parseWordItems([item], text)).toHaveLength(1);
    expect(parseWordItems([item], 'A totally different passage about birds.')).toHaveLength(0);
    expect(parseWordItems([item])).toHaveLength(1);
  });

  it('loads new-schema and legacy packs; both yield playable words', () => {
    const cards = convertPackEntries([
      {
        word: 'alleviate',
        difficulty: 7,
        sentences: ['Drugs alleviate pain.', 'Rest can alleviate stress.', 'Aid will alleviate hunger.'],
        plainMeaning: 'make less severe; ease',
        trueMeaningPair: { correct: 'Drugs reduce pain.', flippedLogic: 'Drugs cause pain.' },
        hebrew: 'להקל',
      },
      {
        lemma: 'curtail',
        level: 6,
        chillSentence: 'They had to curtail the trip.',
        sharpSentence: 'Regulators curtail excessive risk taking.',
        l2Rephrase: 'cut short',
        synonymDistractors: ['extend', 'repeat'],
        l1Hebrew: 'לקצץ',
      },
    ] as never);
    expect(cards).toHaveLength(2);
    const neu = cards.find((c) => c.targetLemma === 'alleviate')!;
    expect(neu.sentences).toHaveLength(3);
    expect(neu.trueMeaningPair).toBeDefined();
    const legacy = cards.find((c) => c.targetLemma === 'curtail')!;
    expect(legacy.sentences!.length).toBe(2);
    expect(buildRecallPayload(legacy, legacy.sentence, seeded(1))).not.toBeNull();
    expect(buildMeaningPayload(legacy, legacy.sentence, seeded(1))).toBeNull();
  });
});

describe('Phase 7: per-sentence everyday phrases', () => {
  it('uses everydays[i] for the sentence being served, falling back to everyday', () => {
    const card = {
      ...WORD_BANK[0], targetChunk: 'dismiss', targetLemma: 'dismiss', everyday: 'brush aside',
      sentences: ['Critics dismiss the idea.', 'The judge will dismiss the case.', 'Plain dismiss here.'],
      everydays: ['brush aside', 'throw out', ''], decoys: ['x', 'y'],
    };
    expect(buildUpgradePayload(card, card.sentences[0], [], seeded(1))!.phrase).toBe('brush aside');
    expect(buildUpgradePayload(card, card.sentences[1], [], seeded(1))!.phrase).toBe('throw out');
    expect(buildUpgradePayload(card, card.sentences[2], [], seeded(1))!.phrase).toBe('brush aside');
  });
});

describe('Phase 7: Upgrade article agreement', () => {
  it('switches a/an to match the everyday phrase', () => {
    const card = { ...WORD_BANK[0], targetChunk: 'arbitrary', targetLemma: 'arbitrary', everyday: 'random', decoys: ['x', 'y'] };
    const p = buildUpgradePayload(card, 'It was an arbitrary decision.', [], seeded(1))!;
    expect(p.before).toBe('It was a ');
    const q = buildUpgradePayload({ ...card, everyday: 'easy to see' }, 'It was a arbitrary decision.', [], seeded(1))!;
    expect(q.before).toBe('It was an ');
  });
});

describe('Phase 7: public packs migrated to the new schema', () => {
  const entries = [4, 5, 6, 7, 8, 9, 10].flatMap(
    (l) => JSON.parse(readFileSync(`public/packs/level-${l}.json`, 'utf8')) as Array<Record<string, unknown>>
  );
  const migrated = entries.filter((e) => 'word' in e);
  it('reports migrated vs legacy counts (legacy remain playable as Recall and Snap)', () => {
    expect(migrated.length).toBeGreaterThanOrEqual(1761);
    expect(entries.length).toBe(1761);
  });
  it('every migrated entry has 3 sentences with the target, 3 aligned pairs, 2 decoys, and a leak-free Upgrade', () => {
    const words = convertPackEntries(migrated as never);
    expect(words).toHaveLength(migrated.length);
    for (const w of words) {
      expect(w.sentences, w.targetChunk).toHaveLength(3);
      expect(w.trueMeaningPairs, w.targetChunk).toHaveLength(3);
      expect(w.decoys, w.targetChunk).toHaveLength(2);
      for (let i = 0; i < 3; i++) {
        const s = w.sentences![i];
        expect(findTarget(s, w.targetChunk, true), `${w.targetChunk}: ${s}`).not.toBeNull();
        const m = buildMeaningPayload(w, s, seeded(1));
        expect(m, `${w.targetChunk} meaning ${i}`).not.toBeNull();
        const u = buildUpgradePayload(w, s, [], seeded(2));
        expect(u, `${w.targetChunk} upgrade ${i}`).not.toBeNull();
        expect((u!.before + u!.phrase + u!.after).toLowerCase()).not.toContain(w.targetChunk.toLowerCase());
        // Recall needs at least 3 letters (engine rule), so 2-letter words are served by the other games.
        if (w.targetChunk.replace(/[^a-z]/gi, '').length >= 3) {
          expect(buildRecallPayload(w, s, seeded(3)), `${w.targetChunk} recall ${i}`).not.toBeNull();
        }
      }
    }
  });
});
