import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Bookmark, Flame, RotateCcw, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { Rating, type Grade } from 'ts-fsrs';
import { isChunkSnapCorrect } from '../engine/chunkSnap';
import { initAcadexCard } from '../engine/fsrsService';
import {
  advanceRetryQueue,
  createSession,
  gradeChoice,
  gradeRecall,
  gradeSnap,
  isRecallCorrect,
  nextItem,
  recallRevealed,
  scheduleBadge,
  shouldRetry,
  type PlayItem,
  type RecallPayload,
  type SessionState,
  type WordContent,
} from '../engine/wordEngine';
import {
  playMissThud,
  playSprintComplete,
  playSuccessChime,
  playTapTick,
} from '../engine/soundService';
import { useSpeechSynthesis } from '../engine/ttsService';
import type {
  AcademicCardContent,
  AcadexCard,
  AcadexSettings,
  AdaptiveState,
  GameMode,
} from '../types';

interface PlayViewProps {
  cards: AcadexCard[];
  knownWords: Set<string>;
  adaptive: AdaptiveState;
  settings: AcadexSettings;
  levelShiftToast: string | null;
  initialMode: GameMode;
  onExit: () => void;
  onSaveDiscovery: (card: AcademicCardContent) => void;
  onToggleSound: () => void;
  onRecordAnswer: (params: {
    cardContent: AcademicCardContent;
    grade: Grade;
    wasCorrect: boolean;
    xpGain?: number;
    overrideExistingCardId?: string;
  }) => AcadexCard;
  onGoToIngest: () => void;
}

const MILESTONE_EVERY = 10;
const AUTO_ADVANCE_MS = 2500;

const GAME_LABEL: Record<string, string> = {
  upgrade: 'Upgrade',
  meaning: 'True Meaning',
  recall: '1-Word Recall',
  snap: 'Chunk Snap',
  discovery: 'Discovery',
};

const GAME_ACCENT: Record<string, string> = {
  upgrade: 'mood-sharp',
  meaning: 'mood-my_material',
  recall: 'mood-chill',
  snap: 'mood-sharp',
  discovery: 'accent-discovery',
};

interface Result {
  grade: Grade;
  correct: boolean;
  guessed: boolean;
  badge: string;
  /** Card as it was before this answer, for the "I guessed" regrade. */
  preGrade: AcadexCard;
  /** Card after grading: carries the new reps, so a Retry rotates to the next sentence. */
  saved: AcadexCard;
  /** Choice made (upgrade tile / meaning text), for highlighting. */
  chosen?: string;
}

function SparkleBurst({ burstKey }: { burstKey: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const angle = (i / 14) * Math.PI * 2 + Math.random() * 0.5;
        const dist = 40 + Math.random() * 50;
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          size: 3 + Math.random() * 4,
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [burstKey]
  );
  if (burstKey === 0) return null;
  return (
    <div key={burstKey} className="pointer-events-none absolute top-1/2 left-1/2 z-30">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          animate={{ opacity: 0, x: p.x, y: p.y, scale: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="absolute rounded-full"
          style={{ width: p.size, height: p.size, backgroundColor: 'var(--accent)' }}
        />
      ))}
    </div>
  );
}

function Highlight({ text }: { text: string }) {
  return (
    <mark
      style={{
        backgroundColor: 'var(--accent-tint)',
        color: 'var(--accent)',
        borderBottom: '1px solid var(--accent-border)',
      }}
      className="rounded-sm px-1 py-0.5 font-medium"
    >
      {text}
    </mark>
  );
}

const OPT_BASE =
  'min-h-12 w-full rounded-xl border px-3 py-2.5 text-left text-[15px] transition active:scale-[0.98]';

function optionStyle(state: 'idle' | 'correct' | 'chosen-wrong' | 'dim'): React.CSSProperties {
  switch (state) {
    case 'correct':
      return {
        borderColor: 'var(--success)',
        backgroundColor: 'rgba(16, 185, 129, 0.12)',
        color: 'var(--success)',
      };
    case 'chosen-wrong':
      return {
        borderColor: 'var(--border-strong)',
        backgroundColor: 'var(--bg-inset)',
        color: 'var(--text-muted)',
      };
    case 'dim':
      return {
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-inset)',
        color: 'var(--text-muted)',
        opacity: 0.5,
      };
    default:
      return {
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-inset)',
        color: 'var(--text-primary)',
      };
  }
}

export function PlayView({
  cards,
  knownWords,
  adaptive,
  settings,
  levelShiftToast,
  initialMode,
  onExit,
  onSaveDiscovery,
  onToggleSound,
  onRecordAnswer,
  onGoToIngest,
}: PlayViewProps) {
  const sessionRef = useRef<SessionState>(createSession());
  const cardsRef = useRef(cards);
  cardsRef.current = cards;
  const adaptiveRef = useRef(adaptive);
  adaptiveRef.current = adaptive;

  const [item, setItem] = useState<PlayItem | null>(null);
  const [started, setStarted] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [words, setWords] = useState<string[]>([]);
  const [milestone, setMilestone] = useState<string | null>(null);
  const [showL1, setShowL1] = useState(false);

  // Snap
  const [snapPlaced, setSnapPlaced] = useState<number[]>([]);
  // Recall
  const [entry, setEntry] = useState('');
  const [hints, setHints] = useState(0);
  const [usedTiles, setUsedTiles] = useState<number[]>([]);

  const shownAtRef = useRef(Date.now());
  const timerRef = useRef<number | null>(null);
  const startXpRef = useRef(adaptive.xp);
  const startLevelRef = useRef(adaptive.userLevel);
  const { isSpeaking, showIosHint, speak, stop } = useSpeechSynthesis();
  const sound = settings.soundEnabled;

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const resetCardState = () => {
    setResult(null);
    setSnapPlaced([]);
    setEntry('');
    setHints(0);
    setUsedTiles([]);
    setShowL1(false);
    shownAtRef.current = Date.now();
  };

  const pick = () => {
    const next = nextItem(sessionRef.current, {
      deck: cardsRef.current,
      knownWords,
      userLevel: adaptiveRef.current.userLevel,
      gameMode: initialMode,
    });
    resetCardState();
    setItem(next);
    if (!next) setShowSummary(true);
  };

  // First card (guarded so StrictMode double-invocation cannot serve twice)
  useEffect(() => {
    if (started) return;
    setStarted(true);
    pick();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => () => clearTimer(), []);

  const advance = () => {
    clearTimer();
    stop();
    if (!item) return;
    if (item.game !== 'discovery' && result) {
      advanceRetryQueue(
        sessionRef.current,
        result.saved,
        shouldRetry(result.grade, result.guessed) && !item.isRetry
      );
    }
    const n = answered;
    if (n > 0 && n % MILESTONE_EVERY === 0 && result) {
      playSprintComplete(sound);
      setBurstKey((k) => k + 1);
      setMilestone(`${n} cards`);
      window.setTimeout(() => setMilestone(null), 1600);
    }
    pick();
  };
  const advanceRef = useRef(advance);
  advanceRef.current = advance;

  /** Single grading path for every game. */
  const commit = (params: {
    grade: Grade;
    correct: boolean;
    chosen?: string;
    autoAdvance: boolean;
  }) => {
    if (!item || item.game === 'discovery' || result) return;
    const { grade, correct, chosen, autoAdvance } = params;
    const card = item.card;
    const preGrade: AcadexCard = 'fsrs' in card ? card : initAcadexCard(card);
    const combo = adaptiveRef.current.comboCount;
    const xp = correct ? 15 + (combo >= 2 ? 5 : 0) : 2;
    const saved = onRecordAnswer({ cardContent: card, grade, wasCorrect: correct, xpGain: xp });
    const badge = scheduleBadge(saved, grade);
    setResult({ grade, correct, guessed: false, badge, preGrade, saved, chosen });
    setAnswered((n) => n + 1);
    if (correct) setCorrectCount((n) => n + 1);
    setWords((w) => [...w, card.targetChunk]);
    if (correct) {
      playSuccessChime(sound, combo + 1);
      if ((combo + 1) % 5 === 0) setBurstKey((k) => k + 1);
    } else {
      playMissThud(sound);
    }
    clearTimer();
    if (correct && autoAdvance) {
      timerRef.current = window.setTimeout(() => advanceRef.current(), AUTO_ADVANCE_MS);
    }
  };

  const flagGuessed = () => {
    if (!item || item.game === 'discovery' || !result || result.guessed || !result.correct) return;
    clearTimer();
    playTapTick(sound);
    const saved = onRecordAnswer({
      cardContent: result.preGrade,
      grade: Rating.Hard,
      wasCorrect: true,
      xpGain: 0,
      overrideExistingCardId: result.preGrade.id,
    });
    setResult({
      ...result,
      grade: Rating.Hard,
      guessed: true,
      saved,
      badge: scheduleBadge(saved, Rating.Hard),
    });
  };

  const elapsed = () => Date.now() - shownAtRef.current;

  // ---- Game handlers -----------------------------------------------------
  const answerUpgrade = (opt: string | null) => {
    if (!item || item.game !== 'upgrade') return;
    const correct = opt === item.payload.correct;
    commit({
      grade: gradeChoice({ correct, notSure: opt === null, elapsedMs: elapsed() }),
      correct,
      chosen: opt ?? '',
      autoAdvance: true,
    });
  };

  const answerMeaning = (opt: { text: string; isCorrect: boolean } | null) => {
    if (!item || item.game !== 'meaning') return;
    const correct = Boolean(opt?.isCorrect);
    commit({
      grade: gradeChoice({ correct, notSure: opt === null, elapsedMs: elapsed() }),
      correct,
      chosen: opt?.text ?? '',
      autoAdvance: true,
    });
  };

  const missingOf = (p: RecallPayload, h: number): string[] => {
    const rev = recallRevealed(p, h);
    return [...p.answer].filter((ch, i) => /[a-z]/.test(ch) && !rev[i]);
  };

  const submitRecall = (value: string, notSure = false) => {
    if (!item || item.game !== 'recall') return;
    const p = item.payload;
    const typed = value.toLowerCase().replace(/[^a-z]/g, '');
    const full = isRecallCorrect(typed, p.answer);
    const rest = typed === missingOf(p, hints).join('');
    const correct = !notSure && (full || rest);
    commit({
      grade: gradeRecall({ correct, notSure, hints, elapsedMs: elapsed() }),
      correct,
      chosen: typed,
      autoAdvance: true,
    });
  };

  const tapTile = (idx: number, ch: string) => {
    if (!item || item.game !== 'recall' || result || usedTiles.includes(idx)) return;
    playTapTick(sound);
    const next = entry + ch;
    setUsedTiles([...usedTiles, idx]);
    setEntry(next);
    if (next.length >= missingOf(item.payload, hints).length) submitRecall(next);
  };

  const revealLetter = () => {
    if (!item || item.game !== 'recall' || result) return;
    if (hints >= missingOf(item.payload, 0).length - 1) return;
    playTapTick(sound);
    setHints(hints + 1);
    setEntry('');
    setUsedTiles([]);
  };

  const tapSnap = (optId: number) => {
    if (!item || item.game !== 'snap' || result || snapPlaced.includes(optId)) return;
    playTapTick(sound);
    const next = [...snapPlaced, optId];
    setSnapPlaced(next);
    if (next.length === item.payload.orderedChunks.length) {
      const correct = isChunkSnapCorrect(next, item.payload.orderedChunks);
      commit({ grade: gradeSnap({ correct, elapsedMs: elapsed() }), correct, autoAdvance: true });
    }
  };

  const exitTap = () => {
    playTapTick(sound);
    clearTimer();
    stop();
    if (answered === 0) {
      onExit();
      return;
    }
    // A word already graded is saved; make sure its retry bookkeeping is irrelevant on exit.
    setShowSummary(true);
  };

  // Keyboard: Enter advances once graded
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) {
        if (e.key === 'Enter' && item?.game === 'recall' && !result) {
          e.preventDefault();
          submitRecall(entry);
        }
        return;
      }
      if (e.key === 'Enter' && result && !showSummary) {
        e.preventDefault();
        advanceRef.current();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const accuracyPct = answered > 0 ? Math.round((correctCount / answered) * 100) : 100;
  const sessionXp = Math.max(0, adaptive.xp - startXpRef.current);
  const milestonePct =
    answered > 0 && answered % MILESTONE_EVERY === 0
      ? 100
      : (answered % MILESTONE_EVERY) * (100 / MILESTONE_EVERY);
  const accent = item ? GAME_ACCENT[item.game] : 'mood-sharp';
  const cardKey = item ? `${item.card.id}-${item.game}-${session_served(sessionRef.current)}` : 'none';

  // ---- Card bodies ---------------------------------------------------------
  const renderBody = () => {
    if (!item) return null;
    if (item.game === 'discovery') {
      const c = item.card;
      return (
        <div className="space-y-2.5">
          <p className="font-editorial text-[20px] leading-[1.45] text-[var(--text-primary)]">
            {c.sentence.toLowerCase().includes(c.targetChunk.toLowerCase()) ? (
              (() => {
                const i = c.sentence.toLowerCase().indexOf(c.targetChunk.toLowerCase());
                return (
                  <>
                    {c.sentence.slice(0, i)}
                    <Highlight text={c.sentence.slice(i, i + c.targetChunk.length)} />
                    {c.sentence.slice(i + c.targetChunk.length)}
                  </>
                );
              })()
            ) : (
              c.sentence
            )}
          </p>
          <div className="editorial-inset rounded-xl p-3">
            <div className="mb-0.5 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                Plain English
              </span>
              {!showL1 && (
                <button
                  type="button"
                  onClick={() => setShowL1(true)}
                  className="text-[11px] font-medium text-[var(--accent)] underline underline-offset-2"
                >
                  עברית
                </button>
              )}
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-primary)]">
              <span className="font-medium text-[var(--accent)]">{c.targetChunk}: </span>
              {c.l2Rephrase}
            </p>
          </div>
          {showL1 && (
            <p
              dir="rtl"
              className="rounded-xl border border-[#10B981]/30 bg-[#10B981]/[0.07] px-3 py-2 text-right text-sm font-medium text-[var(--text-primary)]"
            >
              {c.l1Translation}
            </p>
          )}
        </div>
      );
    }

    if (item.game === 'upgrade') {
      const p = item.payload;
      return (
        <div className="space-y-3">
          <p className="font-editorial text-[21px] leading-[1.45] text-[var(--text-primary)]">
            {p.before}
            {result ? (
              <Highlight text={p.correct} />
            ) : (
              <Highlight text={p.phrase} />
            )}
            {p.after}
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
            {result ? 'The academic upgrade' : 'Pick the academic upgrade'}
          </p>
          <div className="grid grid-cols-1 gap-2">
            {p.options.map((opt) => {
              let st: 'idle' | 'correct' | 'chosen-wrong' | 'dim' = 'idle';
              if (result) {
                if (opt === p.correct) st = 'correct';
                else st = result.chosen === opt ? 'chosen-wrong' : 'dim';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={Boolean(result)}
                  onClick={() => answerUpgrade(opt)}
                  className={`${OPT_BASE} font-editorial text-[17px]`}
                  style={optionStyle(st)}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (item.game === 'meaning') {
      const p = item.payload;
      return (
        <div className="space-y-3">
          <p className="font-editorial text-[20px] leading-[1.45] text-[var(--text-primary)]">
            {renderWithTarget(p.sentence, item.card.targetChunk)}
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
            Which keeps the true meaning?
          </p>
          <div className="grid grid-cols-1 gap-2">
            {p.options.map((opt) => {
              let st: 'idle' | 'correct' | 'chosen-wrong' | 'dim' = 'idle';
              if (result) {
                if (opt.isCorrect) st = 'correct';
                else st = result.chosen === opt.text ? 'chosen-wrong' : 'dim';
              }
              return (
                <button
                  key={opt.text}
                  type="button"
                  disabled={Boolean(result)}
                  onClick={() => answerMeaning(opt)}
                  className={`${OPT_BASE} text-sm leading-snug`}
                  style={optionStyle(st)}
                >
                  {opt.text}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (item.game === 'recall') {
      const p = item.payload;
      const rev = recallRevealed(p, hints);
      const chars = [...p.answer];
      let ei = 0;
      const shown = chars.map((ch, i) => {
        if (!/[a-z]/.test(ch)) return ch === ' ' ? '\u00a0\u00a0' : ch;
        if (rev[i] || result) return ch;
        const typedCh = entry[ei++];
        return typedCh ?? '_';
      });
      const needed = missingOf(p, hints).length;
      return (
        <div className="space-y-3">
          <p className="font-editorial text-[20px] leading-[1.5] text-[var(--text-primary)]">
            {p.before}
            <span
              data-testid="recall-mask"
              className="mx-0.5 inline-block rounded-md px-1.5 py-0.5 font-medium tracking-[0.18em]"
              style={{
                backgroundColor: 'var(--accent-tint)',
                color: result ? (result.correct ? 'var(--success)' : 'var(--accent)') : 'var(--accent)',
                border: '1px dashed var(--accent-border)',
              }}
            >
              {shown
                .join(' ')
                .split(/\s{3,}|\u00a0+/)
                .map((w, wi) => (
                  <span key={wi} className="inline-block whitespace-nowrap">
                    {wi > 0 ? '\u00a0\u00a0' : ''}
                    {w}
                  </span>
                ))}
            </span>
            {p.after}
          </p>
          <div className="editorial-inset rounded-xl p-2.5">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              Clue
            </span>
            <p className="text-sm leading-snug text-[var(--text-primary)]">{p.clue}</p>
          </div>
          {!result && (
            <>
              <div className="flex gap-2">
                <input
                  value={entry}
                  onChange={(e) => {
                    setEntry(e.target.value.replace(/[^a-zA-Z]/g, '').slice(0, needed + 2));
                    setUsedTiles([]);
                  }}
                  inputMode="text"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder={`${needed} letters`}
                  aria-label="Type the missing letters"
                  className="editorial-inset min-h-11 min-w-0 flex-1 rounded-xl px-3 text-base text-[var(--text-primary)] outline-none"
                />
                <button
                  type="button"
                  onClick={() => submitRecall(entry)}
                  disabled={entry.length === 0}
                  className="min-h-11 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-contrast)] disabled:opacity-40"
                >
                  Check
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {p.tiles.map((t, i) => (
                  <button
                    key={`${t}-${i}`}
                    type="button"
                    disabled={usedTiles.includes(i)}
                    onClick={() => tapTile(i, t)}
                    className="editorial-inset font-editorial h-11 w-11 rounded-xl text-lg text-[var(--text-primary)] transition active:scale-95 disabled:opacity-20"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      );
    }

    // snap
    const p = item.payload;
    return (
      <div className="space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
          Tap the chunks in order
        </p>
        <div
          className="editorial-inset min-h-[84px] rounded-xl p-3"
          style={
            result
              ? result.correct
                ? { borderColor: 'var(--success)', backgroundColor: 'rgba(16, 185, 129, 0.08)' }
                : undefined
              : undefined
          }
        >
          {snapPlaced.length === 0 ? (
            <div className="flex h-[58px] items-center justify-center text-xs text-[var(--text-muted)]">
              Build the sentence
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {snapPlaced.map((optId, slot) => (
                <button
                  key={`${optId}-${slot}`}
                  type="button"
                  disabled={Boolean(result)}
                  onClick={() => setSnapPlaced((prev) => prev.filter((_, i) => i !== slot))}
                  className="font-editorial rounded-lg border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2.5 py-1 text-[15px] text-[var(--text-primary)]"
                >
                  {p.orderedChunks[optId]}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {p.shuffledOptions.map((opt) => {
            const used = snapPlaced.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                disabled={used || Boolean(result)}
                onClick={() => tapSnap(opt.id)}
                className={`font-editorial rounded-xl border px-3 py-2 text-[15px] transition active:scale-[0.97] ${
                  used
                    ? 'border-transparent opacity-20'
                    : 'editorial-inset text-[var(--text-primary)]'
                }`}
              >
                {opt.text}
              </button>
            );
          })}
        </div>
        {result && !result.correct && (
          <div className="editorial-inset rounded-xl p-2.5">
            <p className="font-editorial text-sm leading-relaxed text-[var(--text-primary)]">
              {item.sentence}
            </p>
          </div>
        )}
      </div>
    );
  };

  const meaningFooter = () => {
    if (!item || item.game === 'discovery' || !result) return null;
    const c = item.card as WordContent;
    return (
      <motion.div
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-3 space-y-1.5"
      >
        <div className="flex items-center gap-2">
          <span
            data-testid="fsrs-badge"
            className="font-mono-tabular rounded-full px-2.5 py-1 text-[11px] font-semibold"
            style={{ backgroundColor: 'var(--accent-tint)', color: 'var(--accent)' }}
          >
            {result.badge}
          </span>
          {item.isRetry && <span className="text-[11px] text-[var(--text-muted)]">retry</span>}
        </div>
        <p className="text-xs leading-snug text-[var(--text-muted)]">
          <span className="font-medium text-[var(--text-primary)]">{c.targetChunk}</span>
          {' · '}
          {c.l2Rephrase}
        </p>
        {c.l1Translation && (
          <p dir="rtl" className="text-right text-xs text-[var(--text-muted)]">
            {c.l1Translation}
          </p>
        )}
      </motion.div>
    );
  };

  const bottomBar = () => {
    if (!item) return null;
    if (item.game === 'discovery') {
      return (
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              playTapTick(sound);
              advance();
            }}
            className="editorial-surface flex min-h-14 flex-col items-center justify-center rounded-xl px-3 py-2"
          >
            <span className="text-sm font-medium">Skip</span>
            <span className="text-[10px] text-[var(--text-muted)]">Seen, not saved</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playSuccessChime(sound, 1);
              onSaveDiscovery(item.card);
              advance();
            }}
            className="flex min-h-14 flex-col items-center justify-center rounded-xl bg-[var(--accent)] px-3 py-2 text-[var(--accent-contrast)]"
          >
            <span className="flex items-center gap-1.5 text-sm font-semibold">
              <Bookmark className="h-4 w-4" />
              Practice
            </span>
            <span className="text-[10px] opacity-80">Adds to your review deck</span>
          </button>
        </div>
      );
    }
    if (result) {
      return (
        <div className="flex items-center gap-2">
          {result.correct && item.game !== 'recall' && (
            <button
              type="button"
              disabled={result.guessed}
              onClick={flagGuessed}
              className="editorial-surface min-h-12 shrink-0 rounded-xl px-3.5 text-xs font-medium text-[var(--text-muted)] disabled:opacity-50"
            >
              {result.guessed ? 'Saved Hard' : 'I guessed'}
            </button>
          )}
          <button
            type="button"
            data-testid="next"
            onClick={advance}
            className="relative flex min-h-12 flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-contrast)] active:scale-[0.97]"
          >
            {result.correct && !result.guessed && (
              <motion.span
                key={`${cardKey}-timer`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                style={{ originX: 0 }}
                className="pointer-events-none absolute inset-0 bg-black/15"
              />
            )}
            <span className="relative z-10">Next</span>
            <ArrowRight className="relative z-10 h-4 w-4" />
          </button>
        </div>
      );
    }
    if (item.game === 'upgrade') {
      return (
        <button
          type="button"
          onClick={() => answerUpgrade(null)}
          className="editorial-surface min-h-12 w-full rounded-xl text-sm font-medium text-[var(--text-muted)]"
        >
          Not sure
        </button>
      );
    }
    if (item.game === 'meaning') {
      return (
        <button
          type="button"
          onClick={() => answerMeaning(null)}
          className="editorial-surface min-h-12 w-full rounded-xl text-sm font-medium text-[var(--text-muted)]"
        >
          Not sure
        </button>
      );
    }
    if (item.game === 'recall') {
      return (
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={revealLetter}
            className="editorial-surface min-h-12 rounded-xl text-sm font-medium text-[var(--text-primary)]"
          >
            Reveal 1 letter
          </button>
          <button
            type="button"
            onClick={() => submitRecall('', true)}
            className="editorial-surface min-h-12 rounded-xl text-sm font-medium text-[var(--text-muted)]"
          >
            Not sure
          </button>
        </div>
      );
    }
    return null;
  };

  const listenText = item ? (item.game === 'discovery' ? item.card.sentence : item.sentence) : '';

  return (
    <div
      className={`${accent} relative flex min-h-0 flex-1 flex-col justify-between gap-2 overflow-hidden transition-colors`}
      style={{ height: '100dvh' }}
    >
      <AnimatePresence>
        <motion.div
          key={accent}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(68% 44% at 50% 30%, var(--accent-tint), transparent 74%)',
          }}
        />
      </AnimatePresence>
      <SparkleBurst burstKey={burstKey} />

      <div
        className="relative z-20 shrink-0 bg-[var(--bg-canvas)] pb-1"
        style={{ paddingTop: 'max(env(safe-area-inset-top), 12px)' }}
      >
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={exitTap}
            aria-label="End session"
            className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] active:scale-[0.97]"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2.25} />
          </button>
          <div
            className="h-1 flex-1 overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--border-strong)' }}
          >
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${milestonePct}%`, backgroundColor: 'var(--accent)' }}
            />
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {adaptive.comboCount >= 3 && (
              <span className="font-mono-tabular inline-flex items-center gap-0.5 text-xs font-semibold text-[var(--accent)]">
                <Flame className="h-3.5 w-3.5" />
                {adaptive.comboCount}x
              </span>
            )}
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={sound ? 'Mute sound effects' : 'Enable sound effects'}
              className="flex h-[38px] w-[38px] items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] active:scale-[0.97]"
            >
              {sound ? (
                <Volume2 className="h-[18px] w-[18px] text-[var(--accent)]" strokeWidth={2.25} />
              ) : (
                <VolumeX className="h-[18px] w-[18px]" strokeWidth={2.25} />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {milestone && !showSummary && (
          <motion.div
            key="milestone"
            data-testid="milestone-toast"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="font-mono-tabular pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--accent-border)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-semibold text-[var(--accent)] shadow-lg"
            style={{ top: 'calc(max(env(safe-area-inset-top), 12px) + 52px)' }}
          >
            {milestone}
          </motion.div>
        )}
        {levelShiftToast && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="font-mono-tabular pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 rounded-full border border-[var(--accent-border)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-semibold text-[var(--accent)]"
            style={{ top: 'calc(max(env(safe-area-inset-top), 12px) + 96px)' }}
          >
            {levelShiftToast}
          </motion.div>
        )}
      </AnimatePresence>

      {showSummary ? (
        <div className="flex min-h-0 flex-1 flex-col justify-between gap-2.5 px-0.5">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            data-testid="session-summary"
            className="editorial-surface my-auto space-y-3 rounded-2xl p-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-xl font-medium">
                {item === null && answered === 0 ? 'Nothing to play yet' : 'Session Summary'}
              </h2>
              <span className="font-mono-tabular text-xs font-medium text-[var(--accent)]">
                {startLevelRef.current.toFixed(1)} → {adaptive.userLevel.toFixed(1)}
              </span>
            </div>
            <div className="font-mono-tabular grid grid-cols-4 gap-2 text-center text-xs">
              {[
                ['Cards', String(answered), 'var(--text-primary)'],
                ['Acc.', `${accuracyPct}%`, 'var(--success)'],
                ['XP', `+${sessionXp}`, 'var(--accent)'],
                ['Best', `${adaptive.bestCombo}x`, 'var(--text-primary)'],
              ].map(([l, v, col]) => (
                <div key={l} className="editorial-inset rounded-xl p-2">
                  <div className="text-[10px] uppercase text-[var(--text-muted)]">{l}</div>
                  <div className="mt-0.5 font-semibold" style={{ color: col }}>
                    {v}
                  </div>
                </div>
              ))}
            </div>
            {words.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {Array.from(new Set(words))
                  .slice(0, 12)
                  .map((w) => (
                    <span
                      key={w}
                      className="editorial-inset rounded-lg px-2 py-0.5 text-[11px] text-[var(--text-primary)]"
                    >
                      {w}
                    </span>
                  ))}
              </div>
            )}
            {item === null && answered === 0 && (
              <button
                type="button"
                onClick={onGoToIngest}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-contrast)]"
              >
                Add PDF or Text
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </motion.div>
          <button
            type="button"
            onClick={() => {
              playTapTick(sound);
              onExit();
            }}
            className="flex min-h-12 w-full shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)]"
          >
            Done
          </button>
        </div>
      ) : !item ? null : (
        <>
          <div className="flex min-h-0 flex-1 flex-col justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.article
                key={cardKey}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="editorial-surface flex max-h-full flex-col overflow-hidden rounded-2xl p-4"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2 text-[10px] font-medium uppercase tracking-widest">
                    {item.isRetry && (
                      <span className="inline-flex items-center gap-1 rounded border border-[var(--accent-border)] bg-[var(--accent-tint)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
                        <RotateCcw className="h-2.5 w-2.5" />
                        Retry
                      </span>
                    )}
                    {item.game === 'discovery' && (
                      <Sparkles className="h-3 w-3 text-[var(--accent)]" />
                    )}
                    <span data-testid="game-label" className="text-[var(--accent)]">
                      {GAME_LABEL[item.game]}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => speak(listenText)}
                    aria-label="Listen"
                    className={`shrink-0 rounded-lg border p-1.5 ${
                      isSpeaking
                        ? 'animate-pulse border-[var(--accent-border)] bg-[var(--accent-tint)] text-[var(--accent)]'
                        : 'editorial-inset text-[var(--text-muted)]'
                    }`}
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                {showIosHint && (
                  <div className="mb-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2.5 py-1 text-[11px] text-[var(--accent)]">
                    No sound? Check iPhone silent switch.
                  </div>
                )}
                {renderBody()}
                {meaningFooter()}
              </motion.article>
            </AnimatePresence>
          </div>
          <div className="shrink-0 pt-0.5">{bottomBar()}</div>
        </>
      )}
    </div>
  );
}

function session_served(s: SessionState): number {
  return s.served;
}

function renderWithTarget(sentence: string, target: string) {
  const i = sentence.toLowerCase().indexOf(target.toLowerCase());
  if (!target || i === -1) return <span>{sentence}</span>;
  return (
    <>
      {sentence.slice(0, i)}
      <Highlight text={sentence.slice(i, i + target.length)} />
      {sentence.slice(i + target.length)}
    </>
  );
}
