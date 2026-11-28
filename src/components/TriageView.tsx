import { useEffect, useState } from 'react';
import { Check, CheckCheck, Info, Sparkles, X } from 'lucide-react';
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

export function TriageView({
  candidates,
  stats,
  onMarkKnown,
  onAddToDeck,
  onSkip,
  onFinish,
}: TriageViewProps) {
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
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
      <div className="glass-card my-8 flex flex-col items-center rounded-3xl p-8 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
          <CheckCheck className="h-6 w-6" />
        </div>
        <h2 className="text-lg font-semibold text-white">Triage Complete</h2>
        <p className="mt-1.5 text-sm text-slate-400">
          Selected cards are scheduled in your FSRS queue and ready to review.
        </p>
        <button
          type="button"
          onClick={onFinish}
          className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          Start Reviewing
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-5.5rem)] flex-col justify-between gap-4">
      {/* Triage Header & Extraction Summary */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-semibold text-white">Fast Triage</h1>
            <p className="text-xs text-slate-400">
              {candidates.length} candidate{candidates.length === 1 ? '' : 's'} remaining
            </p>
          </div>
          <button
            type="button"
            onClick={onFinish}
            className="rounded-xl border border-slate-700/80 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white"
          >
            Done
          </button>
        </div>

        {stats && (
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/65 px-3.5 py-2 text-[11px] text-slate-300">
            <span className="font-semibold text-cyan-300">{stats.clozeCount} Logic-Cloze</span>
            <span>•</span>
            <span className="font-semibold text-indigo-300">{stats.chunkCount} i+1 Chunks</span>
            <span>•</span>
            <span className="text-slate-400">
              Filtered {stats.filteredTooEasy} too-easy &amp; {stats.filteredTooDense} dense
            </span>
          </div>
        )}

        {stats?.llmError && (
          <div className="flex items-start gap-2 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-amber-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{stats.llmError}</span>
          </div>
        )}
      </div>

      {/* Candidate Preview Card (Swipeable on mobile) */}
      <article
        onTouchStart={(e) => setTouchStartX(e.changedTouches[0]?.clientX ?? null)}
        onTouchEnd={(e) => {
          if (touchStartX === null) return;
          const deltaX = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
          setTouchStartX(null);
          if (deltaX < -75) onMarkKnown(current);
          else if (deltaX > 75) onAddToDeck(current);
        }}
        className="glass-card flex flex-1 flex-col justify-between rounded-3xl p-5 sm:p-6"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                current.kind === 'cloze'
                  ? 'bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/30'
                  : 'bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/30'
              }`}
            >
              {current.kind === 'cloze' ? 'Logic-Cloze' : 'i+1 Chunk'}
            </span>

            <span className="inline-flex items-center gap-1 rounded-full bg-slate-800/80 px-2.5 py-1 text-[11px] text-slate-300">
              <Sparkles className="h-3 w-3 text-indigo-300" />
              {current.enriched ? 'Ready' : 'Local Preview'}
            </span>
          </div>

          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Target
            </div>
            <div className="mt-1 text-lg font-bold text-indigo-200">{current.targetChunk}</div>
          </div>

          <p className="text-base leading-relaxed text-slate-100">
            {current.kind === 'cloze' && current.clozeSentence
              ? current.clozeSentence
              : current.sentence}
          </p>

          <div className="space-y-2 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-sm">
            {current.clozeCategory && (
              <div className="text-xs font-semibold text-cyan-300">
                Category: {CONNECTOR_CATEGORIES[current.clozeCategory].label}
              </div>
            )}
            <p className="text-slate-300">{current.l2Rephrase}</p>
            <p dir="rtl" className="text-right font-medium text-emerald-300">
              {current.l1Translation}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-[11px] text-slate-500">
          <span>Swipe left: Already Know</span>
          <button
            type="button"
            onClick={() => onSkip(current)}
            className="underline decoration-slate-600 hover:text-slate-300"
          >
            Skip card
          </button>
          <span>Swipe right: Add to Deck</span>
        </div>
      </article>

      {/* Bottom Thumb Zone Controls */}
      <div className="sticky bottom-[4.5rem] z-10 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onMarkKnown(current)}
          className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 active:scale-[0.98]"
        >
          <X className="h-4 w-4 text-amber-300" />
          <span>Already Know</span>
          <span className="hidden text-xs text-slate-500 sm:inline">(Space)</span>
        </button>

        <button
          type="button"
          onClick={() => onAddToDeck(current)}
          className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-500 active:scale-[0.98]"
        >
          <Check className="h-4 w-4" />
          <span>Add to Deck</span>
          <span className="hidden text-xs text-indigo-200 sm:inline">(Enter)</span>
        </button>
      </div>
    </div>
  );
}
