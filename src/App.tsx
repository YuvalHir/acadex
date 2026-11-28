import { useCallback, useMemo, useState } from 'react';
import { BookOpen, FilePlus2, Layers, Settings } from 'lucide-react';
import type { Grade } from 'ts-fsrs';
import { IngestView } from './components/IngestView';
import { ReviewView } from './components/ReviewView';
import { SettingsView } from './components/SettingsView';
import { TriageView } from './components/TriageView';
import { runHybridExtraction, type ExtractionStats } from './engine/extractor';
import { initAcadexCard, isCardDue, scheduleAcadexCard } from './engine/fsrsService';
import {
  clearAllAcadexData,
  DEFAULT_SETTINGS,
  loadCards,
  loadKnownWords,
  loadReviewStats,
  loadSettings,
  recordReviewCompletion,
  saveCards,
  saveKnownWords,
  saveSettings,
  type ReviewStats,
} from './storage/acadexStorage';
import type { AcadexCard, AcadexSettings, CandidateCard, StarterPack } from './types';

type TabId = 'review' | 'ingest' | 'triage' | 'settings';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('review');
  const [cards, setCards] = useState<AcadexCard[]>(() => loadCards());
  const [knownWords, setKnownWords] = useState<Set<string>>(() => loadKnownWords());
  const [settings, setSettings] = useState<AcadexSettings>(() => loadSettings());
  const [stats, setStats] = useState<ReviewStats>(() => loadReviewStats());

  const [triageQueue, setTriageQueue] = useState<CandidateCard[]>([]);
  const [extractionStats, setExtractionStats] = useState<ExtractionStats | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractError, setExtractError] = useState<string | null>(null);

  const dueCards = useMemo(() => {
    const now = new Date();
    return cards
      .filter((c) => isCardDue(c, now))
      .sort((a, b) => a.fsrs.due.getTime() - b.fsrs.due.getTime());
  }, [cards]);

  const handleRateCard = useCallback((cardId: string, grade: Grade) => {
    setCards((prev) => {
      const updated = prev.map((c) => (c.id === cardId ? scheduleAcadexCard(c, grade) : c));
      saveCards(updated);
      return updated;
    });
    setStats(recordReviewCompletion());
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
          setExtractError(
            'No new i+1 sentences or academic connectors were detected. Try pasting a longer passage or checking your Known Words filter.'
          );
          return;
        }

        setTriageQueue(result.candidates);
        setExtractionStats(result.stats);
        setActiveTab('triage');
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
          enriched: true,
          score: 100,
          detectedTokens: [c.targetLemma],
        }));

      if (candidates.length === 0) {
        setActiveTab('review');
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
      setActiveTab('triage');
    },
    [cards, knownWords]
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
      targetChunk: candidate.targetChunk,
      targetLemma: candidate.targetLemma,
      l2Rephrase: candidate.l2Rephrase,
      l1Translation: candidate.l1Translation,
      sourceTag: candidate.sourceTag,
      clozeSentence: candidate.clozeSentence,
      clozeCategory: candidate.clozeCategory,
      clozeOptions: candidate.clozeOptions,
    });

    setCards((prev) => {
      if (prev.some((c) => c.id === newCard.id)) return prev;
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
    (data: { cards: AcadexCard[]; knownWords: Set<string>; settings: AcadexSettings }) => {
      setCards(data.cards);
      setKnownWords(data.knownWords);
      setSettings(data.settings);
      saveCards(data.cards);
      saveKnownWords(data.knownWords);
      saveSettings(data.settings);
    },
    []
  );

  const handleResetAll = useCallback(() => {
    clearAllAcadexData();
    setCards([]);
    setKnownWords(new Set());
    setSettings({ ...DEFAULT_SETTINGS });
    setStats(loadReviewStats());
    setTriageQueue([]);
    setExtractionStats(null);
  }, []);

  const navItems: Array<{
    id: TabId;
    label: string;
    icon: typeof BookOpen;
    badge?: number;
  }> = [
    { id: 'review', label: 'Review', icon: BookOpen, badge: dueCards.length },
    { id: 'ingest', label: 'Ingest', icon: FilePlus2 },
    ...(triageQueue.length > 0
      ? [{ id: 'triage' as TabId, label: 'Triage', icon: Layers, badge: triageQueue.length }]
      : []),
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-dvh bg-[#09090B] text-[#F4F4F5]">
      <main className="pt-safe mx-auto max-w-2xl px-4 pb-28">
        {/* Minimal Obsidian Top Bar */}
        <div className="mb-4 flex items-center justify-between pt-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-md border border-white/10 bg-[#121215] text-[11px] font-semibold text-[#F4F4F5]">
              A<span className="text-[#F59E0B]">.</span>
            </div>
            <span className="text-sm font-medium tracking-tight text-[#F4F4F5]">Acadex</span>
          </div>
          <span className="font-mono-tabular text-[11px] text-[#8E8E93]">
            {cards.length} deck
          </span>
        </div>

        {activeTab === 'review' && (
          <ReviewView
            dueCards={dueCards}
            totalCards={cards.length}
            dailyGoal={settings.dailyGoal}
            stats={stats}
            onRateCard={handleRateCard}
            onLoadStarterPack={handleLoadStarterPack}
            onGoToIngest={() => setActiveTab('ingest')}
          />
        )}

        {activeTab === 'ingest' && (
          <IngestView
            settings={settings}
            isExtracting={isExtracting}
            errorMsg={extractError}
            onExtractText={handleExtractText}
            onLoadStarterPack={handleLoadStarterPack}
            onOpenSettings={() => setActiveTab('settings')}
          />
        )}

        {activeTab === 'triage' && (
          <TriageView
            candidates={triageQueue}
            stats={extractionStats}
            onMarkKnown={handleMarkKnown}
            onAddToDeck={handleAddToDeck}
            onSkip={handleSkipTriage}
            onFinish={() => setActiveTab('review')}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            settings={settings}
            cards={cards}
            knownWords={knownWords}
            onUpdateSettings={handleUpdateSettings}
            onUpdateKnownWords={handleUpdateKnownWords}
            onImportAll={handleImportAll}
            onResetAll={handleResetAll}
          />
        )}
      </main>

      {/* Floating Glassmorphic Bottom Tab Bar */}
      <nav
        aria-label="Primary navigation"
        className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-30 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-2xl border border-white/10 bg-[#121215]/80 px-2 py-1.5 backdrop-blur-xl"
      >
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex min-w-16 flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-medium transition active:scale-[0.97] ${
                  isActive ? 'text-[#F59E0B]' : 'text-[#8E8E93] hover:text-[#F4F4F5]'
                }`}
              >
                <div className="relative">
                  <Icon className="h-[18px] w-[18px]" />
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="font-mono-tabular absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F59E0B] px-1 text-[10px] font-semibold text-[#09090B]">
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
    </div>
  );
}

export default App;
