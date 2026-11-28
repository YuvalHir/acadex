import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Check, Sparkles, Upload } from 'lucide-react';
import { CALIBRATION_ITEMS, computeCalibratedLevel } from '../engine/adaptiveEngine';
import type { PlayMood } from '../types';

interface OnboardingViewProps {
  onComplete: (result: {
    mood: PlayMood;
    calibratedLevel: number;
    knownLemmas: string[];
    goToIngest?: boolean;
  }) => void;
}

export function OnboardingView({ onComplete }: OnboardingViewProps) {
  const [step, setStep] = useState<'vibe' | 'calibrate'>('vibe');
  const [selectedMood, setSelectedMood] = useState<PlayMood>('sharp');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<
    Array<{ item: (typeof CALIBRATION_ITEMS)[number]; known: boolean }>
  >([]);

  const currentItem = CALIBRATION_ITEMS[index];

  const handleVibePick = (vibe: 'chill' | 'sharp' | 'upload') => {
    if (vibe === 'upload') {
      onComplete({
        mood: 'my_material',
        calibratedLevel: 5,
        knownLemmas: [],
        goToIngest: true,
      });
      return;
    }
    setSelectedMood(vibe);
    setStep('calibrate');
  };

  const handleCalibrationAnswer = (known: boolean) => {
    if (!currentItem) return;
    const nextAnswers = [...answers, { item: currentItem, known }];
    if (index + 1 < CALIBRATION_ITEMS.length) {
      setAnswers(nextAnswers);
      setIndex(index + 1);
      return;
    }

    const calibratedLevel = computeCalibratedLevel(selectedMood, nextAnswers);
    const knownLemmas = nextAnswers.filter((a) => a.known).map((a) => a.item.word.toLowerCase());
    onComplete({
      mood: selectedMood,
      calibratedLevel,
      knownLemmas,
      goToIngest: false,
    });
  };

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col justify-center py-6">
      <AnimatePresence mode="wait">
        {step === 'vibe' ? (
          <motion.div
            key="vibe"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="editorial-surface rounded-2xl p-6 sm:p-8"
          >
            <div className="mb-2 text-[11px] font-medium uppercase tracking-widest text-[var(--accent)]">
              30-Second Setup
            </div>
            <h1 className="font-editorial text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl">
              How do you want to start today?
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              No empty decks or setup chores. Pick a starting difficulty and we&apos;ll calibrate
              your feed in 6 quick taps.
            </p>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => handleVibePick('chill')}
                className="editorial-inset flex w-full items-center justify-between rounded-xl p-4 text-left transition hover:border-[var(--accent-border)] active:scale-[0.98]"
              >
                <div className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <div className="text-sm font-medium text-[var(--text-primary)]">
                      Chill — Everyday Fluency
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                      Short, readable sentences · NGSL Bands 2–3 &amp; light connectors
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              </button>

              <button
                type="button"
                onClick={() => handleVibePick('sharp')}
                className="editorial-inset flex w-full items-center justify-between rounded-xl p-4 text-left transition hover:border-[var(--accent-border)] active:scale-[0.98]"
              >
                <div className="flex items-start gap-3">
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <div className="text-sm font-medium text-[var(--text-primary)]">
                      Sharp — Academic Reading
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                      NAWL vocabulary, Logic-Cloze discourse markers &amp; science prose
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              </button>

              <button
                type="button"
                onClick={() => handleVibePick('upload')}
                className="editorial-inset flex w-full items-center justify-between rounded-xl p-4 text-left transition hover:border-[var(--accent-border)] active:scale-[0.98]"
              >
                <div className="flex items-start gap-3">
                  <Upload className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  <div>
                    <div className="text-sm font-medium text-[var(--text-primary)]">
                      Upload My Own Material
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                      Jump straight to PDF upload or paste an academic article
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="calibrate"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="editorial-surface rounded-2xl p-6 sm:p-8"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-widest text-[var(--accent)]">
                Quick Calibration
              </span>
              <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
                {index + 1} / {CALIBRATION_ITEMS.length}
              </span>
            </div>

            {/* 6-step hairline indicator */}
            <div className="mb-6 grid grid-cols-6 gap-1.5">
              {CALIBRATION_ITEMS.map((item, i) => (
                <div
                  key={item.id}
                  className="h-1 rounded-full transition-colors"
                  style={{
                    backgroundColor:
                      i <= index ? 'var(--accent)' : 'var(--border-hairline)',
                  }}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              {currentItem && (
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4"
                >
                  <div className="font-mono-tabular inline-block rounded-md border border-[var(--border-hairline)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
                    {currentItem.tierLabel}
                  </div>

                  <div className="font-editorial text-3xl font-medium tracking-tight text-[var(--text-primary)]">
                    {currentItem.word}
                  </div>

                  <p className="font-editorial text-lg leading-relaxed text-[var(--text-muted)]">
                    &ldquo;{currentItem.sample}&rdquo;
                  </p>

                  <div className="text-xs text-[var(--text-muted)]">
                    Hint: {currentItem.gloss}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleCalibrationAnswer(false)}
                className="editorial-inset min-h-12 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)] active:scale-[0.97]"
              >
                Learn it
              </button>

              <button
                type="button"
                onClick={() => handleCalibrationAnswer(true)}
                className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
              >
                <Check className="h-4 w-4" />
                <span>Know it</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
