import { useEffect } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'framer-motion';
import { Check, CheckCheck, Info, X } from 'lucide-react';
import { CONNECTOR_CATEGORIES } from '../engine/lexicon';
import type { ExtractionStats } from '../engine/extractor';
import type { CandidateCard } from '../types';

interface TriageViewProps {
  candidates: CandidateCard[];
  stats: ExtractionStats | null;
  onMarkKnown: (candidate: CandidateCard) => void;
  onAddToDeck: (candidate: CandidateCard) => void;
  onSkip: (candidate: CandidateCard) => void;
  onFinish: () => void;
}

interface SwipeCardProps {
  candidate: CandidateCard;
  onMarkKnown: () => void;
  onAddToDeck: () => void;
  onSkip: () => void;
}

function SwipeableTriageCard({
  candidate,
  onMarkKnown,
  onAddToDeck,
  onSkip,
}: SwipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-7, 0, 7]);
  const knowOpacity = useTransform(x, [-130, -30, 0], [1, 0.35, 0]);
  const addOpacity = useTransform(x, [0, 30, 130], [0, 0.35, 1]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -90 || info.velocity.x < -420) {
      onMarkKnown();
    } else if (info.offset.x > 90 || info.velocity.x > 420) {
      onAddToDeck();
    }
  };

  return (
    <motion.article
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.65}
      onDragEnd={handleDragEnd}
      initial={{ opacity: 0, scale: 0.97, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.16 } }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className="obsidian-surface relative flex flex-1 cursor-grab flex-col justify-between rounded-2xl p-6 select-none active:cursor-grabbing sm:p-7"
    >
      {/* Subtle Swipe Indicators */}
      <motion.div
        style={{ opacity: knowOpacity }}
        className="pointer-events-none absolute top-5 right-5 rounded-lg border border-[#F59E0B]/50 bg-[#F59E0B]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B]"
      >
        Already Know
      </motion.div>

      <motion.div
        style={{ opacity: addOpacity }}
        className="pointer-events-none absolute top-5 left-5 rounded-lg border border-[#10B981]/50 bg-[#10B981]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#10B981]"
      >
        Add to Deck
      </motion.div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-widest">
          <span className="text-[#F59E0B]">
            {candidate.kind === 'cloze' ? 'Logic-Cloze' : 'i+1 Chunk'}
          </span>
          <span className="font-mono-tabular text-[#8E8E93]">
            {candidate.enriched ? 'Ready' : 'Local Preview'}
          </span>
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-wider text-[#8E8E93]">Target</div>
          <div className="mt-0.5 text-lg font-medium tracking-tight text-[#F59E0B]">
            {candidate.targetChunk}
          </div>
        </div>

        <p className="font-editorial text-[19px] leading-[1.6] text-[#F4F4F5]">
          {candidate.kind === 'cloze' && candidate.clozeSentence
            ? candidate.clozeSentence
            : candidate.sentence}
        </p>

        <div className="space-y-2 rounded-xl border border-white/[0.08] bg-[#09090B] p-4 text-sm">
          {candidate.clozeCategory && (
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B]">
              {CONNECTOR_CATEGORIES[candidate.clozeCategory].label}
            </div>
          )}
          <p className="leading-relaxed text-[#8E8E93]">{candidate.l2Rephrase}</p>
          <p dir="rtl" className="text-right font-medium text-[#10B981]">
            {candidate.l1Translation}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[11px] text-[#8E8E93]">
        <span>← Swipe: Known</span>
        <button
          type="button"
          onClick={onSkip}
          className="underline decoration-white/20 transition hover:text-[#F4F4F5]"
        >
          Skip
        </button>
        <span>Swipe: Add →</span>
      </div>
    </motion.article>
  );
}

export function TriageView({
  candidates,
  stats,
  onMarkKnown,
  onAddToDeck,
  onSkip,
  onFinish,
}: TriageViewProps) {
  const current = candidates[0] ?? null;

  useEffect(() => {
    if (!current) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        onMarkKnown(current);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        onAddToDeck(current);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onSkip(current);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [current, onMarkKnown, onAddToDeck, onSkip]);

  if (!current) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="obsidian-surface my-10 flex flex-col items-center rounded-2xl p-8 text-center"
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-[#09090B] text-[#10B981]">
          <CheckCheck className="h-5 w-5" />
        </div>
        <h2 className="text-lg font-medium tracking-tight text-[#F4F4F5]">Triage Complete</h2>
        <p className="mt-1.5 text-sm text-[#8E8E93]">
          Selected cards are initialized in your FSRS review queue.
        </p>
        <button
          type="button"
          onClick={onFinish}
          className="mt-5 rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-transform active:scale-[0.97]"
        >
          Start Reviewing
        </button>
      </motion.div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-9.5rem)] flex-col justify-between gap-4">
      <div className="space-y-2.5 pt-1">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-medium tracking-tight text-[#F4F4F5]">Fast Triage</h1>
            <p className="font-mono-tabular text-xs text-[#8E8E93]">
              {candidates.length} remaining
            </p>
          </div>
          <button
            type="button"
            onClick={onFinish}
            className="rounded-xl border border-white/[0.08] bg-[#121215] px-3 py-1.5 text-xs font-medium text-[#8E8E93] transition hover:text-[#F4F4F5] active:scale-[0.97]"
          >
            Done
          </button>
        </div>

        {stats && (
          <div className="font-mono-tabular flex flex-wrap items-center gap-2 rounded-xl border border-white/[0.08] bg-[#121215] px-3.5 py-2 text-[11px] text-[#8E8E93]">
            <span className="text-[#F59E0B]">{stats.clozeCount} cloze</span>
            <span>·</span>
            <span className="text-[#F4F4F5]">{stats.chunkCount} i+1</span>
            <span>·</span>
            <span>
              {stats.filteredTooEasy} easy / {stats.filteredTooDense} dense filtered
            </span>
          </div>
        )}

        {stats?.llmError && (
          <div className="flex items-start gap-2 rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 p-3 text-xs text-[#F59E0B]">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{stats.llmError}</span>
          </div>
        )}
      </div>

      {/* Swipeable Deck */}
      <div className="relative flex flex-1 flex-col">
        {candidates.length > 1 && (
          <div className="pointer-events-none absolute inset-x-3 -bottom-2 h-6 rounded-b-2xl border border-white/[0.05] bg-[#121215]/60" />
        )}
        <AnimatePresence mode="wait">
          <SwipeableTriageCard
            key={current.id}
            candidate={current}
            onMarkKnown={() => onMarkKnown(current)}
            onAddToDeck={() => onAddToDeck(current)}
            onSkip={() => onSkip(current)}
          />
        </AnimatePresence>
      </div>

      {/* Tactile Bottom Controls */}
      <div className="grid shrink-0 grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          onClick={() => onMarkKnown(current)}
          className="obsidian-surface flex min-h-13 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-[#F4F4F5] transition hover:border-[#F59E0B]/40 active:scale-[0.97]"
        >
          <X className="h-4 w-4 text-[#F59E0B]" />
          <span>Already Know</span>
          <span className="font-mono-tabular hidden text-[11px] text-[#8E8E93] sm:inline">
            Space
          </span>
        </button>

        <button
          type="button"
          onClick={() => onAddToDeck(current)}
          className="flex min-h-13 items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-3 text-sm font-semibold text-[#09090B] transition active:scale-[0.97]"
        >
          <Check className="h-4 w-4" />
          <span>Add to Deck</span>
          <span className="font-mono-tabular hidden text-[11px] text-[#09090B]/70 sm:inline">
            Enter
          </span>
        </button>
      </div>
    </div>
  );
}
