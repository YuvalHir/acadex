import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Flame,
  Sparkles,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import { Rating, type Grade } from 'ts-fsrs';
import { selectNextPlayableCard } from '../engine/adaptiveEngine';
import { previewCardIntervals } from '../engine/fsrsService';
import { CONNECTOR_CATEGORIES } from '../engine/lexicon';
import { useSpeechSynthesis } from '../engine/ttsService';
import type { ReviewStats } from '../storage/acadexStorage';
import type {
  AcademicCardContent,
  AcadexCard,
  AdaptiveState,
  ClozeOption,
  PlayMood,
  PlayTrack,
} from '../types';

interface PlayViewProps {
  cards: AcadexCard[];
  knownWords: Set<string>;
  adaptive: AdaptiveState;
  stats: ReviewStats;
  dailySprintTarget: number;
  onChangeMood: (mood: PlayMood) => void;
  onRecordAnswer: (params: {
    cardContent: AcademicCardContent;
    grade: Grade;
    wasCorrect: boolean;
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
  stats,
  dailySprintTarget,
  onChangeMood,
  onRecordAnswer,
  onGoToIngest,
}: PlayViewProps) {
  const [track, setTrack] = useState<PlayTrack>('mix');
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [lastKind, setLastKind] = useState<'chunk' | 'cloze' | null>(null);
  const [sprintDoneDismissed, setSprintDoneDismissed] = useState(false);

  // Per-card interaction state
  const [revealStage, setRevealStage] = useState<0 | 1 | 2>(0);
  const [clozeResult, setClozeResult] = useState<{
    option: ClozeOption | null;
    notSure: boolean;
    gradeApplied: Grade;
    preGradeSnapshot: AcadexCard | null;
    guessedFlagged: boolean;
  } | null>(null);

  const shownAtRef = useRef<number>(performance.now());
  const { isSpeaking, showIosHint, speak, stop } = useSpeechSynthesis();

  const sprintTarget = dailySprintTarget || SPRINT_DEFAULT;
  const sprintCelebrationVisible =
    stats.reviewedToday > 0 &&
    stats.reviewedToday % sprintTarget === 0 &&
    !sprintDoneDismissed;

  // Lock current card until user advances via Next / rating button
  const [activeSelection, setActiveSelection] = useState<{
    card: AcademicCardContent | AcadexCard | null;
    isFromDeck: boolean;
  }>(() =>
    selectNextPlayableCard({
      cards,
      knownWords,
      mood: adaptive.preferredMood,
      track,
      userLevel: adaptive.userLevel,
      lastKind: null,
      recentIds: [],
    })
  );

  const pickNextCard = (
    nextMood: PlayMood = adaptive.preferredMood,
    nextTrack: PlayTrack = track,
    updatedRecent: string[] = recentIds,
    prevKind: 'chunk' | 'cloze' | null = lastKind
  ) => {
    stop();
    setRevealStage(0);
    setClozeResult(null);
    shownAtRef.current = performance.now();

    const picked = selectNextPlayableCard({
      cards,
      knownWords,
      mood: nextMood,
      track: nextTrack,
      userLevel: adaptive.userLevel,
      lastKind: prevKind,
      recentIds: updatedRecent,
    });
    setActiveSelection(picked);
  };

  // Re-pick when switching mood or track
  const handleMoodSwitch = (mood: PlayMood) => {
    onChangeMood(mood);
    setRecentIds([]);
    pickNextCard(mood, track, [], null);
  };

  const handleTrackSwitch = (nextTrack: PlayTrack) => {
    setTrack(nextTrack);
    setRecentIds([]);
    pickNextCard(adaptive.preferredMood, nextTrack, [], null);
  };

  // Refresh if active card was cleared (e.g. after ingesting My Material)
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

  const chunkIntervals = useMemo(() => {
    if (!currentCard || currentCard.kind !== 'chunk') return null;
    if ('fsrs' in currentCard) {
      return previewCardIntervals(currentCard);
    }
    return null;
  }, [currentCard]);

  const advanceAfterCard = (card: AcademicCardContent) => {
    const nextRecent = [...recentIds.slice(-14), card.id];
    setRecentIds(nextRecent);
    setLastKind(card.kind);
    pickNextCard(adaptive.preferredMood, track, nextRecent, card.kind);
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
    });

    setSprintDoneDismissed(false);
    setActiveSelection({ card: saved, isFromDeck: true });
    setClozeResult({
      option,
      notSure,
      gradeApplied: grade,
      preGradeSnapshot: snapshot,
      guessedFlagged: false,
    });
  };

  const handleFlagGuessed = () => {
    if (!currentCard || !clozeResult || clozeResult.guessedFlagged) return;
    // Override FSRS grade to Rating.Hard from pre-answer snapshot if available
    onRecordAnswer({
      cardContent: clozeResult.preGradeSnapshot ?? currentCard,
      grade: Rating.Hard,
      wasCorrect: false,
      overrideExistingCardId: currentCard.id,
    });
    setClozeResult({ ...clozeResult, gradeApplied: Rating.Hard, guessedFlagged: true });
  };

  const handleChunkGrade = (grade: Grade, wasCorrect: boolean) => {
    if (!currentCard) return;
    setSprintDoneDismissed(false);
    onRecordAnswer({
      cardContent: currentCard,
      grade,
      wasCorrect,
    });
    advanceAfterCard(currentCard);
  };

  // Keyboard shortcuts for desktop ergonomics
  useEffect(() => {
    if (!currentCard || sprintCelebrationVisible) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.code === 'Space' && currentCard.kind === 'chunk') {
        e.preventDefault();
        setRevealStage((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : prev));
      } else if (e.key === 'Enter' && currentCard.kind === 'cloze' && clozeResult) {
        e.preventDefault();
        advanceAfterCard(currentCard);
      } else if (currentCard.kind === 'chunk' && revealStage >= 1) {
        if (e.key === '1') handleChunkGrade(Rating.Again, false);
        else if (e.key === '2') handleChunkGrade(Rating.Hard, true);
        else if (e.key === '3')
          handleChunkGrade(revealStage >= 2 ? Rating.Good : Rating.Easy, true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const sprintStep = stats.reviewedToday % sprintTarget;
  const sprintDisplay = sprintCelebrationVisible ? sprintTarget : sprintStep;
  const sprintPct = Math.round((sprintDisplay / sprintTarget) * 100);

  return (
    <div className="flex min-h-[calc(100dvh-9.5rem)] flex-col justify-between gap-4">
      {/* Mood Selector + Track Filter + Daily Sprint */}
      <div className="space-y-3">
        {/* 3-Pill Mood Selector */}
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
                className="rounded-lg px-2 py-2 text-xs font-medium transition active:scale-[0.97]"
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

        {/* Direct Track Pills (Mix / NGSL / NAWL / Connectors) */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'mix', label: 'Mix' },
                { id: 'ngsl', label: 'NGSL' },
                { id: 'nawl', label: 'NAWL' },
                { id: 'connectors', label: 'Connectors' },
              ] as const
            ).map((t) => {
              const active = track === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleTrackSwitch(t.id)}
                  className="rounded-lg border px-2.5 py-1 text-[11px] font-medium transition active:scale-[0.97]"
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
          </div>

          <span className="font-mono-tabular shrink-0 text-[11px] text-[var(--text-muted)]">
            Lv {adaptive.userLevel.toFixed(1).replace(/\.0$/, '')}
          </span>
        </div>

        {/* Daily Sprint Bar & Combo Flame */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <div className="font-mono-tabular flex items-center gap-2 text-[var(--text-muted)]">
              <span>
                Sprint {sprintDisplay}/{sprintTarget}
              </span>
              {stats.streakDays > 0 && (
                <>
                  <span className="opacity-30">·</span>
                  <span>{stats.streakDays}d</span>
                </>
              )}
            </div>

            {adaptive.comboCount >= 3 && (
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-mono-tabular inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)]"
              >
                <Flame className="h-3.5 w-3.5" />
                <span>{adaptive.comboCount}x</span>
              </motion.div>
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

      {/* Sprint Celebration or Empty My Material or Active Card */}
      {sprintCelebrationVisible ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="editorial-surface my-auto flex flex-col items-center rounded-2xl p-7 text-center"
        >
          <div className="editorial-inset mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-[var(--accent)]">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="font-editorial text-2xl font-medium text-[var(--text-primary)]">
            Sprint Complete
          </h2>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-[var(--text-muted)]">
            You finished {sprintTarget} cards today at Level{' '}
            <span className="font-mono-tabular text-[var(--text-primary)]">
              {adaptive.userLevel.toFixed(1).replace(/\.0$/, '')}
            </span>
            . Stop here cleanly or keep playing endlessly.
          </p>
          <button
            type="button"
            onClick={() => setSprintDoneDismissed(true)}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
          >
            <span>Keep Playing</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      ) : !currentCard ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="editorial-surface my-auto flex flex-col items-center rounded-2xl p-7 text-center"
        >
          <div className="editorial-inset mb-4 flex h-11 w-11 items-center justify-center rounded-xl text-[var(--accent)]">
            <Upload className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-medium text-[var(--text-primary)]">
            No Uploaded Material Yet
          </h2>
          <p className="mt-1.5 max-w-sm text-sm text-[var(--text-muted)]">
            Paste an academic paper or upload a PDF in Ingest to mine your own{' '}
            <span className="font-mono-tabular">i+1</span> cards, or switch back to Chill / Sharp.
          </p>
          <button
            type="button"
            onClick={onGoToIngest}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
          >
            <span>Upload PDF or Paste Text</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      ) : (
        <div className="flex flex-1 flex-col justify-between gap-4">
          <AnimatePresence mode="wait">
            <motion.article
              key={currentCard.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="editorial-surface flex flex-1 flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest">
                    <span className="text-[var(--accent)]">
                      {currentCard.kind === 'cloze' ? 'Logic-Cloze' : 'Chunk'}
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
                    className={`rounded-lg border p-2 transition active:scale-[0.97] ${
                      isSpeaking
                        ? 'animate-pulse border-[var(--accent-border)] bg-[var(--accent-tint)] text-[var(--accent)]'
                        : 'editorial-inset text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                {showIosHint && (
                  <div className="mb-3 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-tint)] px-3 py-1.5 text-[11px] text-[var(--accent)]">
                    No sound? Check your iPhone silent switch.
                  </div>
                )}

                <p className="font-editorial text-[20px] leading-[1.6] text-[var(--text-primary)] sm:text-[21px]">
                  {currentCard.kind === 'cloze' && currentCard.clozeSentence
                    ? renderClozeSentence(
                        currentCard.clozeSentence,
                        clozeResult,
                        currentCard.targetChunk
                      )
                    : renderHighlightedSentence(currentCard.sentence, currentCard.targetChunk)}
                </p>
              </div>

              {/* Card Body Controls */}
              <div className="mt-7 space-y-3">
                {currentCard.kind === 'chunk' ? (
                  <>
                    <AnimatePresence initial={false}>
                      {revealStage >= 1 && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                          className="overflow-hidden"
                        >
                          <div className="editorial-inset rounded-xl p-4">
                            <div className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                              Plain-English Rephrase (L2)
                            </div>
                            <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                              <span className="font-medium text-[var(--accent)]">
                                {currentCard.targetChunk}:{' '}
                              </span>
                              {currentCard.l2Rephrase}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <AnimatePresence initial={false}>
                      {revealStage >= 2 && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                          className="overflow-hidden"
                        >
                          <div
                            dir="rtl"
                            className="rounded-xl border border-[#10B981]/30 bg-[#10B981]/[0.07] p-4 text-right"
                          >
                            <div
                              dir="ltr"
                              className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--success)]"
                            >
                              Contextual Translation (L1)
                            </div>
                            <p className="text-base font-medium leading-relaxed text-[var(--text-primary)]">
                              {currentCard.l1Translation}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {revealStage < 2 && (
                      <button
                        type="button"
                        onClick={() =>
                          setRevealStage((s) => (s < 2 ? ((s + 1) as 0 | 1 | 2) : s))
                        }
                        className="editorial-inset flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)] active:scale-[0.97]"
                      >
                        {revealStage === 0
                          ? 'Tap for Plain-English Rephrase (L2)'
                          : 'Still unclear? Tap for Hebrew (L1)'}
                      </button>
                    )}
                  </>
                ) : (
                  <>
                    {/* Logic-Cloze: 3 options + 4th "Not sure" button */}
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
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
                            className="flex min-h-12 items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition active:scale-[0.97]"
                          >
                            <span>{opt.phrase}</span>
                            {clozeResult && opt.isCorrect && <Check className="h-4 w-4" />}
                            {clozeResult && isChosen && !opt.isCorrect && (
                              <X className="h-4 w-4" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!clozeResult && (
                      <button
                        type="button"
                        onClick={() => handleClozeAnswer(null, true)}
                        className="w-full py-1.5 text-center text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
                      >
                        Not sure
                      </button>
                    )}

                    <AnimatePresence initial={false}>
                      {clozeResult && currentCard.clozeCategory && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                          className="overflow-hidden"
                        >
                          <div className="editorial-inset space-y-1.5 rounded-xl p-4">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                                {CONNECTOR_CATEGORIES[currentCard.clozeCategory].label}
                              </span>
                              <span dir="rtl" className="text-sm font-medium text-[var(--success)]">
                                {currentCard.l1Translation}
                              </span>
                            </div>
                            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                              {CONNECTOR_CATEGORIES[currentCard.clozeCategory].explanation}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </div>
            </motion.article>
          </AnimatePresence>

          {/* Streamlined Bottom Action Bar */}
          <div className="shrink-0">
            {currentCard.kind === 'cloze' ? (
              clozeResult && (
                <div className="flex items-center gap-2.5">
                  {clozeResult.option?.isCorrect && (
                    <button
                      type="button"
                      disabled={clozeResult.guessedFlagged}
                      onClick={handleFlagGuessed}
                      className="editorial-surface rounded-xl px-3.5 py-3.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--text-primary)] active:scale-[0.97] disabled:opacity-50"
                    >
                      {clozeResult.guessedFlagged ? 'Marked Hard' : 'I guessed'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => advanceAfterCard(currentCard)}
                    className="flex min-h-13 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )
            ) : (
              <div
                className={`grid grid-cols-3 gap-2 transition-opacity duration-200 ${
                  revealStage >= 1 ? 'opacity-100' : 'pointer-events-none opacity-35'
                }`}
              >
                <button
                  type="button"
                  disabled={revealStage < 1}
                  onClick={() => handleChunkGrade(Rating.Again, false)}
                  className="editorial-surface flex min-h-14 flex-col items-center justify-center rounded-xl px-2 py-2 text-center transition hover:border-[var(--danger)] active:scale-[0.97]"
                >
                  <span className="text-xs font-medium text-[var(--text-primary)]">
                    Still learning
                  </span>
                  <span className="font-mono-tabular mt-0.5 text-[10px] text-[var(--text-muted)]">
                    {chunkIntervals ? chunkIntervals[Rating.Again] : '1m'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={revealStage < 1}
                  onClick={() => handleChunkGrade(Rating.Hard, true)}
                  className="editorial-surface flex min-h-14 flex-col items-center justify-center rounded-xl px-2 py-2 text-center transition hover:border-[var(--accent-border)] active:scale-[0.97]"
                >
                  <span className="text-xs font-medium text-[var(--text-primary)]">
                    Got it (hint)
                  </span>
                  <span className="font-mono-tabular mt-0.5 text-[10px] text-[var(--text-muted)]">
                    {chunkIntervals ? chunkIntervals[Rating.Hard] : '5m'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={revealStage < 1}
                  onClick={() =>
                    handleChunkGrade(revealStage >= 2 ? Rating.Good : Rating.Easy, true)
                  }
                  className="flex min-h-14 flex-col items-center justify-center rounded-xl bg-[var(--accent)] px-2 py-2 text-center transition active:scale-[0.97]"
                >
                  <span className="text-xs font-semibold text-[var(--accent-contrast)]">
                    Easy / Natural
                  </span>
                  <span className="font-mono-tabular mt-0.5 text-[10px] text-[var(--accent-contrast)]/80">
                    {chunkIntervals
                      ? chunkIntervals[revealStage >= 2 ? Rating.Good : Rating.Easy]
                      : revealStage >= 2
                        ? '10m'
                        : '4d'}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
