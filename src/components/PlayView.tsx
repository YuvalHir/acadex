import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bookmark,
  Check,
  Flame,
  RotateCcw,
  Sparkles,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Rating, type Grade } from 'ts-fsrs';
import {
  advanceRetryQueue,
  createSeenTracker,
  resolveReadAnswer,
  isCardSeen,
  loadLevelPack,
  markCardSeen,
  selectNextPlayableCard,
  type RetryQueueItem,
  type SeenTracker,
} from '../engine/adaptiveEngine';
import {
  advanceDiscoveryFlow,
  INITIAL_DISCOVERY_FLOW,
  pickDiscoveryCard,
  shouldServeDiscovery,
  type DiscoveryFlowState,
} from '../engine/discovery';
import { buildChunkSnapPuzzle, isChunkSnapCorrect } from '../engine/chunkSnap';
import { CONNECTOR_CATEGORIES } from '../engine/lexicon';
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
  CardKind,
  ClozeOption,
  GameMode,
  PlayMood,
  SynonymOption,
} from '../types';

interface PlayViewProps {
  cards: AcadexCard[];
  knownWords: Set<string>;
  adaptive: AdaptiveState;
  settings: AcadexSettings;
  dailySprintTarget: number;
  levelShiftToast: string | null;
  mood: PlayMood;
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
const MILESTONE_TOAST_MS = 1800;
const AUTO_ADVANCE_MS = 2500;
const KNOW_FLASH_MS = 3000;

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
                  border: '1px solid var(--accent-border)',
                  backgroundColor: 'var(--accent-tint)',
                  color: 'var(--accent)',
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
  if (kind === 'discovery') return 'Discovery';
  return 'Read';
}

/** Mechanic color cues: each card type gets its own subtle dot color. */
function getKindDotColor(kind: CardKind): string {
  switch (kind) {
    case 'chunk':
      return '#14B8A6';
    case 'cloze':
      return '#F59E0B';
    case 'synonym':
      return '#38BDF8';
    case 'snap':
      return '#34D399';
    case 'discovery':
      return '#A78BFA';
  }
}

/** Lightweight sparkle/confetti burst for 5x combos and sprint completion. */
function SparkleBurst({ burstKey, color }: { burstKey: number; color: string }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const angle = (i / 16) * Math.PI * 2 + Math.random() * 0.5;
        const dist = 42 + Math.random() * 52;
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          size: 3 + Math.random() * 4,
          delay: Math.random() * 0.08,
        };
      }),
    [burstKey]
  );
  if (burstKey === 0) return null;
  return (
    <div key={burstKey} className="pointer-events-none absolute top-1/2 left-1/2 z-30">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          animate={{ opacity: 0, x: particle.x, y: particle.y, scale: 0.2 }}
          transition={{ duration: 0.75, delay: particle.delay, ease: 'easeOut' }}
          className="absolute rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.id % 3 === 0 ? '#34D399' : color,
          }}
        />
      ))}
    </div>
  );
}

/** Calm, supportive miss feedback — no harsh red failure states. */
const MISS_OPTION_STYLE: React.CSSProperties = {
  borderColor: 'var(--border-hairline)',
  backgroundColor: 'var(--bg-inset)',
  color: 'var(--text-muted)',
  opacity: 0.55,
};

function cleanSourceTag(tag?: string): string {
  if (!tag) return '';
  return tag
    .replace(/^(?:NAWL|NGSL(?:\s+Band\s+\d+)?|Discovery)\s*·\s*/i, '')
    .trim();
}

export function PlayView({
  cards,
  knownWords,
  adaptive,
  settings,
  levelShiftToast,
  mood,
  initialMode,
  onExit,
  onSaveDiscovery,
  onToggleSound,
  onRecordAnswer,
  onGoToIngest,
}: PlayViewProps) {
  const [gameMode] = useState<GameMode>(initialMode);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [retryQueue, setRetryQueue] = useState<RetryQueueItem[]>([]);
  const [seedOffset, setSeedOffset] = useState(0);
  const [extraGeneratedCards] = useState<AcademicCardContent[]>([]);
  const [discoveryFlow, setDiscoveryFlow] = useState<DiscoveryFlowState>({
    ...INITIAL_DISCOVERY_FLOW,
  });
  const [usedDiscoveryIds, setUsedDiscoveryIds] = useState<Set<string>>(new Set());
  const [discoveryShowL1, setDiscoveryShowL1] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const prevComboRef = useRef(adaptive.comboCount);

  // Session-wide dedup: every served sentence and target word (refs, so timer
  // callbacks and stale closures can never miss an entry).
  const seenRef = useRef<SeenTracker>(createSeenTracker());
  const recentKindsRef = useRef<CardKind[]>([]);

  // Continuous feed session tracking (no blocking wall; summary only on ×)
  const [sessionAnswered, setSessionAnswered] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionWords, setSessionWords] = useState<string[]>([]);
  const sessionStartXpRef = useRef(adaptive.xp);
  const sessionStartLevelRef = useRef(adaptive.userLevel);
  const [milestoneToast, setMilestoneToast] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);

  // Per-card state
  const [revealStep, setRevealStep] = useState<0 | 1 | 2>(0);
  const [chunkKnow, setChunkKnow] = useState<{
    original: AcademicCardContent;
    undone: boolean;
  } | null>(null);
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

  const initialPickRef = useRef<{
    card: AcademicCardContent | AcadexCard | null;
    isFromDeck: boolean;
    isRetry: boolean;
  } | null>(null);
  if (initialPickRef.current === null) {
    initialPickRef.current = selectNextPlayableCard({
      cards,
      extraGeneratedCards: [],
      retryQueue: [],
      knownWords,
      mood,
      gameMode: initialMode,
      userLevel: adaptive.userLevel,
      lastKind: null,
      recentKinds: [],
      recentIds: [],
      seedOffset: 0,
      seenSentences: seenRef.current.seenSentences,
      seenTargetWords: seenRef.current.seenTargetWords,
    });
    const first = initialPickRef.current.card;
    if (first) {
      markCardSeen(seenRef.current, first);
      recentKindsRef.current = [first.kind];
    }
  }
  const [activeSelection, setActiveSelection] = useState(initialPickRef.current);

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

  // Celebratory sparkle burst when the combo reaches 5x
  useEffect(() => {
    if (adaptive.comboCount >= 5 && adaptive.comboCount > prevComboRef.current) {
      setBurstKey((k) => k + 1);
    }
    prevComboRef.current = adaptive.comboCount;
  }, [adaptive.comboCount]);

  // Non-blocking milestone toast every 10 cards: the feed keeps flowing.
  useEffect(() => {
    if (sessionAnswered === 0 || sessionAnswered % MILESTONE_EVERY !== 0) return;
    const xp = Math.max(0, adaptive.xp - sessionStartXpRef.current);
    setMilestoneToast(`${sessionAnswered} cards · +${xp} XP 🔥`);
    playSprintComplete(settings.soundEnabled);
    setBurstKey((k) => k + 1);
    const t = window.setTimeout(() => setMilestoneToast(null), MILESTONE_TOAST_MS);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionAnswered]);

  const clearAutoAdvance = () => {
    if (autoAdvanceTimerRef.current) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  };

  const pickNextCard = (params: {
    updatedRecent?: string[];
    nextRetryQueue?: RetryQueueItem[];
    nextSeedOffset?: number;
  }) => {
    clearAutoAdvance();
    stop();
    setRevealStep(0);
    setChunkKnow(null);
    setClozeResult(null);
    setSynonymResult(null);
    setSnapPlacedIds([]);
    setSnapResult(null);
    setDiscoveryShowL1(false);
    shownAtRef.current = performance.now();

    const updatedRecent = params.updatedRecent ?? recentIds;
    const nextRetry = params.nextRetryQueue ?? retryQueue;
    const nextSeed = params.nextSeedOffset ?? seedOffset;
    const seen = seenRef.current;

    // Weighted-random Discovery card (~13% of Mix cards, max 2 per 10, never
    // back-to-back, never ahead of a due Retry).
    if (
      shouldServeDiscovery({
        mood,
        gameMode,
        flow: discoveryFlow,
        rand: Math.random,
      }) &&
      !nextRetry.some((r) => r.remainingGap <= 0)
    ) {
      const discoveryCard = pickDiscoveryCard(usedDiscoveryIds, Math.random, (c) =>
        isCardSeen(seen, c)
      );
      if (discoveryCard) {
        markCardSeen(seen, discoveryCard);
        setUsedDiscoveryIds((prev) => new Set(prev).add(discoveryCard.id));
        setDiscoveryFlow((prev) => advanceDiscoveryFlow(prev, 'discovery'));
        setActiveSelection({ card: discoveryCard, isFromDeck: false, isRetry: false });
        return;
      }
    }

    const picked = selectNextPlayableCard({
      cards,
      extraGeneratedCards,
      retryQueue: nextRetry,
      knownWords,
      mood,
      gameMode,
      userLevel: adaptive.userLevel,
      lastKind: recentKindsRef.current[recentKindsRef.current.length - 1] ?? null,
      recentKinds: recentKindsRef.current,
      recentIds: updatedRecent,
      seedOffset: nextSeed,
      seenSentences: seen.seenSentences,
      seenTargetWords: seen.seenTargetWords,
    });
    if (picked.card) {
      markCardSeen(seen, picked.card);
      recentKindsRef.current = [...recentKindsRef.current.slice(-5), picked.card.kind];
      setDiscoveryFlow((prev) => advanceDiscoveryFlow(prev, 'quiz'));
    }
    setActiveSelection(picked);
  };

  useEffect(() => {
    if (!activeSelection.card && mood === 'my_material') {
      const check = selectNextPlayableCard({
        cards,
        knownWords,
        mood: 'my_material',
        gameMode,
        userLevel: adaptive.userLevel,
      });
      if (check.card) setActiveSelection(check);
    }
  }, [cards, mood, adaptive.userLevel, gameMode, knownWords, activeSelection.card]);

  const currentCard = activeSelection.card;

  const snapPuzzle = useMemo(() => {
    if (!currentCard || currentCard.kind !== 'snap') return null;
    return buildChunkSnapPuzzle(currentCard.sentence);
  }, [currentCard]);

  const advanceAfterCard = (
    card: AcademicCardContent,
    wasCorrect: boolean,
    guessedOverride = false
  ) => {
    clearAutoAdvance();

    const shouldRetry = !wasCorrect || guessedOverride;
    // Retry returns 3 cards later (3 other cards in between)
    const nextQueue = advanceRetryQueue(retryQueue, card, shouldRetry);
    setRetryQueue(nextQueue);

    setSessionAnswered((n) => n + 1);
    setSessionCorrect((n) => n + (wasCorrect ? 1 : 0));
    setSessionWords((prev) => [...prev, card.targetLemma]);

    const nextRecent = [...recentIds.slice(-14), card.id];
    const nextSeed = seedOffset + 1;
    setRecentIds(nextRecent);
    setSeedOffset(nextSeed);

    pickNextCard({
      updatedRecent: nextRecent,
      nextRetryQueue: nextQueue,
      nextSeedOffset: nextSeed,
    });
  };

  // Timers always call the freshest closure so retry/session state is never stale.
  const advanceRef = useRef(advanceAfterCard);
  advanceRef.current = advanceAfterCard;

  const scheduleAutoAdvance = (card: AcademicCardContent, ms = AUTO_ADVANCE_MS) => {
    clearAutoAdvance();
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      advanceRef.current(card, true, false);
    }, ms);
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

  const advanceAfterDiscovery = (card: AcademicCardContent) => {
    const nextRecent = [...recentIds.slice(-14), card.id];
    const nextSeed = seedOffset + 1;
    setRecentIds(nextRecent);
    setSeedOffset(nextSeed);
    pickNextCard({ updatedRecent: nextRecent, nextSeedOffset: nextSeed });
  };

  /** Discovery "Skip": marked as seen, NOT added to the review deck. */
  const handleDiscoverySkip = () => {
    if (!currentCard) return;
    playTapTick(settings.soundEnabled);
    advanceAfterDiscovery(currentCard);
  };

  /** Discovery "Practice": saved to the FSRS deck so it returns for active practice. */
  const handleDiscoveryPractice = () => {
    if (!currentCard) return;
    playSuccessChime(settings.soundEnabled, 1);
    onSaveDiscovery(currentCard);
    advanceAfterDiscovery(currentCard);
  };

  /**
   * Read + "Know it" (no hint): flash the answer for 3s with an Undo option.
   * NOTHING is recorded yet: the single final answer effect (Easy, or Again if
   * undone) is committed once, when the flash ends / Next is tapped / the
   * session is closed. An undone answer therefore never also counts as success.
   */
  const handleChunkKnowInstant = () => {
    if (!currentCard || chunkKnow) return;
    playSuccessChime(settings.soundEnabled, adaptive.comboCount + 1);
    setChunkKnow({ original: currentCard as AcademicCardContent, undone: false });
    clearAutoAdvance();
    autoAdvanceTimerRef.current = window.setTimeout(() => finalizeRef.current(true), KNOW_FLASH_MS);
  };

  /** "Actually, I didn't": cancel the timer; the final effect becomes Again + Retry. */
  const handleChunkUndo = () => {
    if (!chunkKnow || chunkKnow.undone) return;
    clearAutoAdvance();
    playMissThud(settings.soundEnabled);
    setChunkKnow({ ...chunkKnow, undone: true });
  };

  /** Commits the one final Read "Know it" answer; optionally advances. */
  const finalizeChunkKnow = (advance: boolean) => {
    if (!chunkKnow) return;
    clearAutoAdvance();
    const outcome = resolveReadAnswer({
      revealStep: 0,
      undone: chunkKnow.undone,
      comboCount: adaptive.comboCount,
    });
    const saved = onRecordAnswer({
      cardContent: chunkKnow.original,
      grade: outcome.grade,
      wasCorrect: outcome.wasCorrect,
      xpGain: outcome.xpGain,
    });
    if (advance) {
      advanceAfterCard(saved, outcome.wasCorrect);
    } else {
      setChunkKnow(null);
      setSessionAnswered((n) => n + 1);
      setSessionCorrect((n) => n + (outcome.wasCorrect ? 1 : 0));
      setSessionWords((prev) => [...prev, saved.targetLemma]);
    }
  };
  const finalizeRef = useRef<(advance: boolean) => void>(() => {});
  finalizeRef.current = finalizeChunkKnow;

  const handleChunkKnowNext = () => {
    if (!chunkKnow || !currentCard) return;
    playTapTick(settings.soundEnabled);
    finalizeChunkKnow(true);
  };

  /**
   * Read after a Hint: "Got it" = Hard, "Again" = Again. Once Hebrew was revealed
   * the card is ALWAYS graded Again and queued for Retry (single "Next" button).
   */
  const handleChunkPostReveal = (again: boolean) => {
    if (!currentCard) return;
    const outcome = resolveReadAnswer({
      revealStep,
      gotIt: !again,
      comboCount: adaptive.comboCount,
    });
    if (outcome.retry) playMissThud(settings.soundEnabled);
    else playTapTick(settings.soundEnabled);

    const saved = onRecordAnswer({
      cardContent: currentCard,
      grade: outcome.grade,
      wasCorrect: outcome.wasCorrect,
      xpGain: outcome.xpGain,
    });
    advanceAfterCard(saved, !outcome.retry);
  };

  const handleExitTap = () => {
    playTapTick(settings.soundEnabled);
    clearAutoAdvance();
    stop();
    if (chunkKnow) {
      // Commit the pending Know it (or undone) answer exactly once before leaving
      finalizeChunkKnow(false);
      setShowSummary(true);
      return;
    }
    if (sessionAnswered === 0) {
      onExit();
      return;
    }
    setShowSummary(true);
  };

  useEffect(() => {
    if (!currentCard || showSummary) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (currentCard.kind === 'chunk') {
        if (chunkKnow) {
          if (e.key === 'Enter') {
            e.preventDefault();
            handleChunkKnowNext();
          }
          return;
        }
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
      } else if (currentCard.kind === 'discovery' && e.key === 'Enter') {
        e.preventDefault();
        handleDiscoverySkip();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const milestonePct =
    sessionAnswered > 0 && sessionAnswered % MILESTONE_EVERY === 0
      ? 100
      : (sessionAnswered % MILESTONE_EVERY) * (100 / MILESTONE_EVERY);
  const accuracyPct =
    sessionAnswered > 0 ? Math.round((sessionCorrect / sessionAnswered) * 100) : 100;
  const sessionXp = Math.max(0, adaptive.xp - sessionStartXpRef.current);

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

  const accentClass = currentCard?.kind === 'discovery' ? 'accent-discovery' : `mood-${mood}`;

  return (
    <div
      className={`${accentClass} relative flex min-h-0 flex-1 flex-col justify-between gap-2 overflow-hidden transition-colors`}
    >
      {/* Dynamic ambient tint: soft radial glow that follows the active card/mood */}
      <AnimatePresence>
        <motion.div
          key={accentClass}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(68% 44% at 50% 30%, var(--accent-tint), transparent 74%)',
          }}
        />
      </AnimatePresence>
      <SparkleBurst burstKey={burstKey} color="var(--accent)" />
      {/* Focus Mode top bar: explicit safe-area padding, full-contrast controls */}
      <div
        className="relative z-20 shrink-0 bg-[var(--bg-canvas)] pb-1"
        style={{ paddingTop: 'max(env(safe-area-inset-top), 12px)' }}
      >
        <div className="flex items-center gap-2.5 opacity-100">
          <button
            type="button"
            onClick={handleExitTap}
            aria-label="End session"
            className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] opacity-100 transition active:scale-[0.97]"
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
              <motion.span
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="font-mono-tabular inline-flex items-center gap-0.5 text-xs font-semibold text-[var(--accent)] opacity-100"
              >
                <Flame className="h-3.5 w-3.5" />
                {adaptive.comboCount}x
              </motion.span>
            )}
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={settings.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className="flex h-[38px] w-[38px] items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] opacity-100 transition active:scale-[0.97]"
            >
              {settings.soundEnabled ? (
                <Volume2 className="h-[18px] w-[18px] text-[var(--accent)]" strokeWidth={2.25} />
              ) : (
                <VolumeX className="h-[18px] w-[18px]" strokeWidth={2.25} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Milestone toast (non-blocking) + Level Shift Toast */}
      <AnimatePresence>
        {milestoneToast && !showSummary && (
          <motion.div
            key="milestone-toast"
            data-testid="milestone-toast"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="font-mono-tabular pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--accent-border)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-semibold text-[var(--accent)] shadow-lg"
            style={{ top: 'calc(max(env(safe-area-inset-top), 12px) + 52px)' }}
          >
            {milestoneToast}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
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

      {/* Middle Zone */}
      {showSummary ? (
        <div className="flex min-h-0 flex-1 flex-col justify-between gap-2.5 overflow-y-auto px-0.5">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            data-testid="session-summary"
            className="editorial-surface my-auto space-y-3 rounded-2xl p-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-xl font-medium text-[var(--text-primary)]">
                Session Summary
              </h2>
              <span className="font-mono-tabular text-xs font-medium text-[var(--accent)]">
                {sessionStartLevelRef.current.toFixed(1)} → {adaptive.userLevel.toFixed(1)}
              </span>
            </div>
            <div className="font-mono-tabular grid grid-cols-4 gap-2 text-center text-xs">
              <div className="editorial-inset rounded-xl p-2">
                <div className="text-[10px] uppercase text-[var(--text-muted)]">Cards</div>
                <div className="mt-0.5 font-semibold text-[var(--text-primary)]">
                  {sessionAnswered}
                </div>
              </div>
              <div className="editorial-inset rounded-xl p-2">
                <div className="text-[10px] uppercase text-[var(--text-muted)]">Acc.</div>
                <div className="mt-0.5 font-semibold text-[var(--success)]">{accuracyPct}%</div>
              </div>
              <div className="editorial-inset rounded-xl p-2">
                <div className="text-[10px] uppercase text-[var(--text-muted)]">XP</div>
                <div className="mt-0.5 font-semibold text-[var(--accent)]">+{sessionXp}</div>
              </div>
              <div className="editorial-inset rounded-xl p-2">
                <div className="text-[10px] uppercase text-[var(--text-muted)]">Best</div>
                <div className="mt-0.5 font-semibold text-[var(--text-primary)]">
                  {adaptive.bestCombo}x
                </div>
              </div>
            </div>
            {sessionWords.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {Array.from(new Set(sessionWords))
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
          </motion.div>

          <button
            type="button"
            onClick={() => {
              playTapTick(settings.soundEnabled);
              onExit();
            }}
            className="flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
          >
            <span>Done</span>
          </button>
        </div>
      ) : !currentCard && mood !== 'my_material' ? (
        // Total saturation is practically unreachable (five-figure unique
        // fallback space), but if it ever happens: end gracefully, never
        // "No material yet", never a repeated sentence.
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="editorial-surface my-auto flex flex-col items-center rounded-2xl p-6 text-center"
        >
          <div className="editorial-inset mb-3 flex h-11 w-11 items-center justify-center rounded-xl text-[var(--accent)]">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="text-base font-medium text-[var(--text-primary)]">Session Complete</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            You covered every fresh sentence available in this mode - no repeats.
          </p>
          <button
            type="button"
            onClick={() => {
              playTapTick(settings.soundEnabled);
              seenRef.current = createSeenTracker();
              recentKindsRef.current = [];
              setRecentIds([]);
              setSeedOffset(0);
              setRetryQueue([]);
              setUsedDiscoveryIds(new Set());
              setDiscoveryFlow({ ...INITIAL_DISCOVERY_FLOW });
              pickNextCard({
                updatedRecent: [],
                nextRetryQueue: [],
                nextSeedOffset: 0,
              });
            }}
            className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
          >
            <span>Start Fresh Session</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onExit}
            className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-semibold text-[var(--text-secondary)] transition active:scale-[0.97]"
          >
            <span>Back to Home</span>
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
                      {currentCard.kind === 'discovery' ? (
                        <Sparkles
                          className="h-3 w-3"
                          style={{ color: getKindDotColor(currentCard.kind) }}
                        />
                      ) : (
                        <span
                          className="inline-block h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: getKindDotColor(currentCard.kind) }}
                        />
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

                      {chunkKnow && (
                        <motion.div
                          key={`${currentCard.id}-know`}
                          data-testid="know-flash"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.16 }}
                          className="flex items-start gap-2 rounded-xl border border-[#10B981]/35 bg-[#10B981]/[0.10] px-3 py-2"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                          <p className="text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                            <span className="font-semibold text-[#10B981]">
                              {currentCard.targetChunk}:{' '}
                            </span>
                            {currentCard.l2Rephrase}
                            {chunkKnow.undone && (
                              <span className="mt-0.5 block text-[11px] text-[var(--text-muted)]">
                                No problem, it will come back in a few cards.
                              </span>
                            )}
                          </p>
                        </motion.div>
                      )}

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

                  {currentCard.kind === 'discovery' && (
                    <div className="space-y-2">
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18 }}
                        className="editorial-inset rounded-xl p-3"
                      >
                        <div className="mb-0.5 flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                            Plain English
                          </span>
                          {!discoveryShowL1 && (
                            <button
                              type="button"
                              onClick={() => {
                                playTapTick(settings.soundEnabled);
                                setDiscoveryShowL1(true);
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

                      {discoveryShowL1 && (
                        <motion.div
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
                    </div>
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
                              styleObj = MISS_OPTION_STYLE;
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
                          {!clozeResult.option?.isCorrect && (
                            <p className="mb-1.5 text-xs font-medium text-[var(--text-primary)]">
                              Almost —{' '}
                              <span className="text-[var(--accent)]">{currentCard.targetChunk}</span>{' '}
                              signals{' '}
                              {CONNECTOR_CATEGORIES[
                                currentCard.clozeCategory
                              ].shortLabel.toLowerCase()}
                            </p>
                          )}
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
                              styleObj = MISS_OPTION_STYLE;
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

                      {synonymResult && !synonymResult.option?.isCorrect && (
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="editorial-inset rounded-xl p-3"
                        >
                          <p className="text-xs leading-snug text-[var(--text-primary)]">
                            Almost —{' '}
                            <span className="font-medium text-[var(--accent)]">
                              {currentCard.targetChunk}
                            </span>{' '}
                            means "
                            {currentCard.synonymOptions?.find((o) => o.isCorrect)?.text ?? ''}"
                          </p>
                        </motion.div>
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
                                  borderColor: 'var(--border-strong)',
                                  backgroundColor: 'var(--bg-inset)',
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
                          <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                            Almost — the natural order
                          </p>
                          <p className="font-editorial text-sm leading-relaxed text-[var(--text-primary)]">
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
            {currentCard.kind === 'discovery' && (
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleDiscoverySkip}
                  className="editorial-surface flex min-h-14 flex-col items-center justify-center rounded-xl px-3 py-2 text-[var(--text-primary)] transition hover:border-[var(--accent-border)] active:scale-[0.97]"
                >
                  <span className="text-sm font-medium">Skip</span>
                  <span className="text-[10px] text-[var(--text-muted)]">Seen, not saved</span>
                </button>
                <button
                  type="button"
                  onClick={handleDiscoveryPractice}
                  className="flex min-h-14 flex-col items-center justify-center rounded-xl bg-[var(--accent)] px-3 py-2 text-[var(--accent-contrast)] transition active:scale-[0.97]"
                >
                  <span className="flex items-center gap-1.5 text-sm font-semibold">
                    <Bookmark className="h-4 w-4" />
                    Practice
                  </span>
                  <span className="text-[10px] opacity-80">Adds to your review deck</span>
                </button>
              </div>
            )}

            {currentCard.kind === 'chunk' &&
              (chunkKnow ? (
                <div className="flex items-center gap-2">
                  {!chunkKnow.undone && (
                    <button
                      type="button"
                      data-testid="undo-know"
                      onClick={handleChunkUndo}
                      className="editorial-surface min-h-12 shrink-0 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition active:scale-[0.97]"
                    >
                      Actually, I didn&apos;t
                    </button>
                  )}
                  <button
                    type="button"
                    data-testid="know-next"
                    onClick={handleChunkKnowNext}
                    className="relative flex min-h-12 flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
                  >
                    {!chunkKnow.undone && (
                      <motion.span
                        key={`${currentCard.id}-know-timer`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: KNOW_FLASH_MS / 1000, ease: 'linear' }}
                        style={{ originX: 0 }}
                        className="pointer-events-none absolute inset-0 bg-black/20"
                      />
                    )}
                    <span className="relative z-10">Next</span>
                    <ArrowRight className="relative z-10 h-4 w-4" />
                  </button>
                </div>
              ) : revealStep === 0 ? (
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
              ) : revealStep === 1 ? (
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
              ) : (
                <button
                  type="button"
                  data-testid="hebrew-next"
                  onClick={() => handleChunkPostReveal(true)}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
                >
                  <span>Next</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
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
