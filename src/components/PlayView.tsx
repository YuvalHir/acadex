import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Flame,
  Loader2,
  RotateCcw,
  Sparkles,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import { Rating, type Grade } from 'ts-fsrs';
import {
  getCefrBand,
  selectNextPlayableCard,
  type RetryQueueItem,
} from '../engine/adaptiveEngine';
import { CONNECTOR_CATEGORIES } from '../engine/lexicon';
import { generateFreshSentencesWithLLM } from '../engine/llmClient';
import { useSpeechSynthesis } from '../engine/ttsService';
import type { ReviewStats } from '../storage/acadexStorage';
import type {
  AcademicCardContent,
  AcadexCard,
  AcadexSettings,
  AdaptiveState,
  CardKind,
  ClozeOption,
  PlayMood,
  PlayTrack,
  SynonymOption,
} from '../types';

interface PlayViewProps {
  cards: AcadexCard[];
  knownWords: Set<string>;
  adaptive: AdaptiveState;
  settings: AcadexSettings;
  stats: ReviewStats;
  dailySprintTarget: number;
  levelShiftToast: string | null;
  onChangeMood: (mood: PlayMood) => void;
  onRecordAnswer: (params: {
    cardContent: AcademicCardContent;
    grade: Grade;
    wasCorrect: boolean;
    xpGain?: number;
    overrideExistingCardId?: string;
  }) => AcadexCard;
  onGoToIngest: () => void;
}

const SPRINT_DEFAULT = 10;

function renderHighlightedSentence(sentence: string, targetChunk: string) {
  if (!targetChunk) return <span>{sentence}</span>;
  const idx = sentence.toLowerCase().indexOf(targetChunk.toLowerCase());
  if (idx === -1) return <span>{sentence}</span>;

  const before = sentence.slice(0, idx);
  const match = sentence.slice(idx, idx + targetChunk.length);
  const after = sentence.slice(idx + targetChunk.length);

  return (
    <>
      {before}
      <mark
        style={{
          backgroundColor: 'var(--accent-tint)',
          color: 'var(--accent)',
          borderBottom: '1px solid var(--accent-border)',
        }}
        className="rounded-sm px-1 py-0.5 font-medium"
      >
        {match}
      </mark>
      {after}
    </>
  );
}

function renderClozeSentence(
  clozeSentence: string,
  answeredState: { option: ClozeOption | null; notSure: boolean } | null,
  correctPhrase: string
) {
  const parts = clozeSentence.split('[___]');
  if (parts.length === 1) return <span>{clozeSentence}</span>;

  const isCorrect = Boolean(answeredState?.option?.isCorrect);
  const blankText = answeredState
    ? isCorrect && answeredState.option
      ? answeredState.option.phrase
      : correctPhrase
    : '________';

  return (
    <>
      {parts[0]}
      <span
        className="mx-1 inline-flex items-center rounded px-2 py-0.5 font-medium transition-colors"
        style={
          !answeredState
            ? {
                border: '1px dashed var(--accent-border)',
                backgroundColor: 'var(--accent-tint)',
                color: 'var(--accent)',
              }
            : isCorrect
              ? {
                  border: '1px solid var(--success)',
                  backgroundColor: 'rgba(16, 185, 129, 0.12)',
                  color: 'var(--success)',
                }
              : {
                  border: '1px solid var(--danger)',
                  backgroundColor: 'rgba(244, 63, 94, 0.12)',
                  color: 'var(--danger)',
                }
        }
      >
        {blankText}
      </span>
      {parts.slice(1).join('[___]')}
    </>
  );
}

export function PlayView({
  cards,
  knownWords,
  adaptive,
  settings,
  stats,
  dailySprintTarget,
  levelShiftToast,
  onChangeMood,
  onRecordAnswer,
  onGoToIngest,
}: PlayViewProps) {
  const [track, setTrack] = useState<PlayTrack>('mix');
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [lastKind, setLastKind] = useState<CardKind | null>(null);
  const [retryQueue, setRetryQueue] = useState<RetryQueueItem[]>([]);
  const [seedOffset, setSeedOffset] = useState(0);
  const [extraGeneratedCards, setExtraGeneratedCards] = useState<AcademicCardContent[]>([]);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiGenError, setAiGenError] = useState<string | null>(null);

  // Sprint milestone tracking (every 10 cards)
  const sprintTarget = dailySprintTarget || SPRINT_DEFAULT;
  const [sprintAnswered, setSprintAnswered] = useState(0);
  const [sprintCorrect, setSprintCorrect] = useState(0);
  const [sprintStartLevel, setSprintStartLevel] = useState(adaptive.userLevel);
  const [showSprintMilestone, setShowSprintMilestone] = useState(false);

  // Per-card interaction state
  const [revealStep, setRevealStep] = useState<0 | 1 | 2>(0);
  const [clozeResult, setClozeResult] = useState<{
    option: ClozeOption | null;
    notSure: boolean;
    preGradeSnapshot: AcadexCard | null;
    guessedFlagged: boolean;
  } | null>(null);
  const [synonymResult, setSynonymResult] = useState<{
    option: SynonymOption | null;
    notSure: boolean;
  } | null>(null);

  const shownAtRef = useRef<number>(performance.now());
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const { isSpeaking, showIosHint, speak, stop } = useSpeechSynthesis();

  const [activeSelection, setActiveSelection] = useState<{
    card: AcademicCardContent | AcadexCard | null;
    isFromDeck: boolean;
    isRetry: boolean;
  }>(() =>
    selectNextPlayableCard({
      cards,
      extraGeneratedCards: [],
      retryQueue: [],
      knownWords,
      mood: adaptive.preferredMood,
      track,
      userLevel: adaptive.userLevel,
      lastKind: null,
      recentIds: [],
      seedOffset: 0,
    })
  );

  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current) window.clearTimeout(autoAdvanceTimerRef.current);
    };
  }, []);

  const pickNextCard = (params: {
    nextMood?: PlayMood;
    nextTrack?: PlayTrack;
    updatedRecent?: string[];
    prevKind?: CardKind | null;
    nextRetryQueue?: RetryQueueItem[];
    nextSeedOffset?: number;
    nextExtraCards?: AcademicCardContent[];
  }) => {
    if (autoAdvanceTimerRef.current) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    stop();
    setRevealStep(0);
    setClozeResult(null);
    setSynonymResult(null);
    shownAtRef.current = performance.now();

    const nextMood = params.nextMood ?? adaptive.preferredMood;
    const nextTrack = params.nextTrack ?? track;
    const updatedRecent = params.updatedRecent ?? recentIds;
    const prevKind = params.prevKind !== undefined ? params.prevKind : lastKind;
    const nextRetry = params.nextRetryQueue ?? retryQueue;
    const nextSeed = params.nextSeedOffset ?? seedOffset;
    const nextExtra = params.nextExtraCards ?? extraGeneratedCards;

    const picked = selectNextPlayableCard({
      cards,
      extraGeneratedCards: nextExtra,
      retryQueue: nextRetry,
      knownWords,
      mood: nextMood,
      track: nextTrack,
      userLevel: adaptive.userLevel,
      lastKind: prevKind,
      recentIds: updatedRecent,
      seedOffset: nextSeed,
    });
    setActiveSelection(picked);
  };

  const handleMoodSwitch = (mood: PlayMood) => {
    onChangeMood(mood);
    setRecentIds([]);
    setShowSprintMilestone(false);
    pickNextCard({ nextMood: mood, updatedRecent: [], prevKind: null });
  };

  const handleTrackSwitch = (nextTrack: PlayTrack) => {
    setTrack(nextTrack);
    setRecentIds([]);
    setShowSprintMilestone(false);
    pickNextCard({ nextTrack, updatedRecent: [], prevKind: null });
  };

  useEffect(() => {
    if (!activeSelection.card && adaptive.preferredMood === 'my_material') {
      const check = selectNextPlayableCard({
        cards,
        knownWords,
        mood: 'my_material',
        track,
        userLevel: adaptive.userLevel,
      });
      if (check.card) setActiveSelection(check);
    }
  }, [cards, adaptive.preferredMood, adaptive.userLevel, track, knownWords, activeSelection.card]);

  const currentCard = activeSelection.card;

  const updateQueuesAndAdvance = (card: AcademicCardContent, wasCorrect: boolean) => {
    // Decrement existing retry gaps, remove current card if it was a retry, and re-queue if missed
    let nextQueue: RetryQueueItem[] = retryQueue
      .filter((r) => r.card.id !== card.id)
      .map((r) => ({ ...r, remainingGap: r.remainingGap - 1 }));

    if (!wasCorrect) {
      nextQueue = [...nextQueue, { card, remainingGap: 3 }];
    }
    setRetryQueue(nextQueue);

    const nextAnswered = sprintAnswered + 1;
    const nextCorrect = sprintCorrect + (wasCorrect ? 1 : 0);
    setSprintAnswered(nextAnswered);
    setSprintCorrect(nextCorrect);

    const nextRecent = [...recentIds.slice(-14), card.id];
    const nextSeed = seedOffset + 1;
    setRecentIds(nextRecent);
    setLastKind(card.kind);
    setSeedOffset(nextSeed);

    if (nextAnswered >= sprintTarget) {
      setShowSprintMilestone(true);
      pickNextCard({
        updatedRecent: nextRecent,
        prevKind: card.kind,
        nextRetryQueue: nextQueue,
        nextSeedOffset: nextSeed,
      });
      return;
    }

    pickNextCard({
      updatedRecent: nextRecent,
      prevKind: card.kind,
      nextRetryQueue: nextQueue,
      nextSeedOffset: nextSeed,
    });
  };

  const handleClozeAnswer = (option: ClozeOption | null, notSure = false) => {
    if (!currentCard || clozeResult) return;
    const elapsedMs = performance.now() - shownAtRef.current;
    const isCorrect = Boolean(option?.isCorrect) && !notSure;
    const grade: Grade = isCorrect
      ? elapsedMs < 4000
        ? Rating.Easy
        : Rating.Good
      : Rating.Again;

    const snapshot = 'fsrs' in currentCard ? currentCard : null;
    const saved = onRecordAnswer({
      cardContent: currentCard,
      grade,
      wasCorrect: isCorrect,
      xpGain: isCorrect ? 15 + (adaptive.comboCount >= 2 ? 5 : 0) : 2,
    });

    if (!isCorrect) {
      setRetryQueue((prev) => {
        const filtered = prev.filter((r) => r.card.id !== currentCard.id);
        return [...filtered, { card: currentCard, remainingGap: 3 }];
      });
    }

    setActiveSelection((prev) => ({ ...prev, card: saved, isFromDeck: true }));
    setClozeResult({
      option,
      notSure,
      preGradeSnapshot: snapshot,
      guessedFlagged: false,
    });
  };

  const handleFlagGuessed = () => {
    if (!currentCard || !clozeResult || clozeResult.guessedFlagged) return;
    onRecordAnswer({
      cardContent: clozeResult.preGradeSnapshot ?? currentCard,
      grade: Rating.Hard,
      wasCorrect: false,
      xpGain: 0,
      overrideExistingCardId: currentCard.id,
    });
    setClozeResult({ ...clozeResult, guessedFlagged: true });
  };

  const handleSynonymAnswer = (option: SynonymOption | null, notSure = false) => {
    if (!currentCard || synonymResult) return;
    const elapsedMs = performance.now() - shownAtRef.current;
    const isCorrect = Boolean(option?.isCorrect) && !notSure;
    const grade: Grade = isCorrect
      ? elapsedMs < 4000
        ? Rating.Easy
        : Rating.Good
      : Rating.Again;

    const saved = onRecordAnswer({
      cardContent: currentCard,
      grade,
      wasCorrect: isCorrect,
      xpGain: isCorrect ? 15 + (adaptive.comboCount >= 2 ? 5 : 0) : 2,
    });

    setActiveSelection((prev) => ({ ...prev, card: saved, isFromDeck: true }));
    setSynonymResult({ option, notSure });

    if (isCorrect) {
      autoAdvanceTimerRef.current = window.setTimeout(() => {
        updateQueuesAndAdvance(saved, true);
      }, 650);
    }
  };

  const handleChunkKnowInstant = () => {
    if (!currentCard) return;
    const saved = onRecordAnswer({
      cardContent: currentCard,
      grade: Rating.Easy,
      wasCorrect: true,
      xpGain: 10 + (adaptive.comboCount >= 2 ? 5 : 0),
    });
    updateQueuesAndAdvance(saved, true);
  };

  const handleChunkPostReveal = (stillLearning: boolean) => {
    if (!currentCard) return;
    const grade = stillLearning ? Rating.Again : Rating.Hard;
    const wasCorrect = !stillLearning;
    const saved = onRecordAnswer({
      cardContent: currentCard,
      grade,
      wasCorrect,
      xpGain: wasCorrect ? 10 : 3,
    });
    updateQueuesAndAdvance(saved, wasCorrect);
  };

  const handleGenerateAiFresh = async () => {
    setIsGeneratingAi(true);
    setAiGenError(null);
    try {
      const fresh = await generateFreshSentencesWithLLM({
        userLevel: adaptive.userLevel,
        mood: adaptive.preferredMood,
        knownWords,
        settings,
      });
      if (fresh.length > 0) {
        const merged = [...fresh, ...extraGeneratedCards];
        setExtraGeneratedCards(merged);
        pickNextCard({ nextExtraCards: merged });
      }
    } catch (err) {
      setAiGenError(err instanceof Error ? err.message : 'AI generation failed.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // Keyboard shortcuts on desktop
  useEffect(() => {
    if (!currentCard || showSprintMilestone) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (currentCard.kind === 'chunk') {
        if (e.code === 'Space') {
          e.preventDefault();
          if (revealStep < 2) setRevealStep((prev) => (prev + 1) as 0 | 1 | 2);
        } else if (e.key === 'Enter' && revealStep === 0) {
          e.preventDefault();
          handleChunkKnowInstant();
        } else if (revealStep >= 1 && e.key === '1') {
          e.preventDefault();
          handleChunkPostReveal(true);
        } else if (revealStep >= 1 && e.key === '2') {
          e.preventDefault();
          handleChunkPostReveal(false);
        }
      } else if (currentCard.kind === 'cloze' && clozeResult && e.key === 'Enter') {
        e.preventDefault();
        updateQueuesAndAdvance(currentCard, Boolean(clozeResult.option?.isCorrect));
      } else if (currentCard.kind === 'synonym' && synonymResult && e.key === 'Enter') {
        e.preventDefault();
        updateQueuesAndAdvance(currentCard, Boolean(synonymResult.option?.isCorrect));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const sprintPct = Math.min(100, Math.round((sprintAnswered / sprintTarget) * 100));
  const cefr = getCefrBand(adaptive.userLevel);
  const accuracyPct =
    sprintAnswered > 0 ? Math.round((sprintCorrect / sprintAnswered) * 100) : 100;
  const hasApiKey = Boolean(settings.apiKey.trim());

  return (
    <div className="relative flex min-h-0 flex-1 flex-col justify-between gap-2.5 overflow-hidden">
      {/* Compact Top Control Bar (shrink-0) */}
      <div className="shrink-0 space-y-2">
        {/* Mood Pills */}
        <div className="editorial-surface grid grid-cols-3 gap-1 rounded-xl p-1">
          {(
            [
              { id: 'chill', label: 'Chill' },
              { id: 'sharp', label: 'Sharp' },
              { id: 'my_material', label: 'My Material' },
            ] as const
          ).map((m) => {
            const active = adaptive.preferredMood === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleMoodSwitch(m.id)}
                className="rounded-lg px-2 py-1.5 text-xs font-medium transition active:scale-[0.97]"
                style={
                  active
                    ? {
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-contrast)',
                      }
                    : { color: 'var(--text-muted)' }
                }
              >
                {m.label}
              </button>
            );
          })}
        </div>

        {/* Track Filter + Live Level + XP/Combo */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 overflow-x-auto">
            {(
              [
                { id: 'mix', label: 'Mix' },
                { id: 'ngsl', label: 'NGSL' },
                { id: 'nawl', label: 'NAWL' },
                { id: 'connectors', label: 'Conn' },
              ] as const
            ).map((t) => {
              const active = track === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleTrackSwitch(t.id)}
                  className="shrink-0 rounded-lg border px-2 py-0.5 text-[11px] font-medium transition active:scale-[0.97]"
                  style={
                    active
                      ? {
                          borderColor: 'var(--accent-border)',
                          backgroundColor: 'var(--accent-tint)',
                          color: 'var(--accent)',
                        }
                      : {
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-muted)',
                        }
                  }
                >
                  {t.label}
                </button>
              );
            })}

            {hasApiKey && adaptive.preferredMood !== 'my_material' && (
              <button
                type="button"
                disabled={isGeneratingAi}
                onClick={handleGenerateAiFresh}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent)] active:scale-[0.97] disabled:opacity-50"
              >
                {isGeneratingAi ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <Sparkles className="h-3 w-3" />
                )}
                <span>AI +10</span>
              </button>
            )}
          </div>

          <div className="font-mono-tabular flex shrink-0 items-center gap-2 text-[11px]">
            {adaptive.comboCount >= 3 && (
              <motion.span
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="inline-flex items-center gap-0.5 font-semibold text-[var(--accent)]"
              >
                <Flame className="h-3 w-3" />
                {adaptive.comboCount}x
              </motion.span>
            )}
            <span className="text-[var(--text-muted)]">{adaptive.xp} XP</span>
            <span className="rounded-md border border-[var(--border-hairline)] px-1.5 py-0.5 font-medium text-[var(--text-primary)]">
              Lv {adaptive.userLevel.toFixed(1)} · {cefr}
            </span>
          </div>
        </div>

        {/* Thin Sprint Bar */}
        <div className="space-y-1">
          <div className="font-mono-tabular flex items-center justify-between text-[10px] text-[var(--text-muted)]">
            <span>
              Sprint {sprintAnswered}/{sprintTarget}
              {stats.streakDays > 0 ? ` · ${stats.streakDays}d` : ''}
            </span>
            {retryQueue.length > 0 && (
              <span className="text-[var(--accent)]">{retryQueue.length} retry queued</span>
            )}
          </div>
          <div
            className="h-[2px] w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--border-hairline)' }}
          >
            <div
              className="h-full transition-all duration-300"
              style={{ width: `${sprintPct}%`, backgroundColor: 'var(--accent)' }}
            />
          </div>
        </div>
      </div>

      {/* Live Level Shift Toast */}
      <AnimatePresence>
        {levelShiftToast && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="font-mono-tabular pointer-events-none absolute top-20 left-1/2 z-20 -translate-x-1/2 rounded-full border border-[var(--accent-border)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-semibold text-[var(--accent)]"
          >
            {levelShiftToast}
          </motion.div>
        )}
      </AnimatePresence>

      {aiGenError && (
        <div className="shrink-0 rounded-lg border border-[#F43F5E]/30 bg-[#F43F5E]/10 px-3 py-1.5 text-xs text-[var(--danger)]">
          {aiGenError}
        </div>
      )}

      {/* Middle Area: Sprint Milestone OR Empty My Material OR Active Card */}
      {showSprintMilestone ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="editorial-surface my-auto flex flex-col items-center rounded-2xl p-6 text-center"
        >
          <div className="editorial-inset mb-3 flex h-11 w-11 items-center justify-center rounded-xl text-[var(--accent)]">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="font-editorial text-2xl font-medium text-[var(--text-primary)]">
            Sprint Complete
          </h2>

          <div className="font-mono-tabular mt-4 grid w-full max-w-xs grid-cols-2 gap-2 text-left text-xs">
            <div className="editorial-inset rounded-xl p-3">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">Accuracy</div>
              <div className="mt-0.5 text-base font-semibold text-[var(--success)]">
                {accuracyPct}%
              </div>
            </div>
            <div className="editorial-inset rounded-xl p-3">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">Best Combo</div>
              <div className="mt-0.5 text-base font-semibold text-[var(--accent)]">
                {adaptive.bestCombo}x
              </div>
            </div>
            <div className="editorial-inset rounded-xl p-3">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">Level</div>
              <div className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                {sprintStartLevel.toFixed(1)} → {adaptive.userLevel.toFixed(1)}
              </div>
            </div>
            <div className="editorial-inset rounded-xl p-3">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">Retry Queue</div>
              <div className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                {retryQueue.length} cards
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setSprintAnswered(0);
              setSprintCorrect(0);
              setSprintStartLevel(adaptive.userLevel);
              setShowSprintMilestone(false);
            }}
            className="mt-5 inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
          >
            <span>Keep Flowing (+{sprintTarget})</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      ) : !currentCard ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="editorial-surface my-auto flex flex-col items-center rounded-2xl p-6 text-center"
        >
          <div className="editorial-inset mb-3 flex h-11 w-11 items-center justify-center rounded-xl text-[var(--accent)]">
            <Upload className="h-5 w-5" />
          </div>
          <h2 className="text-base font-medium text-[var(--text-primary)]">
            No Uploaded Material Yet
          </h2>
          <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[var(--text-muted)]">
            Upload a PDF or paste academic prose in Ingest to build your personal feed, or switch
            to Chill / Sharp.
          </p>
          <button
            type="button"
            onClick={onGoToIngest}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
          >
            <span>Upload PDF or Paste Text</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      ) : (
        <>
          {/* Middle Scroll-Safe Card Container (flex-1 min-h-0) */}
          <div className="flex min-h-0 flex-1 flex-col justify-center overflow-y-auto">
            <AnimatePresence mode="wait">
              <motion.article
                key={currentCard.id + (activeSelection.isRetry ? '-retry' : '')}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="editorial-surface flex max-h-full flex-col justify-between overflow-y-auto rounded-2xl p-4 sm:p-6"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2 text-[10px] font-medium uppercase tracking-widest">
                      {activeSelection.isRetry && (
                        <span className="inline-flex items-center gap-1 rounded border border-[var(--accent-border)] bg-[var(--accent-tint)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
                          <RotateCcw className="h-2.5 w-2.5" />
                          Retry
                        </span>
                      )}
                      <span className="text-[var(--accent)]">
                        {currentCard.kind === 'cloze'
                          ? 'Logic-Cloze'
                          : currentCard.kind === 'synonym'
                            ? 'Speed Synonym'
                            : 'Context Chunk'}
                      </span>
                      {currentCard.sourceTag && (
                        <>
                          <span className="opacity-25">·</span>
                          <span className="truncate text-[var(--text-muted)]">
                            {currentCard.sourceTag}
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => speak(currentCard.sentence)}
                      aria-label="Listen to sentence"
                      className={`shrink-0 rounded-lg border p-1.5 transition active:scale-[0.97] ${
                        isSpeaking
                          ? 'animate-pulse border-[var(--accent-border)] bg-[var(--accent-tint)] text-[var(--accent)]'
                          : 'editorial-inset text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>

                  {showIosHint && (
                    <div className="mb-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2.5 py-1 text-[11px] text-[var(--accent)]">
                      No sound? Check your iPhone silent switch.
                    </div>
                  )}

                  <p className="font-editorial text-[18px] leading-[1.52] text-[var(--text-primary)] sm:text-[20px]">
                    {currentCard.kind === 'cloze' && currentCard.clozeSentence
                      ? renderClozeSentence(
                          currentCard.clozeSentence,
                          clozeResult,
                          currentCard.targetChunk
                        )
                      : renderHighlightedSentence(currentCard.sentence, currentCard.targetChunk)}
                  </p>
                </div>

                {/* Mechanic-Specific Middle Content */}
                <div className="mt-4 space-y-2">
                  {currentCard.kind === 'chunk' && (
                    <>
                      <AnimatePresence>
                        {revealStep >= 1 && (
                          <motion.div
                            key={`${currentCard.id}-l2`}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.16 }}
                            className="editorial-inset rounded-xl p-3"
                          >
                            <div className="mb-0.5 flex items-center justify-between gap-2">
                              <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                                Plain English (L2)
                              </span>
                              {revealStep === 1 && (
                                <button
                                  type="button"
                                  onClick={() => setRevealStep(2)}
                                  className="text-[11px] font-medium text-[var(--accent)] underline decoration-[var(--accent-border)] underline-offset-2"
                                >
                                  Need Hebrew?
                                </button>
                              )}
                            </div>
                            <p className="text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                              <span className="font-medium text-[var(--accent)]">
                                {currentCard.targetChunk}:{' '}
                              </span>
                              {currentCard.l2Rephrase}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <AnimatePresence>
                        {revealStep >= 2 && (
                          <motion.div
                            key={`${currentCard.id}-l1`}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.16 }}
                            dir="rtl"
                            className="rounded-xl border border-[#10B981]/30 bg-[#10B981]/[0.07] px-3 py-2.5 text-right"
                          >
                            <p className="text-sm font-medium text-[var(--text-primary)]">
                              {currentCard.l1Translation}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  )}

                  {currentCard.kind === 'cloze' && (
                    <>
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                        {(currentCard.clozeOptions ?? []).map((opt) => {
                          const isChosen = clozeResult?.option?.phrase === opt.phrase;
                          let styleObj: React.CSSProperties = {
                            borderColor: 'var(--border-hairline)',
                            backgroundColor: 'var(--bg-inset)',
                            color: 'var(--text-primary)',
                          };
                          if (clozeResult) {
                            if (opt.isCorrect) {
                              styleObj = {
                                borderColor: 'var(--success)',
                                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                                color: 'var(--success)',
                              };
                            } else if (isChosen) {
                              styleObj = {
                                borderColor: 'var(--danger)',
                                backgroundColor: 'rgba(244, 63, 94, 0.12)',
                                color: 'var(--danger)',
                              };
                            } else {
                              styleObj = {
                                borderColor: 'var(--border-hairline)',
                                backgroundColor: 'var(--bg-inset)',
                                color: 'var(--text-muted)',
                                opacity: 0.45,
                              };
                            }
                          }
                          return (
                            <button
                              key={opt.phrase}
                              type="button"
                              disabled={clozeResult !== null}
                              onClick={() => handleClozeAnswer(opt, false)}
                              style={styleObj}
                              className="flex min-h-10 items-center justify-between rounded-xl border px-3 py-2 text-xs font-medium transition active:scale-[0.97] sm:text-sm"
                            >
                              <span>{opt.phrase}</span>
                              {clozeResult && opt.isCorrect && <Check className="h-3.5 w-3.5" />}
                              {clozeResult && isChosen && !opt.isCorrect && (
                                <X className="h-3.5 w-3.5" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {!clozeResult && (
                        <button
                          type="button"
                          onClick={() => handleClozeAnswer(null, true)}
                          className="w-full py-1 text-center text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        >
                          Not sure
                        </button>
                      )}

                      {clozeResult && currentCard.clozeCategory && (
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="editorial-inset rounded-xl p-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                              {CONNECTOR_CATEGORIES[currentCard.clozeCategory].label}
                            </span>
                            <span dir="rtl" className="text-xs font-medium text-[var(--success)]">
                              {currentCard.l1Translation}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-snug text-[var(--text-muted)]">
                            {CONNECTOR_CATEGORIES[currentCard.clozeCategory].explanation}
                          </p>
                        </motion.div>
                      )}
                    </>
                  )}

                  {currentCard.kind === 'synonym' && (
                    <>
                      <div className="grid grid-cols-1 gap-1.5">
                        {(currentCard.synonymOptions ?? []).map((opt) => {
                          const isChosen = synonymResult?.option?.text === opt.text;
                          let styleObj: React.CSSProperties = {
                            borderColor: 'var(--border-hairline)',
                            backgroundColor: 'var(--bg-inset)',
                            color: 'var(--text-primary)',
                          };
                          if (synonymResult) {
                            if (opt.isCorrect) {
                              styleObj = {
                                borderColor: 'var(--success)',
                                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                                color: 'var(--success)',
                              };
                            } else if (isChosen) {
                              styleObj = {
                                borderColor: 'var(--danger)',
                                backgroundColor: 'rgba(244, 63, 94, 0.12)',
                                color: 'var(--danger)',
                              };
                            } else {
                              styleObj = {
                                borderColor: 'var(--border-hairline)',
                                backgroundColor: 'var(--bg-inset)',
                                color: 'var(--text-muted)',
                                opacity: 0.45,
                              };
                            }
                          }
                          return (
                            <button
                              key={opt.text}
                              type="button"
                              disabled={synonymResult !== null}
                              onClick={() => handleSynonymAnswer(opt, false)}
                              style={styleObj}
                              className="flex min-h-10 items-center justify-between rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition active:scale-[0.97] sm:text-sm"
                            >
                              <span>{opt.text}</span>
                              {synonymResult && opt.isCorrect && (
                                <Check className="h-3.5 w-3.5 shrink-0" />
                              )}
                              {synonymResult && isChosen && !opt.isCorrect && (
                                <X className="h-3.5 w-3.5 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {!synonymResult && (
                        <button
                          type="button"
                          onClick={() => handleSynonymAnswer(null, true)}
                          className="w-full py-1 text-center text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        >
                          Not sure
                        </button>
                      )}
                    </>
                  )}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Locked Bottom Thumb Action Zone (shrink-0) */}
          <div className="shrink-0 pt-0.5">
            {currentCard.kind === 'chunk' &&
              (revealStep === 0 ? (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setRevealStep(1)}
                    className="editorial-surface flex min-h-12 items-center justify-center rounded-xl px-3 py-2.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)] active:scale-[0.97] sm:text-sm"
                  >
                    Hint (Plain English)
                  </button>
                  <button
                    type="button"
                    onClick={handleChunkKnowInstant}
                    className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-3 py-2.5 text-xs font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97] sm:text-sm"
                  >
                    <Check className="h-4 w-4" />
                    <span>I know this</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleChunkPostReveal(true)}
                    className="editorial-surface flex min-h-12 items-center justify-center rounded-xl px-3 py-2.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--danger)] active:scale-[0.97] sm:text-sm"
                  >
                    Still learning
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChunkPostReveal(false)}
                    className="flex min-h-12 items-center justify-center rounded-xl bg-[var(--accent)] px-3 py-2.5 text-xs font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97] sm:text-sm"
                  >
                    Got it
                  </button>
                </div>
              ))}

            {currentCard.kind === 'cloze' && clozeResult && (
              <div className="flex items-center gap-2">
                {clozeResult.option?.isCorrect && (
                  <button
                    type="button"
                    disabled={clozeResult.guessedFlagged}
                    onClick={handleFlagGuessed}
                    className="editorial-surface min-h-12 rounded-xl px-3.5 py-2.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--text-primary)] active:scale-[0.97] disabled:opacity-50"
                  >
                    {clozeResult.guessedFlagged ? 'Marked Hard' : 'I guessed'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    updateQueuesAndAdvance(currentCard, Boolean(clozeResult.option?.isCorrect))
                  }
                  className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
                >
                  <span>Next</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {currentCard.kind === 'synonym' && synonymResult && (
              <button
                type="button"
                onClick={() =>
                  updateQueuesAndAdvance(currentCard, Boolean(synonymResult.option?.isCorrect))
                }
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
              >
                <span>Next</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
