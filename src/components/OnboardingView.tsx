import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'framer-motion';
import { ArrowRight, BookOpen, Check, Sparkles, Upload, Volume2, X } from 'lucide-react';
import {
  CALIBRATION_STEP_COUNT,
  getCefrBand,
  pickNextCalibrationItem,
  stepCalibrationLevel,
  type CalibrationItem,
} from '../engine/adaptiveEngine';
import { useSpeechSynthesis } from '../engine/ttsService';
import { parseImportPayload, type ReviewStats } from '../storage/acadexStorage';
import type { AcadexCard, AcadexSettings, AdaptiveState, PlayMood } from '../types';

export interface RestoredBackup {
  cards: AcadexCard[];
  knownWords: Set<string>;
  settings: AcadexSettings;
  adaptive?: AdaptiveState;
  reviewStats?: ReviewStats;
}

interface OnboardingViewProps {
  onRestore?: (data: RestoredBackup) => void;
  onComplete: (result: {
    mood: PlayMood;
    calibratedLevel: number;
    knownLemmas: string[];
    goToIngest?: boolean;
  }) => void;
}

function TinderCalibrationCard({
  item,
  isSpeaking,
  onSpeak,
  onAnswer,
}: {
  item: CalibrationItem;
  isSpeaking: boolean;
  onSpeak: () => void;
  onAnswer: (known: boolean) => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-9, 0, 9]);
  const rightOpacity = useTransform(x, [20, 110], [0, 1]);
  const leftOpacity = useTransform(x, [-110, -20], [1, 0]);
  const cardBg = useTransform(
    x,
    [-160, 0, 160],
    ['rgba(244, 63, 94, 0.08)', 'var(--bg-surface)', 'rgba(16, 185, 129, 0.08)']
  );

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > 80 || info.velocity.x > 380) {
      onAnswer(true);
    } else if (info.offset.x < -80 || info.velocity.x < -380) {
      onAnswer(false);
    }
  };

  return (
    <motion.div
      style={{ x, rotate, backgroundColor: cardBg }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.14 } }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className="editorial-surface relative flex flex-1 cursor-grab flex-col justify-between rounded-2xl p-5 select-none active:cursor-grabbing sm:p-6"
    >
      <motion.div
        style={{ opacity: rightOpacity }}
        className="pointer-events-none absolute top-4 right-4 rounded-lg border border-[#10B981]/50 bg-[#10B981]/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--success)]"
      >
        Know it
      </motion.div>
      <motion.div
        style={{ opacity: leftOpacity }}
        className="pointer-events-none absolute top-4 left-4 rounded-lg border border-[#F43F5E]/50 bg-[#F43F5E]/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--danger)]"
      >
        Learn it
      </motion.div>

      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-tabular rounded-md border border-[var(--border-hairline)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
          {item.tierLabel}
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSpeak();
          }}
          aria-label="Listen"
          className={`rounded-lg border p-2 transition active:scale-[0.97] ${
            isSpeaking
              ? 'animate-pulse border-[var(--accent-border)] bg-[var(--accent-tint)] text-[var(--accent)]'
              : 'editorial-inset text-[var(--text-muted)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Volume2 className="h-4 w-4" />
        </button>
      </div>

      <div className="my-auto space-y-2.5 py-3">
        <div className="font-editorial text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {item.word}
        </div>
        <p className="font-editorial text-lg leading-relaxed text-[var(--text-muted)]">
          &ldquo;{item.sample}&rdquo;
        </p>
      </div>

      <div
        className="border-t pt-3 text-xs text-[var(--text-muted)]"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <span className="text-[var(--text-primary)]">{item.gloss}</span>
      </div>
    </motion.div>
  );
}

export function OnboardingView({ onComplete, onRestore }: OnboardingViewProps) {
  const restoreInputRef = useRef<HTMLInputElement>(null);
  const [restoreError, setRestoreError] = useState<string | null>(null);
  const handleRestoreFile = async (file: File | undefined) => {
    if (!file || !onRestore) return;
    try {
      onRestore(parseImportPayload(await file.text()));
    } catch (err) {
      setRestoreError(err instanceof Error ? err.message : 'Restore failed.');
    }
  };
  const [step, setStep] = useState<'vibe' | 'calibrate'>('vibe');
  const [selectedMood, setSelectedMood] = useState<PlayMood>('sharp');
  const [liveLevel, setLiveLevel] = useState<number>(4.0);
  const [stepIndex, setStepIndex] = useState(0);
  const [seenIds, setSeenIds] = useState<Set<string>>(() => new Set());
  const [knownLemmas, setKnownLemmas] = useState<string[]>([]);
  const [currentItem, setCurrentItem] = useState<CalibrationItem | null>(() =>
    pickNextCalibrationItem(4.0, new Set())
  );

  const { isSpeaking, speak, stop } = useSpeechSynthesis();

  const handleVibePick = (vibe: 'chill' | 'sharp' | 'upload') => {
    if (vibe === 'upload') {
      onComplete({
        mood: 'my_material',
        calibratedLevel: 5.0,
        knownLemmas: [],
        goToIngest: true,
      });
      return;
    }
    const startLvl = 4.0;
    const initialSet = new Set<string>();
    const first = pickNextCalibrationItem(startLvl, initialSet);
    setSelectedMood(vibe);
    setLiveLevel(startLvl);
    setStepIndex(0);
    setSeenIds(initialSet);
    setKnownLemmas([]);
    setCurrentItem(first);
    setStep('calibrate');
  };

  const handleCalibrationAnswer = (known: boolean) => {
    if (!currentItem) return;
    stop();

    const nextLevel = stepCalibrationLevel(liveLevel, known);
    const nextKnown = known
      ? [...knownLemmas, currentItem.word.toLowerCase()]
      : knownLemmas;
    const nextSeen = new Set(seenIds);
    nextSeen.add(currentItem.id);

    const nextIdx = stepIndex + 1;
    const nextItem =
      nextIdx < CALIBRATION_STEP_COUNT
        ? pickNextCalibrationItem(nextLevel, nextSeen)
        : null;

    if (!nextItem || nextIdx >= CALIBRATION_STEP_COUNT) {
      onComplete({
        mood: selectedMood,
        calibratedLevel: nextLevel,
        knownLemmas: nextKnown,
        goToIngest: false,
      });
      return;
    }

    setLiveLevel(nextLevel);
    setKnownLemmas(nextKnown);
    setSeenIds(nextSeen);
    setStepIndex(nextIdx);
    setCurrentItem(nextItem);
  };

  const cefr = getCefrBand(liveLevel);

  return (
    <div className="flex flex-1 flex-col justify-center py-2">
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
            <h1 className="font-editorial text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Pick your starting pace
            </h1>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => handleVibePick('chill')}
                className="editorial-inset flex w-full items-center justify-between rounded-xl p-4 text-left transition hover:border-[var(--accent-border)] active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <div className="text-sm font-medium text-[var(--text-primary)]">Chill</div>
                    <div className="text-xs text-[var(--text-muted)]">Everyday fluency</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              </button>

              <button
                type="button"
                onClick={() => handleVibePick('sharp')}
                className="editorial-inset flex w-full items-center justify-between rounded-xl p-4 text-left transition hover:border-[var(--accent-border)] active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <BookOpen className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <div className="text-sm font-medium text-[var(--text-primary)]">Sharp</div>
                    <div className="text-xs text-[var(--text-muted)]">Academic &amp; tech</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              </button>

              <button
                type="button"
                onClick={() => handleVibePick('upload')}
                className="editorial-inset flex w-full items-center justify-between rounded-xl p-4 text-left transition hover:border-[var(--accent-border)] active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <Upload className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  <div>
                    <div className="text-sm font-medium text-[var(--text-primary)]">My Material</div>
                    <div className="text-xs text-[var(--text-muted)]">Upload PDF or text</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              </button>
            </div>

            {onRestore && (
              <div className="mt-4 border-t border-[var(--border-hairline)] pt-4">
                <button
                  type="button"
                  onClick={() => restoreInputRef.current?.click()}
                  className="w-full rounded-xl py-2 text-center text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
                >
                  Restore from backup file
                </button>
                <input
                  ref={restoreInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={(e) => handleRestoreFile(e.target.files?.[0])}
                  className="hidden"
                />
                {restoreError && (
                  <div className="mt-2 text-center text-xs text-[var(--danger)]">{restoreError}</div>
                )}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="calibrate"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="flex min-h-[calc(100dvh-7rem)] flex-col justify-between gap-3"
          >
            <div className="space-y-2">
              <div className="editorial-surface flex items-center justify-between rounded-xl px-4 py-2.5">
                <motion.div
                  key={`${liveLevel}-${cefr}`}
                  initial={{ scale: 1.08, opacity: 0.7 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  className="font-mono-tabular flex items-baseline gap-2"
                >
                  <span className="text-base font-semibold text-[var(--accent)]">
                    Lv {liveLevel.toFixed(1)}
                  </span>
                  <span className="text-xs font-medium text-[var(--text-primary)]">{cefr}</span>
                </motion.div>

                <div className="font-mono-tabular text-xs font-medium text-[var(--text-muted)]">
                  {stepIndex + 1} / {CALIBRATION_STEP_COUNT}
                </div>
              </div>

              <div className="grid grid-cols-10 gap-1">
                {Array.from({ length: CALIBRATION_STEP_COUNT }).map((_, i) => (
                  <div
                    key={i}
                    className="h-1 rounded-full transition-colors"
                    style={{
                      backgroundColor:
                        i <= stepIndex ? 'var(--accent)' : 'var(--border-hairline)',
                    }}
                  />
                ))}
              </div>

              <div className="text-center text-[11px] text-[var(--text-muted)]">
                ← Swipe Left: Don&apos;t know &nbsp;|&nbsp; Swipe Right: Know it →
              </div>
            </div>

            <div className="relative flex flex-1 flex-col">
              <AnimatePresence mode="wait">
                {currentItem && (
                  <TinderCalibrationCard
                    key={currentItem.id}
                    item={currentItem}
                    isSpeaking={isSpeaking}
                    onSpeak={() => speak(`${currentItem.word}. ${currentItem.sample}`)}
                    onAnswer={handleCalibrationAnswer}
                  />
                )}
              </AnimatePresence>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleCalibrationAnswer(false)}
                className="editorial-surface flex min-h-13 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--danger)] active:scale-[0.97]"
              >
                <X className="h-4 w-4 text-[var(--danger)]" />
                <span>Don&apos;t know</span>
              </button>

              <button
                type="button"
                onClick={() => handleCalibrationAnswer(true)}
                className="flex min-h-13 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition active:scale-[0.97]"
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
