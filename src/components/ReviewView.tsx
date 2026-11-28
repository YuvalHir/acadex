import { useEffect, useMemo, useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  Eye,
  Flame,
  Languages,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { Grade } from 'ts-fsrs';
import { CONNECTOR_CATEGORIES } from '../engine/lexicon';
import { FSRS_RATINGS, previewCardIntervals } from '../engine/fsrsService';
import { STARTER_PACKS } from '../data/starterPacks';
import type { AcadexCard, ClozeOption, StarterPack } from '../types';
import type { ReviewStats } from '../storage/acadexStorage';

interface ReviewViewProps {
  dueCards: AcadexCard[];
  totalCards: number;
  dailyGoal: number;
  stats: ReviewStats;
  onRateCard: (cardId: string, grade: Grade) => void;
  onLoadStarterPack: (pack: StarterPack) => void;
  onGoToIngest: () => void;
}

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
      <mark className="rounded-md bg-indigo-500/25 px-1.5 py-0.5 font-semibold text-indigo-200 ring-1 ring-indigo-400/40">
        {match}
      </mark>
      {after}
    </>
  );
}

function renderClozeSentence(
  clozeSentence: string,
  selectedOption: ClozeOption | null,
  correctPhrase: string
) {
  const parts = clozeSentence.split('[___]');
  if (parts.length === 1) return <span>{clozeSentence}</span>;

  const filled = selectedOption?.isCorrect ? selectedOption.phrase : null;
  const blankText = filled ?? (selectedOption ? `${correctPhrase}` : '_______');

  return (
    <>
      {parts[0]}
      <span
        className={`mx-1 inline-flex items-center rounded-lg px-2.5 py-0.5 font-semibold transition-all ${
          !selectedOption
            ? 'border border-dashed border-cyan-400/50 bg-cyan-500/10 text-cyan-200'
            : selectedOption.isCorrect
              ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40'
              : 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/40'
        }`}
      >
        {blankText}
      </span>
      {parts.slice(1).join('[___]')}
    </>
  );
}

export function ReviewView({
  dueCards,
  totalCards,
  dailyGoal,
  stats,
  onRateCard,
  onLoadStarterPack,
  onGoToIngest,
}: ReviewViewProps) {
  const currentCard = dueCards[0] ?? null;
  const [revealStage, setRevealStage] = useState<0 | 1 | 2>(0);
  const [selectedCloze, setSelectedCloze] = useState<ClozeOption | null>(null);

  // Reset card-local UI state when moving to the next card
  useEffect(() => {
    setRevealStage(0);
    setSelectedCloze(null);
  }, [currentCard?.id]);

  const intervals = useMemo(() => {
    if (!currentCard) return null;
    return previewCardIntervals(currentCard);
  }, [currentCard]);

  const isAnswerReady = currentCard
    ? currentCard.kind === 'chunk'
      ? revealStage >= 1
      : selectedCloze !== null
    : false;

  // Desktop keyboard shortcuts: Space to reveal, 1-4 to rate via FSRS
  useEffect(() => {
    if (!currentCard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.code === 'Space') {
        e.preventDefault();
        if (currentCard.kind === 'chunk') {
          setRevealStage((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : prev));
        }
      } else if (isAnswerReady && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        const idx = Number(e.key) - 1;
        const rating = FSRS_RATINGS[idx];
        if (rating) onRateCard(currentCard.id, rating.grade);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentCard, isAnswerReady, onRateCard]);

  const speakSentence = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  };

  const progressPct = Math.min(100, Math.round((stats.reviewedToday / Math.max(1, dailyGoal)) * 100));

  return (
    <div className="flex min-h-[calc(100dvh-5.5rem)] flex-col justify-between gap-4">
      {/* Top Progress Header */}
      <header className="glass-card rounded-2xl px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-400/30">
              <Flame className="h-4 w-4" />
            </span>
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <span>{stats.streakDays}d streak</span>
                <span>•</span>
                <span>
                  {stats.reviewedToday}/{dailyGoal} today
                </span>
              </div>
              <div className="mt-1 h-1.5 w-36 overflow-hidden rounded-full bg-slate-800 sm:w-48">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-lg font-bold tracking-tight text-slate-100">{dueCards.length}</div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Due Now
            </div>
          </div>
        </div>
      </header>

      {/* Main Card Area */}
      {!currentCard ? (
        <div className="glass-card my-auto flex flex-col items-center rounded-3xl p-6 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30">
            <BookOpenCheck className="h-7 w-7" />
          </div>

          {totalCards === 0 ? (
            <>
              <h2 className="text-xl font-semibold text-white">Welcome to Acadex</h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                Train academic reading speed without cognitive overload. Start immediately with a
                domain pack below or paste your own paper in the Ingest tab.
              </p>
              <div className="mt-5 grid w-full gap-2.5 sm:grid-cols-3">
                {STARTER_PACKS.map((pack) => (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => onLoadStarterPack(pack)}
                    className="flex flex-col items-start rounded-2xl border border-slate-700/70 bg-slate-900/70 p-3.5 text-left transition hover:border-indigo-400/50 hover:bg-slate-800/80 active:scale-[0.98]"
                  >
                    <span className="text-xs font-semibold text-indigo-300">{pack.domain}</span>
                    <span className="mt-0.5 text-sm font-semibold text-slate-100">
                      {pack.title}
                    </span>
                    <span className="mt-1 text-xs text-slate-400">
                      {pack.precomputedCards.length} curated cards
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onGoToIngest}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-500 active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4" />
                Paste Academic Text
              </button>
            </>
          ) : (
            <>
              <h2 className="text-xl font-semibold text-white">All caught up!</h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
                You have reviewed all due cards in your FSRS queue ({totalCards} total cards in deck).
                Mine another paper or lecture slide to add fresh i+1 sentences.
              </p>
              <button
                type="button"
                onClick={onGoToIngest}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-500 active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4" />
                Ingest New Text
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="flex flex-1 flex-col justify-between gap-4">
          <article className="glass-card flex flex-1 flex-col justify-between rounded-3xl p-5 sm:p-6">
            <div>
              {/* Card Metadata Row */}
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                      currentCard.kind === 'cloze'
                        ? 'bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/30'
                        : 'bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/30'
                    }`}
                  >
                    {currentCard.kind === 'cloze' ? 'Logic-Cloze' : 'Academic Chunk'}
                  </span>
                  {currentCard.sourceTag && (
                    <span className="truncate text-xs text-slate-400">{currentCard.sourceTag}</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => speakSentence(currentCard.sentence)}
                  aria-label="Listen to sentence"
                  className="rounded-xl border border-slate-700/70 bg-slate-900/60 p-2 text-slate-300 transition hover:border-slate-500 hover:text-white active:scale-95"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>

              {/* Sentence Body */}
              <p className="text-[1.12rem] leading-[1.7] font-normal text-slate-100 sm:text-xl sm:leading-[1.75]">
                {currentCard.kind === 'cloze' && currentCard.clozeSentence
                  ? renderClozeSentence(
                      currentCard.clozeSentence,
                      selectedCloze,
                      currentCard.targetChunk
                    )
                  : renderHighlightedSentence(currentCard.sentence, currentCard.targetChunk)}
              </p>
            </div>

            {/* Interactive Pedadogical Reveal / Cloze Options */}
            <div className="mt-6 space-y-3">
              {currentCard.kind === 'chunk' ? (
                <>
                  {revealStage >= 1 && (
                    <div className="rounded-2xl border border-indigo-400/25 bg-indigo-950/35 p-4 transition-all">
                      <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                        <Eye className="h-3.5 w-3.5" />
                        Plain-English Rephrase (L2)
                      </div>
                      <p className="text-sm leading-relaxed text-slate-200">
                        <span className="font-semibold text-indigo-200">
                          {currentCard.targetChunk}:{' '}
                        </span>
                        {currentCard.l2Rephrase}
                      </p>
                    </div>
                  )}

                  {revealStage >= 2 && (
                    <div
                      dir="rtl"
                      className="rounded-2xl border border-emerald-400/25 bg-emerald-950/30 p-4 text-right transition-all"
                    >
                      <div
                        dir="ltr"
                        className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300"
                      >
                        <Languages className="h-3.5 w-3.5" />
                        Contextual Translation (L1)
                      </div>
                      <p className="text-base font-medium leading-relaxed text-emerald-100">
                        {currentCard.l1Translation}
                      </p>
                    </div>
                  )}

                  {revealStage < 2 && (
                    <button
                      type="button"
                      onClick={() => setRevealStage((s) => (s < 2 ? ((s + 1) as 0 | 1 | 2) : s))}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/75 px-4 py-3.5 text-sm font-medium text-slate-200 transition hover:border-indigo-400/50 hover:bg-slate-800/80 active:scale-[0.99]"
                    >
                      {revealStage === 0 ? (
                        <>
                          <Eye className="h-4 w-4 text-indigo-400" />
                          <span>Tap for Plain-English Rephrase (L2)</span>
                        </>
                      ) : (
                        <>
                          <Languages className="h-4 w-4 text-emerald-400" />
                          <span>Still unclear? Tap for Hebrew (L1)</span>
                        </>
                      )}
                    </button>
                  )}
                </>
              ) : (
                <>
                  {/* Logic-Cloze 3-option pills */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {(currentCard.clozeOptions ?? []).map((opt) => {
                      const isChosen = selectedCloze?.phrase === opt.phrase;
                      let style =
                        'border-slate-700/80 bg-slate-900/75 text-slate-200 hover:border-cyan-400/50';
                      if (selectedCloze) {
                        if (opt.isCorrect) {
                          style =
                            'border-emerald-400/60 bg-emerald-500/20 text-emerald-100 ring-1 ring-emerald-400/40';
                        } else if (isChosen) {
                          style = 'border-rose-400/60 bg-rose-500/20 text-rose-100';
                        } else {
                          style = 'border-slate-800 bg-slate-900/40 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={opt.phrase}
                          type="button"
                          disabled={selectedCloze !== null}
                          onClick={() => setSelectedCloze(opt)}
                          className={`flex min-h-12 items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold transition active:scale-[0.98] ${style}`}
                        >
                          <span>{opt.phrase}</span>
                          {selectedCloze && opt.isCorrect && (
                            <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                          )}
                          {selectedCloze && isChosen && !opt.isCorrect && (
                            <XCircle className="h-4 w-4 text-rose-300" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedCloze && currentCard.clozeCategory && (
                    <div className="space-y-2 rounded-2xl border border-cyan-400/25 bg-cyan-950/25 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                          {CONNECTOR_CATEGORIES[currentCard.clozeCategory].label}
                        </span>
                        <span dir="rtl" className="text-sm font-medium text-emerald-200">
                          {currentCard.l1Translation}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-300">
                        {CONNECTOR_CATEGORIES[currentCard.clozeCategory].explanation}
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          </article>

          {/* Bottom Thumb Zone: FSRS Rating Buttons */}
          <div className="sticky bottom-[4.5rem] z-10">
            <div
              className={`grid grid-cols-4 gap-2 transition-opacity duration-200 ${
                isAnswerReady ? 'opacity-100' : 'pointer-events-none opacity-40'
              }`}
            >
              {FSRS_RATINGS.map(({ grade, label, shortcut }) => {
                const colorMap: Record<string, string> = {
                  Again:
                    'border-rose-500/35 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25',
                  Hard:
                    'border-amber-500/35 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25',
                  Good:
                    'border-indigo-500/40 bg-indigo-500/20 text-indigo-100 hover:bg-indigo-500/30',
                  Easy:
                    'border-emerald-500/35 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25',
                };
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={!isAnswerReady}
                    onClick={() => onRateCard(currentCard.id, grade)}
                    className={`flex min-h-14 flex-col items-center justify-center rounded-2xl border px-2 py-2.5 transition active:scale-95 ${colorMap[label]}`}
                  >
                    <span className="text-sm font-semibold">{label}</span>
                    <span className="mt-0.5 text-[11px] opacity-80">
                      {intervals ? intervals[grade] : ''}
                      <span className="hidden sm:inline"> · {shortcut}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
