import { useCallback, useEffect, useState } from 'react';
import { FilePlus2, Home, Settings } from 'lucide-react';
import type { Grade } from 'ts-fsrs';
import { HomeView } from './components/HomeView';
import { IngestView } from './components/IngestView';
import { OnboardingView } from './components/OnboardingView';
import { PlayView } from './components/PlayView';
import { VaultView } from './components/VaultView';
import { wordKey } from './engine/wordEngine';
import { SettingsView } from './components/SettingsView';
import { adjustLevelOnAnswer, getCefrBand } from './engine/adaptiveEngine';
import { addDiscoveryToDeck } from './engine/discovery';
import { runHybridExtraction, type ExtractionStats } from './engine/extractor';
import { initAcadexCard, scheduleAcadexCard } from './engine/fsrsService';
import {
  clearAllAcadexData,
  DEFAULT_ADAPTIVE_STATE,
  DEFAULT_SETTINGS,
  loadAdaptiveState,
  loadCards,
  loadKnownWords,
  loadOnboarded,
  loadReviewStats,
  saveReviewStats,
  loadSettings,
  recordReviewCompletion,
  saveAdaptiveState,
  saveCards,
  saveKnownWords,
  saveOnboarded,
  saveSettings,
  type ReviewStats,
} from './storage/acadexStorage';
import type {
  AcademicCardContent,
  AcadexCard,
  AcadexSettings,
  AdaptiveState,
  CandidateCard,
  GameMode,
  PlayMood,
  StarterPack,
} from './types';

type TabId = 'home' | 'ingest' | 'settings';

export function App() {
  const [onboarded, setOnboarded] = useState<boolean>(() => loadOnboarded());
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [session, setSession] = useState<{ mode: GameMode } | null>(null);
  const [showVault, setShowVault] = useState(false);
  const [cards, setCards] = useState<AcadexCard[]>(() => loadCards());
  const [knownWords, setKnownWords] = useState<Set<string>>(() => loadKnownWords());
  const [settings, setSettings] = useState<AcadexSettings>(() => loadSettings());
  const [adaptive, setAdaptive] = useState<AdaptiveState>(() => loadAdaptiveState());
  const [stats, setStats] = useState<ReviewStats>(() => loadReviewStats());
  const [levelShiftToast, setLevelShiftToast] = useState<string | null>(null);

  const [triageQueue, setTriageQueue] = useState<CandidateCard[]>([]);
  const [extractionStats, setExtractionStats] = useState<ExtractionStats | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractError, setExtractError] = useState<string | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyResolvedTheme = () => {
      const resolvedDark =
        settings.theme === 'dark' || (settings.theme === 'auto' && media.matches);
      const root = document.documentElement;
      root.classList.toggle('dark', resolvedDark);
      root.classList.toggle('light', !resolvedDark);

      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute('content', resolvedDark ? '#09090B' : '#FAF9F6');
      }
    };

    applyResolvedTheme();
    if (settings.theme === 'auto') {
      media.addEventListener('change', applyResolvedTheme);
      return () => media.removeEventListener('change', applyResolvedTheme);
    }
  }, [settings.theme]);

  const handleCompleteOnboarding = useCallback(
    (result: {
      mood: PlayMood;
      calibratedLevel: number;
      knownLemmas: string[];
      goToIngest?: boolean;
    }) => {
      if (result.knownLemmas.length > 0) {
        setKnownWords((prev) => {
          const next = new Set(prev);
          for (const w of result.knownLemmas) next.add(w);
          saveKnownWords(next);
          return next;
        });
      }

      const nextAdaptive: AdaptiveState = {
        ...adaptive,
        userLevel: result.calibratedLevel,
        preferredMood: result.mood,
        correctStreak: 0,
        missStreak: 0,
        comboCount: 0,
      };
      setAdaptive(nextAdaptive);
      saveAdaptiveState(nextAdaptive);
      setOnboarded(true);
      saveOnboarded(true);
      setActiveTab(result.goToIngest ? 'ingest' : 'home');
    },
    [adaptive]
  );

  const handleRecordAnswer = useCallback(
    (params: {
      cardContent: AcademicCardContent;
      grade: Grade;
      wasCorrect: boolean;
      xpGain?: number;
      overrideExistingCardId?: string;
    }): AcadexCard => {
      const { cardContent, grade, wasCorrect, xpGain = 0, overrideExistingCardId } = params;

      // Compute the saved card synchronously: callers need it immediately, and
      // React is not guaranteed to run the setCards updater eagerly.
      const key = wordKey(cardContent);
      const existing =
        cards.find((c) => c.id === cardContent.id) ?? cards.find((c) => wordKey(c) === key);
      const baseCard = existing
        ? overrideExistingCardId && 'fsrs' in cardContent
          ? (cardContent as AcadexCard)
          : existing
        : initAcadexCard(cardContent);
      const savedCard = scheduleAcadexCard(baseCard, grade);

      setCards((prev) => {
        const existingIdx = prev.findIndex((c) => c.id === cardContent.id || wordKey(c) === key);
        const next =
          existingIdx !== -1
            ? prev.map((c, idx) => (idx === existingIdx ? savedCard : c))
            : [...prev, savedCard];
        saveCards(next);
        return next;
      });

      if (!overrideExistingCardId) {
        setStats(recordReviewCompletion());
        setAdaptive((prev) => {
          const { nextState, levelDelta } = adjustLevelOnAnswer(prev, wasCorrect, xpGain);
          saveAdaptiveState(nextState);
          if (levelDelta !== 0) {
            const cefr = getCefrBand(nextState.userLevel);
            const label =
              levelDelta > 0
                ? `Level Up · ${nextState.userLevel.toFixed(1)} (${cefr})`
                : `Level · ${nextState.userLevel.toFixed(1)} (${cefr})`;
            setLevelShiftToast(label);
            window.setTimeout(() => setLevelShiftToast(null), 2400);
          }
          return nextState;
        });
      }

      return savedCard;
    },
    [cards]
  );

  // Enter the unified feed from the Home Hub; `mode` is the filter pill (Mix by default)
  const handleStartSession = useCallback((mode: GameMode) => {
    setSession({ mode });
  }, []);

  // Discovery "Save" adds the insight to the FSRS deck without touching quiz stats
  const handleSaveDiscovery = useCallback((cardContent: AcademicCardContent) => {
    setCards((prev) => {
      const next = addDiscoveryToDeck(prev, cardContent);
      if (next !== prev) saveCards(next);
      return next;
    });
  }, []);

  const handleToggleSound = useCallback(() => {
    setSettings((prev) => {
      const next = { ...prev, soundEnabled: !prev.soundEnabled };
      saveSettings(next);
      return next;
    });
  }, []);

  const handleExtractText = useCallback(
    async (rawText: string, sourceTag: string) => {
      setIsExtracting(true);
      setExtractError(null);
      try {
        const existingLemmas = new Set(cards.map((c) => c.targetLemma.toLowerCase()));
        const result = await runHybridExtraction(
          rawText,
          knownWords,
          settings,
          existingLemmas,
          sourceTag
        );

        if (result.candidates.length === 0) {
          setExtractError('No new cards detected. Try another passage.');
          return;
        }

        setTriageQueue(
          result.candidates.map((c) => ({
            ...c,
            isUserMaterial: true,
            difficultyLevel: c.kind === 'cloze' ? 7 : 7.5,
          }))
        );
        setExtractionStats(result.stats);
      } catch (err) {
        setExtractError(err instanceof Error ? err.message : 'Extraction failed.');
      } finally {
        setIsExtracting(false);
      }
    },
    [cards, knownWords, settings]
  );

  const handleLoadStarterPack = useCallback(
    (pack: StarterPack) => {
      const existingIds = new Set(cards.map((c) => c.id));
      const candidates: CandidateCard[] = pack.precomputedCards
        .filter((c) => !existingIds.has(c.id) && !knownWords.has(c.targetLemma.toLowerCase()))
        .map((c) => ({
          ...c,
          isUserMaterial: true,
          difficultyLevel: c.kind === 'cloze' ? 7 : 8,
          enriched: true,
          score: 100,
          detectedTokens: [c.targetLemma],
        }));

      if (candidates.length === 0) {
        handleStartSession('mix');
        return;
      }

      setTriageQueue(candidates);
      setExtractionStats({
        totalSentences: pack.precomputedCards.length,
        clozeCount: candidates.filter((c) => c.kind === 'cloze').length,
        chunkCount: candidates.filter((c) => c.kind === 'chunk').length,
        filteredTooEasy: 0,
        filteredTooDense: 0,
        llmEnriched: true,
      });
    },
    [cards, knownWords, handleStartSession]
  );

  const handleMarkKnown = useCallback((candidate: CandidateCard) => {
    const lemma = candidate.targetLemma.toLowerCase();
    setKnownWords((prev) => {
      const next = new Set(prev);
      next.add(lemma);
      saveKnownWords(next);
      return next;
    });
    setTriageQueue((prev) => prev.filter((c) => c.id !== candidate.id));
  }, []);

  const handleAddToDeck = useCallback((candidate: CandidateCard) => {
    const newCard = initAcadexCard({
      id: candidate.id,
      kind: candidate.kind,
      sentence: candidate.sentence,
      sentences: candidate.sentences,
      everyday: candidate.everyday,
      pos: candidate.pos,
      trueMeaningPair: candidate.trueMeaningPair,
      targetChunk: candidate.targetChunk,
      targetLemma: candidate.targetLemma,
      l2Rephrase: candidate.l2Rephrase,
      l1Translation: candidate.l1Translation,
      sourceTag: candidate.sourceTag,
      isUserMaterial: true,
      difficultyLevel: candidate.difficultyLevel ?? 7,
      track: candidate.kind === 'cloze' ? 'connectors' : 'nawl',
      clozeSentence: candidate.clozeSentence,
      clozeCategory: candidate.clozeCategory,
      clozeOptions: candidate.clozeOptions,
      synonymOptions: candidate.synonymOptions,
    });

    setCards((prev) => {
      if (prev.some((c) => c.id === newCard.id || wordKey(c) === wordKey(newCard))) return prev;
      const next = [...prev, newCard];
      saveCards(next);
      return next;
    });
    setTriageQueue((prev) => prev.filter((c) => c.id !== candidate.id));
  }, []);

  const handleSkipTriage = useCallback((candidate: CandidateCard) => {
    setTriageQueue((prev) => prev.filter((c) => c.id !== candidate.id));
  }, []);

  const handleUpdateSettings = useCallback((next: AcadexSettings) => {
    setSettings(next);
    saveSettings(next);
  }, []);

  const handleUpdateKnownWords = useCallback((next: Set<string>) => {
    setKnownWords(next);
    saveKnownWords(next);
  }, []);

  const handleImportAll = useCallback(
    (data: {
      cards: AcadexCard[];
      knownWords: Set<string>;
      settings: AcadexSettings;
      adaptive?: AdaptiveState;
      reviewStats?: ReviewStats;
    }) => {
      setCards(data.cards);
      setKnownWords(data.knownWords);
      setSettings(data.settings);
      saveCards(data.cards);
      saveKnownWords(data.knownWords);
      saveSettings(data.settings);
      if (data.adaptive) {
        setAdaptive(data.adaptive);
        saveAdaptiveState(data.adaptive);
      }
      if (data.reviewStats) {
        saveReviewStats(data.reviewStats);
        setStats(loadReviewStats());
      }
      // A restored backup means the user already onboarded: skip the calibration screen.
      saveOnboarded(true);
      setOnboarded(true);
    },
    []
  );

  const handleResetAll = useCallback(() => {
    clearAllAcadexData();
    setCards([]);
    setKnownWords(new Set());
    setSettings({ ...DEFAULT_SETTINGS });
    setAdaptive({ ...DEFAULT_ADAPTIVE_STATE });
    setStats(loadReviewStats());
    setTriageQueue([]);
    setExtractionStats(null);
    setOnboarded(false);
  }, []);

  const navItems: Array<{
    id: TabId;
    label: string;
    icon: typeof Home;
    badge?: number;
  }> = [
    { id: 'home', label: 'Home', icon: Home },
    {
      id: 'ingest',
      label: 'Upload',
      icon: FilePlus2,
      badge: triageQueue.length > 0 ? triageQueue.length : undefined,
    },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <main className="pt-safe mx-auto max-w-2xl px-4 pb-[calc(6.5rem+env(safe-area-inset-bottom))]">
        {/* In-flow spacer keeps the original header position (pt-1 + h-6 row + mb-2). */}
        <div aria-hidden="true" className="h-[calc(0.25rem+1.5rem+0.5rem)]" />
        {/* Fixed, full-width, opaque header flush with the top edge (WebKit fixed-edge experiment). */}
        <header className="pt-safe fixed inset-x-0 top-0 z-20 bg-[var(--bg-canvas)] pb-2">
          <div className="mx-auto flex max-w-2xl items-center justify-between px-4 pt-1">
            <div className="flex h-6 items-center gap-2">
              <div className="editorial-surface flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-semibold text-[var(--text-primary)]">
                A<span className="text-[var(--accent)]">.</span>
              </div>
              <span className="text-sm font-medium tracking-tight text-[var(--text-primary)]">
                Acadex
              </span>
            </div>
            <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
              {cards.length} saved
            </span>
          </div>
        </header>

        {!onboarded ? (
          <OnboardingView onComplete={handleCompleteOnboarding} onRestore={handleImportAll} />
        ) : (
          <>
            {activeTab === 'home' && showVault && (
              <VaultView cards={cards} onBack={() => setShowVault(false)} />
            )}

            {activeTab === 'home' && !showVault && (
              <HomeView
                cards={cards}
                adaptive={adaptive}
                stats={stats}
                onStartSession={handleStartSession}
                onOpenVault={() => setShowVault(true)}
              />
            )}

            {activeTab === 'ingest' && (
              <IngestView
                settings={settings}
                isExtracting={isExtracting}
                errorMsg={extractError}
                triageQueue={triageQueue}
                triageStats={extractionStats}
                onExtractText={handleExtractText}
                onLoadStarterPack={handleLoadStarterPack}
                onMarkKnown={handleMarkKnown}
                onAddToDeck={handleAddToDeck}
                onSkipTriage={handleSkipTriage}
                onClearTriage={() => {
                  setTriageQueue([]);
                  setExtractionStats(null);
                }}
                onFinishToPlay={() => {
                  handleStartSession('mix');
                }}
                onOpenSettings={() => setActiveTab('settings')}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView
                settings={settings}
                adaptive={adaptive}
                cards={cards}
                knownWords={knownWords}
                onUpdateSettings={handleUpdateSettings}
                onUpdateKnownWords={handleUpdateKnownWords}
                onRecalibrate={() => {
                  saveOnboarded(false);
                  setOnboarded(false);
                }}
                onImportAll={handleImportAll}
                onResetAll={handleResetAll}
              />
            )}
          </>
        )}
      </main>

      {onboarded && !session && (
        <nav
          aria-label="Primary navigation"
          className="editorial-nav fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-30 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-2xl px-2 py-1.5"
        >
          <div className="flex items-center justify-around">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setShowVault(false);
                  }}
                  className="relative flex min-w-16 flex-col items-center gap-1 rounded-xl px-4 py-1.5 text-[11px] font-medium transition active:scale-[0.97]"
                  style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}
                >
                  <div className="relative">
                    <Icon className="h-[18px] w-[18px]" />
                    {typeof item.badge === 'number' && item.badge > 0 && (
                      <span
                        className="font-mono-tabular absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold"
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-contrast)',
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Focus Session overlay: hides the bottom nav and all hub chrome */}
      {onboarded && session && (
        <div className="fixed inset-0 z-40 flex h-dvh flex-col overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
          <main className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <PlayView
              cards={cards}
              knownWords={knownWords}
              adaptive={adaptive}
              settings={settings}
              levelShiftToast={levelShiftToast}
              initialMode={session.mode}
              onExit={() => setSession(null)}
              onSaveDiscovery={handleSaveDiscovery}
              onToggleSound={handleToggleSound}
              onRecordAnswer={handleRecordAnswer}
              onGoToIngest={() => {
                setSession(null);
                setActiveTab('ingest');
              }}
            />
          </main>
        </div>
      )}
    </div>
  );
}

export default App;
