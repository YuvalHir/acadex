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
  onFinishToPlay: () => void;
  onBackToIngest: () => void;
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
      className="editorial-surface relative flex flex-1 cursor-grab flex-col justify-between rounded-2xl p-6 select-none active:cursor-grabbing sm:p-7"
    >
      <motion.div
        style={{ opacity: knowOpacity }}
        className="pointer-events-none absolute top-5 right-5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]"
      >
        Already Know
      </motion.div>

      <motion.div
        style={{ opacity: addOpacity }}
        className="pointer-events-none absolute top-5 left-5 rounded-lg border border-[var(--success)]/50 bg-[#10B981]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--success)]"
      >
        Add to Deck
      </motion.div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-widest">
          <span className="text-[var(--accent)]">
            {candidate.kind === 'cloze' ? 'Logic-Cloze' : 'i+1 Chunk'}
          </span>
          <span className="font-mono-tabular text-[var(--text-muted)]">
            {candidate.enriched ? 'Ready' : 'Local Preview'}
          </span>
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Target
          </div>
          <div className="mt-0.5 text-lg font-medium tracking-tight text-[var(--accent)]">
            {candidate.targetChunk}
          </div>
        </div>

        <p className="font-editorial text-[19px] leading-[1.6] text-[var(--text-primary)]">
          {candidate.kind === 'cloze' && candidate.clozeSentence
            ? candidate.clozeSentence
            : candidate.sentence}
        </p>

        <div className="editorial-inset space-y-2 rounded-xl p-4 text-sm">
          {candidate.clozeCategory && (
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
              {CONNECTOR_CATEGORIES[candidate.clozeCategory].label}
            </div>
          )}
          <p className="leading-relaxed text-[var(--text-muted)]">{candidate.l2Rephrase}</p>
          <p dir="rtl" className="text-right font-medium text-[var(--success)]">
            {candidate.l1Translation}
          </p>
        </div>
      </div>

      <div
        className="mt-5 flex items-center justify-between border-t pt-3 text-[11px] text-[var(--text-muted)]"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <span>← Swipe: Known</span>
        <button
          type="button"
          onClick={onSkip}
          className="underline decoration-current/30 transition hover:text-[var(--text-primary)]"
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
  onFinishToPlay,
  onBackToIngest,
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
        className="editorial-surface my-8 flex flex-col items-center rounded-2xl p-8 text-center"
      >
        <div className="editorial-inset mb-3 flex h-11 w-11 items-center justify-center rounded-xl text-[var(--success)]">
          <CheckCheck className="h-5 w-5" />
        </div>
        <h2 className="text-lg font-medium tracking-tight text-[var(--text-primary)]">
          Material Ready
        </h2>
        <p className="mt-1.5 text-sm text-[var(--text-muted)]">
          Added cards are queued under &ldquo;My Material&rdquo; in Play.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={onBackToIngest}
            className="editorial-inset rounded-xl px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] active:scale-[0.97]"
          >
            Back to Ingest
          </button>
          <button
            type="button"
            onClick={onFinishToPlay}
            className="rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-transform active:scale-[0.97]"
          >
            Play My Material
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-10rem)] flex-col justify-between gap-4">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-medium tracking-tight text-[var(--text-primary)]">
              Filter Extracted Cards
            </h1>
            <p className="font-mono-tabular text-xs text-[var(--text-muted)]">
              {candidates.length} remaining
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToIngest}
              className="editorial-surface rounded-xl px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--text-primary)] active:scale-[0.97]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onFinishToPlay}
              className="rounded-xl bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-contrast)] active:scale-[0.97]"
            >
              Play Now
            </button>
          </div>
        </div>

        {stats && (
          <div className="editorial-surface font-mono-tabular flex flex-wrap items-center gap-2 rounded-xl px-3.5 py-2 text-[11px] text-[var(--text-muted)]">
            <span className="text-[var(--accent)]">{stats.clozeCount} cloze</span>
            <span>·</span>
            <span className="text-[var(--text-primary)]">{stats.chunkCount} i+1</span>
            <span>·</span>
            <span>
              {stats.filteredTooEasy} easy / {stats.filteredTooDense} dense filtered
            </span>
          </div>
        )}

        {stats?.llmError && (
          <div className="flex items-start gap-2 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-tint)] p-3 text-xs text-[var(--accent)]">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{stats.llmError}</span>
          </div>
        )}
      </div>

      <div className="relative flex flex-1 flex-col">
        {candidates.length > 1 && (
          <div className="editorial-surface pointer-events-none absolute inset-x-3 -bottom-2 h-6 rounded-b-2xl opacity-60" />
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

      <div className="grid shrink-0 grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          onClick={() => onMarkKnown(current)}
          className="editorial-surface flex min-h-13 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)] active:scale-[0.97]"
        >
          <X className="h-4 w-4 text-[var(--accent)]" />
          <span>Already Know</span>
          <span className="font-mono-tabular hidden text-[11px] text-[var(--text-muted)] sm:inline">
            Space
          </span>
        </button>

        <button
          type="button"
          onClick={() => onAddToDeck(current)}
          className="flex min-h-13 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
        >
          <Check className="h-4 w-4" />
          <span>Add to Deck</span>
          <span className="font-mono-tabular hidden text-[11px] opacity-75 sm:inline">Enter</span>
        </button>
      </div>
    </div>
  );
}
