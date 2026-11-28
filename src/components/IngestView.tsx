import { useRef, useState } from 'react';
import {
  BookPlus,
  Cpu,
  FileUp,
  KeyRound,
  Loader2,
  Wand2,
  Zap,
} from 'lucide-react';
import { STARTER_PACKS } from '../data/starterPacks';
import type { ExtractionStats } from '../engine/extractor';
import type { AcadexSettings, CandidateCard, StarterPack } from '../types';
import { TriageView } from './TriageView';

interface IngestViewProps {
  settings: AcadexSettings;
  isExtracting: boolean;
  errorMsg: string | null;
  triageQueue: CandidateCard[];
  triageStats: ExtractionStats | null;
  onExtractText: (text: string, sourceTag: string) => void;
  onLoadStarterPack: (pack: StarterPack) => void;
  onMarkKnown: (candidate: CandidateCard) => void;
  onAddToDeck: (candidate: CandidateCard) => void;
  onSkipTriage: (candidate: CandidateCard) => void;
  onClearTriage: () => void;
  onFinishToPlay: () => void;
  onOpenSettings: () => void;
}

export function IngestView({
  settings,
  isExtracting,
  errorMsg,
  triageQueue,
  triageStats,
  onExtractText,
  onLoadStarterPack,
  onMarkKnown,
  onAddToDeck,
  onSkipTriage,
  onClearTriage,
  onFinishToPlay,
  onOpenSettings,
}: IngestViewProps) {
  const [text, setText] = useState('');
  const [sourceTag, setSourceTag] = useState('');
  const [isReadingPdf, setIsReadingPdf] = useState(false);
  const [pdfStatus, setPdfStatus] = useState<string | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [showFilterSubView, setShowFilterSubView] = useState(false);
  const pdfInputRef = useRef<HTMLInputElement | null>(null);

  const hasApiKey = Boolean(settings.apiKey.trim());
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  if (showFilterSubView || triageQueue.length > 0) {
    return (
      <TriageView
        candidates={triageQueue}
        stats={triageStats}
        onMarkKnown={onMarkKnown}
        onAddToDeck={onAddToDeck}
        onSkip={onSkipTriage}
        onFinishToPlay={() => {
          setShowFilterSubView(false);
          onClearTriage();
          onFinishToPlay();
        }}
        onBackToIngest={() => {
          setShowFilterSubView(false);
          onClearTriage();
        }}
      />
    );
  }

  const handlePdfUpload = async (file: File | undefined) => {
    if (!file) return;
    setIsReadingPdf(true);
    setPdfError(null);
    setPdfStatus(null);
    try {
      const { extractTextFromPdf } = await import('../engine/pdfExtractor');
      const { text: extracted, pageCount } = await extractTextFromPdf(file);
      if (!extracted.trim()) {
        setPdfError('No selectable text found.');
        return;
      }
      setText(extracted);
      setSourceTag(file.name.replace(/\.pdf$/i, ''));
      const words = extracted.trim().split(/\s+/).length;
      setPdfStatus(`${pageCount} pages · ${words.toLocaleString()} words`);
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : 'PDF error.');
    } finally {
      setIsReadingPdf(false);
      if (pdfInputRef.current) pdfInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-4 pb-6">
      <section className="editorial-surface rounded-2xl p-5">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-base font-medium tracking-tight text-[var(--text-primary)]">
            Add Material
          </h1>

          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition active:scale-[0.97]"
            style={
              hasApiKey
                ? {
                    borderColor: 'rgba(16, 185, 129, 0.35)',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    color: 'var(--success)',
                  }
                : {
                    borderColor: 'var(--accent-border)',
                    backgroundColor: 'var(--accent-tint)',
                    color: 'var(--accent)',
                  }
            }
          >
            {hasApiKey ? <Cpu className="h-3 w-3" /> : <KeyRound className="h-3 w-3" />}
            <span>{hasApiKey ? 'AI Ready' : 'Add AI Key'}</span>
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={sourceTag}
              onChange={(e) => setSourceTag(e.target.value)}
              placeholder="Title (optional)"
              className="editorial-inset min-w-0 flex-1 rounded-xl px-3.5 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent-border)] focus:outline-none"
            />

            <button
              type="button"
              disabled={isReadingPdf}
              onClick={() => pdfInputRef.current?.click()}
              className="editorial-inset inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)] active:scale-[0.97] disabled:opacity-50"
            >
              {isReadingPdf ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--accent)]" />
              ) : (
                <FileUp className="h-3.5 w-3.5 text-[var(--accent)]" />
              )}
              <span>{isReadingPdf ? 'Reading...' : 'Upload PDF'}</span>
            </button>
            <input
              ref={pdfInputRef}
              type="file"
              accept="application/pdf,.pdf"
              onChange={(e) => handlePdfUpload(e.target.files?.[0])}
              className="hidden"
            />

            {text && (
              <button
                type="button"
                onClick={() => {
                  setText('');
                  setPdfStatus(null);
                  setPdfError(null);
                }}
                className="editorial-inset shrink-0 rounded-xl px-3 py-2 text-xs text-[var(--text-muted)] transition hover:text-[var(--text-primary)] active:scale-[0.97]"
              >
                Clear
              </button>
            )}
          </div>

          {pdfStatus && (
            <div className="font-mono-tabular rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1.5 text-xs text-[var(--success)]">
              {pdfStatus}
            </div>
          )}

          {pdfError && (
            <div className="rounded-xl border border-[#F43F5E]/30 bg-[#F43F5E]/10 px-3 py-1.5 text-xs text-[var(--danger)]">
              {pdfError}
            </div>
          )}

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={7}
            placeholder="Paste an article, paper, or upload a PDF..."
            className="editorial-inset font-editorial w-full resize-y rounded-xl p-3.5 text-[17px] leading-[1.55] text-[var(--text-primary)] placeholder:font-sans placeholder:text-sm placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent-border)] focus:outline-none"
          />

          {wordCount > 0 && (
            <div className="font-mono-tabular text-right text-[11px] text-[var(--text-muted)]">
              {wordCount.toLocaleString()} words
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl border border-[#F43F5E]/30 bg-[#F43F5E]/10 px-3 py-2 text-xs text-[var(--danger)]">
              {errorMsg}
            </div>
          )}

          <button
            type="button"
            disabled={!text.trim() || isExtracting}
            onClick={() => {
              setShowFilterSubView(true);
              onExtractText(text, sourceTag.trim() || 'Uploaded');
            }}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40 active:scale-[0.97]"
          >
            {isExtracting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Extracting...</span>
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4" />
                <span>Create Cards</span>
              </>
            )}
          </button>
        </div>
      </section>

      <section className="editorial-surface rounded-2xl p-5">
        <h2 className="mb-3 text-sm font-medium tracking-tight text-[var(--text-primary)]">
          Starter Packs
        </h2>

        <div className="grid gap-3 sm:grid-cols-3">
          {STARTER_PACKS.map((pack) => (
            <div
              key={pack.id}
              className="editorial-inset flex flex-col justify-between rounded-xl p-3.5"
            >
              <div>
                <div className="font-mono-tabular text-[10px] font-medium uppercase tracking-widest text-[var(--accent)]">
                  {pack.domain}
                </div>
                <h3 className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {pack.title}
                </h3>
              </div>

              <div className="mt-3 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setShowFilterSubView(true);
                    onLoadStarterPack(pack);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-tint)] px-3 py-2 text-xs font-medium text-[var(--accent)] transition active:scale-[0.97]"
                >
                  <Zap className="h-3.5 w-3.5" />
                  <span>Add {pack.precomputedCards.length} Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setText(pack.sampleText);
                    setSourceTag(pack.title);
                    setPdfStatus(null);
                    setPdfError(null);
                  }}
                  className="editorial-surface inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--text-primary)] active:scale-[0.97]"
                >
                  <BookPlus className="h-3.5 w-3.5" />
                  <span>Load Sample</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
