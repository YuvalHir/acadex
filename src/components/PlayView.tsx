import { useEffect, useMemo, useRef, useState } from 'react';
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
  VolumeX,
  X,
} from 'lucide-react';
import { Rating, type Grade } from 'ts-fsrs';
import { pickSprintMicroStory } from '../data/microStories';
import {
  getCefrBand,
  loadLevelPack,
  selectNextPlayableCard,
  type RetryQueueItem,
} from '../engine/adaptiveEngine';
import { buildChunkSnapPuzzle, isChunkSnapCorrect } from '../engine/chunkSnap';
import { CONNECTOR_CATEGORIES } from '../engine/lexicon';
import {
  generateFreshSentencesWithLLM,
  generateSprintStoryWithLLM,
} from '../engine/llmClient';
import {
  playMissThud,
  playSprintComplete,
  playSuccessChime,
  playTapTick,
} from '../engine/soundService';
import { useSpeechSynthesis } from '../engine/ttsService';
import type { ReviewStats } from '../storage/acadexStorage';
import type {
  AcademicCardContent,
  AcadexCard,
  AcadexSettings,
  AdaptiveState,
  CardKind,
  ClozeOption,
  GameMode,
  MicroStory,
  PlayMood,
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

const SPRINT_DEFAULT = 10;
const AUTO_ADVANCE_MS = 2500;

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

function renderStorySentence(sentence: string, highlightWords: string[]) {
  if (highlightWords.length === 0) return <span>{sentence}</span>;
  const escaped = highlightWords
    .map((w) => w.trim())
    .filter(Boolean)
    .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (escaped.length === 0) return <span>{sentence}</span>;

  const regex = new RegExp(`\\b(${escaped.join('|')}[a-z]*)\\b`, 'gi');
  const parts = sentence.split(regex);
  return (
    <>
      {parts.map((part, i) => {
        const isMatch = i % 2 === 1;
        if (!isMatch) return <span key={i}>{part}</span>;
        return (
          <mark
            key={i}
            style={{
              backgroundColor: 'var(--accent-tint)',
              color: 'var(--accent)',
              borderBottom: '1px solid var(--accent-border)',
            }}
            className="rounded-sm px-0.5 font-medium"
          >
            {part}
          </mark>
        );
      })}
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

function getKindBadgeLabel(kind: CardKind): string {
  if (kind === 'cloze') return 'Fill';
  if (kind === 'synonym') return 'Match';
  if (kind === 'snap') return 'Snap';
  return 'Read';
}

function cleanSourceTag(tag?: string): string {
  if (!tag) return '';
  return tag.replace(/^(?:NAWL|NGSL(?:\s+Band\s+\d+)?)\s*·\s*/i, '').trim();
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
  onToggleSound,
  onRecordAnswer,
  onGoToIngest,
}: PlayViewProps) {
  const [gameMode, setGameMode] = useState<GameMode>('mix');
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [lastKind, setLastKind] = useState<CardKind | null>(null);
  const [retryQueue, setRetryQueue] = useState<RetryQueueItem[]>([]);
  const [seedOffset, setSeedOffset] = useState(0);
  const [extraGeneratedCards, setExtraGeneratedCards] = useState<AcademicCardContent[]>([]);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiGenError, setAiGenError] = useState<string | null>(null);

  // Sprint tracking + 3-Sentence Payoff
  const sprintTarget = dailySprintTarget || SPRINT_DEFAULT;
  const [sprintAnswered, setSprintAnswered] = useState(0);
  const [sprintCorrect, setSprintCorrect] = useState(0);
  const [sprintStartLevel, setSprintStartLevel] = useState(adaptive.userLevel);
  const [sprintWords, setSprintWords] = useState<string[]>([]);
  const [showSprintMilestone, setShowSprintMilestone] = useState(false);
  const [sprintStory, setSprintStory] = useState<MicroStory | null>(null);
  const [isLoadingStory, setIsLoadingStory] = useState(false);

  // Per-card state
  const [revealStep, setRevealStep] = useState<0 | 1 | 2>(0);
  const [clozeResult, setClozeResult] = useState<{
    option: ClozeOption | null;
    notSure: boolean;
    preGradeSnapshot: AcadexCard | null;
    guessedFlagged: boolean;
    autoAdvanceActive: boolean;
  } | null>(null);
  const [synonymResult, setSynonymResult] = useState<{
    option: SynonymOption | null;
    notSure: boolean;
    preGradeSnapshot: AcadexCard | null;
    guessedFlagged: boolean;
    autoAdvanceActive: boolean;
  } | null>(null);
  const [snapPlacedIds, setSnapPlacedIds] = useState<number[]>([]);
  const [snapResult, setSnapResult] = useState<{
    isCorrect: boolean;
    preGradeSnapshot: AcadexCard | null;
    guessedFlagged: boolean;
    autoAdvanceActive: boolean;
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
      gameMode: 'mix',
      userLevel: adaptive.userLevel,
      lastKind: null,
      recentIds: [],
      seedOffset: 0,
    })
  );

  // Lazy-load offline level pack for current level & adjacent level
  useEffect(() => {
    const lvl = Math.round(adaptive.userLevel);
    loadLevelPack(lvl);
    if (lvl > 1) loadLevelPack(lvl - 1);
  }, [adaptive.userLevel]);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current) window.clearTimeout(autoAdvanceTimerRef.current);
    };
  }, []);

  const clearAutoAdvance = () => {
    if (autoAdvanceTimerRef.current) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  };

  const pickNextCard = (params: {
    nextMood?: PlayMood;
    nextMode?: GameMode;
    updatedRecent?: string[];
    prevKind?: CardKind | null;
    nextRetryQueue?: RetryQueueItem[];
    nextSeedOffset?: number;
    nextExtraCards?: AcademicCardContent[];
  }) => {
    clearAutoAdvance();
    stop();
    setRevealStep(0);
    setClozeResult(null);
    setSynonymResult(null);
    setSnapPlacedIds([]);
    setSnapResult(null);
    shownAtRef.current = performance.now();

    const nextMood = params.nextMood ?? adaptive.preferredMood;
    const nextMode = params.nextMode ?? gameMode;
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
      gameMode: nextMode,
      userLevel: adaptive.userLevel,
      lastKind: prevKind,
      recentIds: updatedRecent,
      seedOffset: nextSeed,
    });
    setActiveSelection(picked);
  };

  const handleMoodSwitch = (mood: PlayMood) => {
    playTapTick(settings.soundEnabled);
    onChangeMood(mood);
    setRecentIds([]);
    setShowSprintMilestone(false);
    pickNextCard({ nextMood: mood, updatedRecent: [], prevKind: null });
  };

  const handleModeSwitch = (nextMode: GameMode) => {
    playTapTick(settings.soundEnabled);
    setGameMode(nextMode);
    setShowSprintMilestone(false);
    pickNextCard({ nextMode, prevKind: null });
  };

  useEffect(() => {
    if (!activeSelection.card && adaptive.preferredMood === 'my_material') {
      const check = selectNextPlayableCard({
        cards,
        knownWords,
        mood: 'my_material',
        gameMode,
        userLevel: adaptive.userLevel,
      });
      if (check.card) setActiveSelection(check);
    }
  }, [cards, adaptive.preferredMood, adaptive.userLevel, gameMode, knownWords, activeSelection.card]);

  const currentCard = activeSelection.card;

  const snapPuzzle = useMemo(() => {
    if (!currentCard || currentCard.kind !== 'snap') return null;
    return buildChunkSnapPuzzle(currentCard.sentence);
  }, [currentCard]);

  const triggerSprintStory = (wordsUsed: string[]) => {
    const fallback = pickSprintMicroStory(wordsUsed, adaptive.userLevel);
    setSprintStory(fallback);

    if (settings.apiKey.trim() && wordsUsed.length > 0) {
      setIsLoadingStory(true);
      generateSprintStoryWithLLM({
        practicedWords: wordsUsed,
        userLevel: adaptive.userLevel,
        settings,
      })
        .then((aiStory) => {
          if (aiStory) setSprintStory(aiStory);
        })
        .catch(() => {})
        .finally(() => setIsLoadingStory(false));
    }
  };

  const advanceAfterCard = (
    card: AcademicCardContent,
    wasCorrect: boolean,
    guessedOverride = false
  ) => {
    clearAutoAdvance();

    const shouldRetry = !wasCorrect || guessedOverride;
    let nextQueue: RetryQueueItem[] = retryQueue
      .filter((r) => r.card.id !== card.id)
      .map((r) => ({ ...r, remainingGap: r.remainingGap - 1 }));

    if (shouldRetry) {
      nextQueue = [...nextQueue, { card, remainingGap: 3 }];
    }
    setRetryQueue(nextQueue);

    const nextAnswered = sprintAnswered + 1;
    const nextCorrect = sprintCorrect + (wasCorrect ? 1 : 0);
    const nextWords = [...sprintWords, card.targetLemma];
    setSprintAnswered(nextAnswered);
    setSprintCorrect(nextCorrect);
    setSprintWords(nextWords);

    const nextRecent = [...recentIds.slice(-14), card.id];
    const nextSeed = seedOffset + 1;
    setRecentIds(nextRecent);
    setLastKind(card.kind);
    setSeedOffset(nextSeed);

    if (nextAnswered >= sprintTarget) {
      playSprintComplete(settings.soundEnabled);
      setShowSprintMilestone(true);
      triggerSprintStory(nextWords);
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

  const scheduleAutoAdvance = (card: AcademicCardContent) => {
    clearAutoAdvance();
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      advanceAfterCard(card, true, false);
    }, AUTO_ADVANCE_MS);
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

    if (isCorrect) playSuccessChime(settings.soundEnabled, adaptive.comboCount + 1);
    else playMissThud(settings.soundEnabled);

    const snapshot = 'fsrs' in currentCard ? currentCard : null;
    const saved = onRecordAnswer({
      cardContent: currentCard,
      grade,
      wasCorrect: isCorrect,
      xpGain: isCorrect ? 15 + (adaptive.comboCount >= 2 ? 5 : 0) : 2,
    });

    setActiveSelection((prev) => ({ ...prev, card: saved, isFromDeck: true }));
    setClozeResult({
      option,
      notSure,
      preGradeSnapshot: snapshot,
      guessedFlagged: false,
      autoAdvanceActive: isCorrect,
    });

    if (isCorrect) scheduleAutoAdvance(saved);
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

    if (isCorrect) playSuccessChime(settings.soundEnabled, adaptive.comboCount + 1);
    else playMissThud(settings.soundEnabled);

    const snapshot = 'fsrs' in currentCard ? currentCard : null;
    const saved = onRecordAnswer({
      cardContent: currentCard,
      grade,
      wasCorrect: isCorrect,
      xpGain: isCorrect ? 15 + (adaptive.comboCount >= 2 ? 5 : 0) : 2,
    });

    setActiveSelection((prev) => ({ ...prev, card: saved, isFromDeck: true }));
    setSynonymResult({
      option,
      notSure,
      preGradeSnapshot: snapshot,
      guessedFlagged: false,
      autoAdvanceActive: isCorrect,
    });

    if (isCorrect) scheduleAutoAdvance(saved);
  };

  const handleSnapTapOption = (optionId: number) => {
    if (!currentCard || !snapPuzzle || snapResult) return;
    if (snapPlacedIds.includes(optionId)) return;

    playTapTick(settings.soundEnabled);
    const nextPlaced = [...snapPlacedIds, optionId];
    setSnapPlacedIds(nextPlaced);

    if (nextPlaced.length === snapPuzzle.orderedChunks.length) {
      const elapsedMs = performance.now() - shownAtRef.current;
      const isCorrect = isChunkSnapCorrect(nextPlaced, snapPuzzle.orderedChunks);
      const grade: Grade = isCorrect
        ? elapsedMs < 6000
          ? Rating.Easy
          : Rating.Good
        : Rating.Again;

      if (isCorrect) playSuccessChime(settings.soundEnabled, adaptive.comboCount + 1);
      else playMissThud(settings.soundEnabled);

      const snapshot = 'fsrs' in currentCard ? currentCard : null;
      const saved = onRecordAnswer({
        cardContent: currentCard,
        grade,
        wasCorrect: isCorrect,
        xpGain: isCorrect ? 20 + (adaptive.comboCount >= 2 ? 5 : 0) : 3,
      });

      setActiveSelection((prev) => ({ ...prev, card: saved, isFromDeck: true }));
      setSnapResult({
        isCorrect,
        preGradeSnapshot: snapshot,
        guessedFlagged: false,
        autoAdvanceActive: isCorrect,
      });

      if (isCorrect) scheduleAutoAdvance(saved);
    }
  };

  const handleSnapRemoveSlot = (slotIdx: number) => {
    if (snapResult) return;
    playTapTick(settings.soundEnabled);
    setSnapPlacedIds((prev) => prev.filter((_, i) => i !== slotIdx));
  };

  const handleFlagGuessed = (kind: 'cloze' | 'synonym' | 'snap') => {
    if (!currentCard) return;
    clearAutoAdvance();
    playTapTick(settings.soundEnabled);

    const snapshot =
      kind === 'cloze'
        ? clozeResult?.preGradeSnapshot
        : kind === 'synonym'
          ? synonymResult?.preGradeSnapshot
          : snapResult?.preGradeSnapshot;

    onRecordAnswer({
      cardContent: snapshot ?? currentCard,
      grade: Rating.Hard,
      wasCorrect: false,
      xpGain: 0,
      overrideExistingCardId: currentCard.id,
    });

    // Also queue card for retry later in this session
    setRetryQueue((prev) => {
      if (prev.some((r) => r.card.id === currentCard.id)) return prev;
      return [...prev, { card: currentCard, remainingGap: 3 }];
    });

    if (kind === 'cloze' && clozeResult) {
      setClozeResult({ ...clozeResult, guessedFlagged: true, autoAdvanceActive: false });
    } else if (kind === 'synonym' && synonymResult) {
      setSynonymResult({ ...synonymResult, guessedFlagged: true, autoAdvanceActive: false });
    } else if (kind === 'snap' && snapResult) {
      setSnapResult({ ...snapResult, guessedFlagged: true, autoAdvanceActive: false });
    }
  };

  const handleChunkKnowInstant = () => {
    if (!currentCard) return;
    playSuccessChime(settings.soundEnabled, adaptive.comboCount + 1);
    const saved = onRecordAnswer({
      cardContent: currentCard,
      grade: Rating.Easy,
      wasCorrect: true,
      xpGain: 10 + (adaptive.comboCount >= 2 ? 5 : 0),
    });
    advanceAfterCard(saved, true);
  };

  const handleChunkPostReveal = (again: boolean) => {
    if (!currentCard) return;
    if (again) playMissThud(settings.soundEnabled);
    else playTapTick(settings.soundEnabled);

    const grade = again ? Rating.Again : Rating.Hard;
    const wasCorrect = !again;
    const saved = onRecordAnswer({
      cardContent: currentCard,
      grade,
      wasCorrect,
      xpGain: wasCorrect ? 10 : 3,
    });
    advanceAfterCard(saved, wasCorrect);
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
      setAiGenError(err instanceof Error ? err.message : 'Generation failed.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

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
        advanceAfterCard(
          currentCard,
          Boolean(clozeResult.option?.isCorrect),
          clozeResult.guessedFlagged
        );
      } else if (currentCard.kind === 'synonym' && synonymResult && e.key === 'Enter') {
        e.preventDefault();
        advanceAfterCard(
          currentCard,
          Boolean(synonymResult.option?.isCorrect),
          synonymResult.guessedFlagged
        );
      } else if (currentCard.kind === 'snap' && snapResult && e.key === 'Enter') {
        e.preventDefault();
        advanceAfterCard(currentCard, snapResult.isCorrect, snapResult.guessedFlagged);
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

  const renderAutoAdvanceActionBar = (params: {
    kind: 'cloze' | 'synonym' | 'snap';
    isCorrect: boolean;
    guessedFlagged: boolean;
    autoAdvanceActive: boolean;
    card: AcademicCardContent;
  }) => (
    <div className="flex items-center gap-2">
      {params.isCorrect && (
        <button
          type="button"
          disabled={params.guessedFlagged}
          onClick={() => handleFlagGuessed(params.kind)}
          className="editorial-surface min-h-12 shrink-0 rounded-xl px-3.5 py-2.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--text-primary)] active:scale-[0.97] disabled:opacity-50"
        >
          {params.guessedFlagged ? 'Saved Hard' : 'I guessed'}
        </button>
      )}
      <button
        type="button"
        onClick={() => advanceAfterCard(params.card, params.isCorrect, params.guessedFlagged)}
        className="relative flex min-h-12 flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
      >
        {params.autoAdvanceActive && (
          <motion.span
            key={`${params.card.id}-timer`}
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

  return (
    <div className="relative flex min-h-0 flex-1 flex-col justify-between gap-2 overflow-hidden">
      {/* Compact Zero-Instruction Header */}
      <div className="shrink-0 space-y-1.5">
        {/* Mood Pills + Sound Toggle */}
        <div className="flex items-center gap-1.5">
          <div className="editorial-surface grid flex-1 grid-cols-3 gap-1 rounded-xl p-1">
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

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={settings.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="editorial-surface flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-xl text-[var(--text-muted)] transition hover:text-[var(--text-primary)] active:scale-[0.97]"
          >
            {settings.soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[var(--accent)]" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Mid-Session Game Switcher (Mix | Read | Fill | Match | Snap) + Level/XP */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 overflow-x-auto">
            {(
              [
                { id: 'mix', label: 'Mix' },
                { id: 'read', label: 'Read' },
                { id: 'fill', label: 'Fill' },
                { id: 'match', label: 'Match' },
                { id: 'snap', label: 'Snap' },
              ] as const
            ).map((m) => {
              const active = gameMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleModeSwitch(m.id)}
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
                  {m.label}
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
                <span>+10</span>
              </button>
            )}
          </div>

          <div className="font-mono-tabular flex shrink-0 items-center gap-1.5 text-[11px]">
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

        {/* Thin Sprint Progress */}
        <div className="space-y-1">
          <div className="font-mono-tabular flex items-center justify-between text-[10px] text-[var(--text-muted)]">
            <span>
              Sprint {sprintAnswered}/{sprintTarget}
              {stats.streakDays > 0 ? ` · ${stats.streakDays}d` : ''}
            </span>
            {retryQueue.length > 0 && (
              <span className="text-[var(--accent)]">{retryQueue.length} retry</span>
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

      {/* Level Shift Toast */}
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

      {/* Middle Zone */}
      {showSprintMilestone ? (
        <div className="flex min-h-0 flex-1 flex-col justify-between gap-2.5 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="editorial-surface flex flex-1 flex-col justify-between rounded-2xl p-4 sm:p-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-xl font-medium text-[var(--text-primary)]">
                  Sprint Complete
                </h2>
                <span className="font-mono-tabular text-xs font-medium text-[var(--accent)]">
                  {sprintStartLevel.toFixed(1)} → {adaptive.userLevel.toFixed(1)}
                </span>
              </div>

              <div className="font-mono-tabular grid grid-cols-3 gap-2 text-center text-xs">
                <div className="editorial-inset rounded-xl p-2.5">
                  <div className="text-[10px] uppercase text-[var(--text-muted)]">Accuracy</div>
                  <div className="mt-0.5 font-semibold text-[var(--success)]">{accuracyPct}%</div>
                </div>
                <div className="editorial-inset rounded-xl p-2.5">
                  <div className="text-[10px] uppercase text-[var(--text-muted)]">Best</div>
                  <div className="mt-0.5 font-semibold text-[var(--accent)]">
                    {adaptive.bestCombo}x
                  </div>
                </div>
                <div className="editorial-inset rounded-xl p-2.5">
                  <div className="text-[10px] uppercase text-[var(--text-muted)]">Retry</div>
                  <div className="mt-0.5 font-semibold text-[var(--text-primary)]">
                    {retryQueue.length}
                  </div>
                </div>
              </div>

              {/* 3-Sentence Payoff Micro-Story */}
              {sprintStory && (
                <div className="editorial-inset space-y-2 rounded-xl p-3.5">
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                    <span>{sprintStory.title}</span>
                    {isLoadingStory && <Loader2 className="h-3 w-3 animate-spin" />}
                  </div>
                  <div className="font-editorial space-y-1.5 text-[15px] leading-[1.55] text-[var(--text-primary)] sm:text-[16px]">
                    {sprintStory.sentences.map((s, idx) => (
                      <p key={idx}>
                        {renderStorySentence(s, [
                          ...sprintStory.targetWords,
                          ...sprintWords,
                        ])}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          <button
            type="button"
            onClick={() => {
              playTapTick(settings.soundEnabled);
              setSprintAnswered(0);
              setSprintCorrect(0);
              setSprintWords([]);
              setSprintStartLevel(adaptive.userLevel);
              setShowSprintMilestone(false);
            }}
            className="flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
          >
            <span>Keep Flowing (+{sprintTarget})</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : !currentCard ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="editorial-surface my-auto flex flex-col items-center rounded-2xl p-6 text-center"
        >
          <div className="editorial-inset mb-3 flex h-11 w-11 items-center justify-center rounded-xl text-[var(--accent)]">
            <Upload className="h-5 w-5" />
          </div>
          <h2 className="text-base font-medium text-[var(--text-primary)]">No Material Yet</h2>
          <button
            type="button"
            onClick={onGoToIngest}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
          >
            <span>Add PDF or Text</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      ) : (
        <>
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
                        {getKindBadgeLabel(currentCard.kind)}
                      </span>
                      {cleanSourceTag(currentCard.sourceTag) && (
                        <>
                          <span className="opacity-25">·</span>
                          <span className="truncate text-[var(--text-muted)]">
                            {cleanSourceTag(currentCard.sourceTag)}
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => speak(currentCard.sentence)}
                      aria-label="Listen"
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
                      No sound? Check iPhone silent switch.
                    </div>
                  )}

                  {currentCard.kind !== 'snap' && (
                    <p className="font-editorial text-[18px] leading-[1.52] text-[var(--text-primary)] sm:text-[20px]">
                      {currentCard.kind === 'cloze' && currentCard.clozeSentence
                        ? renderClozeSentence(
                            currentCard.clozeSentence,
                            clozeResult,
                            currentCard.targetChunk
                          )
                        : renderHighlightedSentence(currentCard.sentence, currentCard.targetChunk)}
                    </p>
                  )}
                </div>

                {/* Mechanic Bodies */}
                <div className="mt-3.5 space-y-2">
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
                                Plain English
                              </span>
                              {revealStep === 1 && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    playTapTick(settings.soundEnabled);
                                    setRevealStep(2);
                                  }}
                                  className="text-[11px] font-medium text-[var(--accent)] underline decoration-[var(--accent-border)] underline-offset-2"
                                >
                                  עברית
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
                            className="rounded-xl border border-[#10B981]/30 bg-[#10B981]/[0.07] px-3 py-2 text-right"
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
                              {CONNECTOR_CATEGORIES[currentCard.clozeCategory].shortLabel}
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

                  {currentCard.kind === 'snap' && snapPuzzle && (
                    <div className="space-y-3">
                      {/* Answer Tray */}
                      <div
                        className="editorial-inset min-h-[84px] rounded-xl p-3 transition-colors"
                        style={
                          snapResult
                            ? snapResult.isCorrect
                              ? {
                                  borderColor: 'var(--success)',
                                  backgroundColor: 'rgba(16, 185, 129, 0.08)',
                                }
                              : {
                                  borderColor: 'var(--danger)',
                                  backgroundColor: 'rgba(244, 63, 94, 0.08)',
                                }
                            : undefined
                        }
                      >
                        {snapPlacedIds.length === 0 ? (
                          <div className="flex h-[58px] items-center justify-center text-xs text-[var(--text-muted)]">
                            Tap chunks in order
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-1.5">
                            {snapPlacedIds.map((optId, slotIdx) => {
                              const chunkText = snapPuzzle.orderedChunks[optId];
                              return (
                                <button
                                  key={`${optId}-${slotIdx}`}
                                  type="button"
                                  disabled={snapResult !== null}
                                  onClick={() => handleSnapRemoveSlot(slotIdx)}
                                  className="font-editorial rounded-lg border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2.5 py-1 text-[15px] text-[var(--text-primary)] transition active:scale-[0.97]"
                                >
                                  {chunkText}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Shuffled Chunk Pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {snapPuzzle.shuffledOptions.map((opt) => {
                          const used = snapPlacedIds.includes(opt.id);
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={used || snapResult !== null}
                              onClick={() => handleSnapTapOption(opt.id)}
                              className={`font-editorial rounded-xl border px-3 py-2 text-[15px] transition active:scale-[0.97] ${
                                used
                                  ? 'border-transparent opacity-20'
                                  : 'editorial-inset text-[var(--text-primary)] hover:border-[var(--accent-border)]'
                              }`}
                            >
                              {opt.text}
                            </button>
                          );
                        })}
                      </div>

                      {snapResult && !snapResult.isCorrect && (
                        <div className="editorial-inset rounded-xl p-2.5">
                          <p className="font-editorial text-sm leading-relaxed text-[var(--success)]">
                            {currentCard.sentence}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Bottom Thumb Zone */}
          <div className="shrink-0 pt-0.5">
            {currentCard.kind === 'chunk' &&
              (revealStep === 0 ? (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      playTapTick(settings.soundEnabled);
                      setRevealStep(1);
                    }}
                    className="editorial-surface flex min-h-12 items-center justify-center rounded-xl px-3 py-2.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)] active:scale-[0.97] sm:text-sm"
                  >
                    Hint
                  </button>
                  <button
                    type="button"
                    onClick={handleChunkKnowInstant}
                    className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-3 py-2.5 text-xs font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97] sm:text-sm"
                  >
                    <Check className="h-4 w-4" />
                    <span>Know it</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleChunkPostReveal(true)}
                    className="editorial-surface flex min-h-12 items-center justify-center rounded-xl px-3 py-2.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--danger)] active:scale-[0.97] sm:text-sm"
                  >
                    Again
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

            {currentCard.kind === 'cloze' &&
              clozeResult &&
              renderAutoAdvanceActionBar({
                kind: 'cloze',
                isCorrect: Boolean(clozeResult.option?.isCorrect),
                guessedFlagged: clozeResult.guessedFlagged,
                autoAdvanceActive: clozeResult.autoAdvanceActive,
                card: currentCard,
              })}

            {currentCard.kind === 'synonym' &&
              synonymResult &&
              renderAutoAdvanceActionBar({
                kind: 'synonym',
                isCorrect: Boolean(synonymResult.option?.isCorrect),
                guessedFlagged: synonymResult.guessedFlagged,
                autoAdvanceActive: synonymResult.autoAdvanceActive,
                card: currentCard,
              })}

            {currentCard.kind === 'snap' &&
              snapResult &&
              renderAutoAdvanceActionBar({
                kind: 'snap',
                isCorrect: snapResult.isCorrect,
                guessedFlagged: snapResult.guessedFlagged,
                autoAdvanceActive: snapResult.autoAdvanceActive,
                card: currentCard,
              })}
          </div>
        </>
      )}
    </div>
  );
}
