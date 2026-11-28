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
      className="editorial-surface relative flex flex-1 cursor-grab flex-col justify-between rounded-2xl p-5 select-none active:cursor-grabbing sm:p-6"
    >
      <motion.div
        style={{ opacity: knowOpacity }}
        className="pointer-events-none absolute top-4 right-4 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-tint)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]"
      >
        Know it
      </motion.div>

      <motion.div
        style={{ opacity: addOpacity }}
        className="pointer-events-none absolute top-4 left-4 rounded-lg border border-[var(--success)]/50 bg-[#10B981]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--success)]"
      >
        Keep
      </motion.div>

      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-widest">
          <span className="text-[var(--accent)]">
            {candidate.kind === 'cloze' ? 'Fill' : 'Read'}
          </span>
          <span className="text-sm font-medium normal-case tracking-tight text-[var(--accent)]">
            {candidate.targetChunk}
          </span>
        </div>

        <p className="font-editorial text-[19px] leading-[1.55] text-[var(--text-primary)]">
          {candidate.kind === 'cloze' && candidate.clozeSentence
            ? candidate.clozeSentence
            : candidate.sentence}
        </p>

        <div className="editorial-inset space-y-1.5 rounded-xl p-3.5 text-sm">
          {candidate.clozeCategory && (
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
              {CONNECTOR_CATEGORIES[candidate.clozeCategory].shortLabel}
            </div>
          )}
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">{candidate.l2Rephrase}</p>
          <p dir="rtl" className="text-right text-sm font-medium text-[var(--success)]">
            {candidate.l1Translation}
          </p>
        </div>
      </div>

      <div
        className="mt-4 flex items-center justify-between border-t pt-3 text-[11px] text-[var(--text-muted)]"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <span>← Know it</span>
        <button
          type="button"
          onClick={onSkip}
          className="underline decoration-current/30 transition hover:text-[var(--text-primary)]"
        >
          Skip
        </button>
        <span>Keep →</span>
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
          Cards Ready
        </h2>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={onBackToIngest}
            className="editorial-inset rounded-xl px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] active:scale-[0.97]"
          >
            Upload More
          </button>
          <button
            type="button"
            onClick={onFinishToPlay}
            className="rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-transform active:scale-[0.97]"
          >
            Start Playing
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-10rem)] flex-col justify-between gap-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-medium tracking-tight text-[var(--text-primary)]">
              Filter Cards
            </h1>
            <p className="font-mono-tabular text-xs text-[var(--text-muted)]">
              {candidates.length} left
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
              Play
            </button>
          </div>
        </div>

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
          <span>Know it</span>
        </button>

        <button
          type="button"
          onClick={() => onAddToDeck(current)}
          className="flex min-h-13 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
        >
          <Check className="h-4 w-4" />
          <span>Keep</span>
        </button>
      </div>
    </div>
  );
}
