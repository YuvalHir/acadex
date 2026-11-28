import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  Volume2,
  X,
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
      <mark className="rounded-sm border-b border-[#F59E0B]/50 bg-[#F59E0B]/12 px-1 py-0.5 font-medium text-[#F59E0B]">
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
  const blankText = filled ?? (selectedOption ? correctPhrase : '________');

  return (
    <>
      {parts[0]}
      <span
        className={`mx-1 inline-flex items-center rounded px-2 py-0.5 font-medium transition-colors ${
          !selectedOption
            ? 'border border-dashed border-[#F59E0B]/50 bg-[#F59E0B]/10 text-[#F59E0B]'
            : selectedOption.isCorrect
              ? 'border border-[#10B981]/40 bg-[#10B981]/12 text-[#10B981]'
              : 'border border-[#F43F5E]/40 bg-[#F43F5E]/12 text-[#F43F5E]'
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
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    setRevealStage(0);
    setSelectedCloze(null);
    setIsSpeaking(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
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
    const voices = window.speechSynthesis.getVoices();
    const enUs = voices.find((v) => v.lang.toLowerCase().startsWith('en-us'));
    if (enUs) utter.voice = enUs;
    utter.lang = 'en-US';
    utter.rate = 0.94;
    utter.onstart = () => setIsSpeaking(true);
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const progressPct = Math.min(100, Math.round((stats.reviewedToday / Math.max(1, dailyGoal)) * 100));

  return (
    <div className="flex min-h-[calc(100dvh-9.5rem)] flex-col justify-between gap-6">
      {/* Minimal Progress Hairline */}
      <div className="space-y-2 pt-1">
        <div className="flex items-center justify-between text-xs">
          <div className="font-mono-tabular flex items-center gap-2.5 text-[#8E8E93]">
            <span>{stats.streakDays}d streak</span>
            <span className="text-white/20">/</span>
            <span>
              {stats.reviewedToday}/{dailyGoal} today
            </span>
          </div>
          <div className="font-mono-tabular text-[#8E8E93]">
            <span className="font-medium text-[#F4F4F5]">{dueCards.length}</span> due
          </div>
        </div>
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
          <div
            className="h-full bg-[#F59E0B] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main Card Surface */}
      {!currentCard ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="obsidian-surface my-auto flex flex-col items-center rounded-2xl p-6 text-center sm:p-8"
        >
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-[#09090B] text-[#F59E0B]">
            <BookOpenCheck className="h-5 w-5" />
          </div>

          {totalCards === 0 ? (
            <>
              <h1 className="text-xl font-medium tracking-tight text-[#F4F4F5]">
                Academic Reading, Isolated
              </h1>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#8E8E93]">
                Train discourse connectors and high-utility academic chunks without dual cognitive
                load. Begin with a curated pack or ingest your own paper.
              </p>

              <div className="mt-6 grid w-full gap-2.5 sm:grid-cols-3">
                {STARTER_PACKS.map((pack) => (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => onLoadStarterPack(pack)}
                    className="flex flex-col items-start rounded-xl border border-white/[0.08] bg-[#09090B] p-3.5 text-left transition hover:border-[#F59E0B]/40 active:scale-[0.97]"
                  >
                    <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#F59E0B]">
                      {pack.domain}
                    </span>
                    <span className="mt-1 text-sm font-medium text-[#F4F4F5]">{pack.title}</span>
                    <span className="font-mono-tabular mt-1 text-xs text-[#8E8E93]">
                      {pack.precomputedCards.length} cards
                    </span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onGoToIngest}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-transform hover:brightness-105 active:scale-[0.97]"
              >
                <span>Ingest Text or PDF</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <h1 className="text-xl font-medium tracking-tight text-[#F4F4F5]">Session Complete</h1>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#8E8E93]">
                All due cards are reviewed ({totalCards} total in your FSRS deck). Ingest a paper or
                PDF to mine new <span className="font-mono-tabular text-[#F4F4F5]">i+1</span>{' '}
                sentences.
              </p>
              <button
                type="button"
                onClick={onGoToIngest}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-transform hover:brightness-105 active:scale-[0.97]"
              >
                <span>Ingest New Material</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )}
        </motion.div>
      ) : (
        <div className="flex flex-1 flex-col justify-between gap-5">
          <AnimatePresence mode="wait">
            <motion.article
              key={currentCard.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="obsidian-surface flex flex-1 flex-col justify-between rounded-2xl p-6 sm:p-8"
            >
              <div>
                {/* Minimal Card Header */}
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-widest">
                    <span className="text-[#F59E0B]">
                      {currentCard.kind === 'cloze' ? 'Logic-Cloze' : 'Academic Chunk'}
                    </span>
                    {currentCard.sourceTag && (
                      <>
                        <span className="text-white/15">•</span>
                        <span className="truncate text-[#8E8E93]">{currentCard.sourceTag}</span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => speakSentence(currentCard.sentence)}
                    aria-label="Listen to sentence"
                    title="Listen (en-US)"
                    className={`rounded-lg border p-2 transition active:scale-[0.97] ${
                      isSpeaking
                        ? 'border-[#F59E0B]/50 bg-[#F59E0B]/10 text-[#F59E0B]'
                        : 'border-white/[0.08] bg-[#09090B] text-[#8E8E93] hover:text-[#F4F4F5]'
                    }`}
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                {/* Editorial Sentence Body */}
                <p className="font-editorial text-[20px] leading-[1.6] text-[#F4F4F5] sm:text-[21px]">
                  {currentCard.kind === 'cloze' && currentCard.clozeSentence
                    ? renderClozeSentence(
                        currentCard.clozeSentence,
                        selectedCloze,
                        currentCard.targetChunk
                      )
                    : renderHighlightedSentence(currentCard.sentence, currentCard.targetChunk)}
                </p>
              </div>

              {/* Graduated Reveal / Logic-Cloze Interactions */}
              <div className="mt-8 space-y-3">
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
                          <div className="rounded-xl border border-white/[0.08] bg-[#09090B] p-4">
                            <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#8E8E93]">
                              Plain-English Rephrase (L2)
                            </div>
                            <p className="text-sm leading-relaxed text-[#F4F4F5]">
                              <span className="font-medium text-[#F59E0B]">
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
                            className="rounded-xl border border-[#10B981]/25 bg-[#10B981]/[0.06] p-4 text-right"
                          >
                            <div
                              dir="ltr"
                              className="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#10B981]"
                            >
                              Contextual Translation (L1)
                            </div>
                            <p className="text-base font-medium leading-relaxed text-[#F4F4F5]">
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
                        className="flex w-full items-center justify-center rounded-xl border border-white/[0.08] bg-[#09090B] px-4 py-3 text-sm font-medium text-[#F4F4F5] transition hover:border-[#F59E0B]/40 active:scale-[0.97]"
                      >
                        {revealStage === 0
                          ? 'Tap for Plain-English Rephrase (L2)'
                          : 'Still unclear? Tap for Hebrew (L1)'}
                      </button>
                    )}
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {(currentCard.clozeOptions ?? []).map((opt) => {
                        const isChosen = selectedCloze?.phrase === opt.phrase;
                        let style =
                          'border-white/[0.08] bg-[#09090B] text-[#F4F4F5] hover:border-[#F59E0B]/40';
                        if (selectedCloze) {
                          if (opt.isCorrect) {
                            style = 'border-[#10B981]/50 bg-[#10B981]/12 text-[#10B981]';
                          } else if (isChosen) {
                            style = 'border-[#F43F5E]/50 bg-[#F43F5E]/12 text-[#F43F5E]';
                          } else {
                            style = 'border-white/[0.04] bg-[#09090B]/60 text-[#8E8E93]/50';
                          }
                        }

                        return (
                          <button
                            key={opt.phrase}
                            type="button"
                            disabled={selectedCloze !== null}
                            onClick={() => setSelectedCloze(opt)}
                            className={`flex min-h-12 items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition active:scale-[0.97] ${style}`}
                          >
                            <span>{opt.phrase}</span>
                            {selectedCloze && opt.isCorrect && <Check className="h-4 w-4" />}
                            {selectedCloze && isChosen && !opt.isCorrect && (
                              <X className="h-4 w-4" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <AnimatePresence initial={false}>
                      {selectedCloze && currentCard.clozeCategory && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-1.5 rounded-xl border border-white/[0.08] bg-[#09090B] p-4">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B]">
                                {CONNECTOR_CATEGORIES[currentCard.clozeCategory].label}
                              </span>
                              <span dir="rtl" className="text-sm font-medium text-[#10B981]">
                                {currentCard.l1Translation}
                              </span>
                            </div>
                            <p className="text-xs leading-relaxed text-[#8E8E93]">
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

          {/* Bottom FSRS Rating Controls */}
          <div className="shrink-0">
            <div
              className={`grid grid-cols-4 gap-2 transition-opacity duration-200 ${
                isAnswerReady ? 'opacity-100' : 'pointer-events-none opacity-35'
              }`}
            >
              {FSRS_RATINGS.map(({ grade, label, shortcut }) => {
                const hoverClass: Record<string, string> = {
                  Again: 'hover:border-[#F43F5E]/50 hover:text-[#F43F5E]',
                  Hard: 'hover:border-[#F59E0B]/50 hover:text-[#F59E0B]',
                  Good: 'border-[#F59E0B]/30 hover:border-[#F59E0B]',
                  Easy: 'hover:border-[#10B981]/50 hover:text-[#10B981]',
                };
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={!isAnswerReady}
                    onClick={() => onRateCard(currentCard.id, grade)}
                    className={`obsidian-surface flex min-h-14 flex-col items-center justify-center rounded-xl px-2 py-2 text-[#F4F4F5] transition active:scale-[0.97] ${hoverClass[label]}`}
                  >
                    <span className="text-xs font-medium sm:text-sm">{label}</span>
                    <span className="font-mono-tabular mt-0.5 text-[11px] text-[#8E8E93]">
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
