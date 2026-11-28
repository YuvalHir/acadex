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
import { getLexiconStats } from '../engine/lexicon';
import type { AcadexSettings, StarterPack } from '../types';

interface IngestViewProps {
  settings: AcadexSettings;
  isExtracting: boolean;
  errorMsg: string | null;
  onExtractText: (text: string, sourceTag: string) => void;
  onLoadStarterPack: (pack: StarterPack) => void;
  onOpenSettings: () => void;
}

export function IngestView({
  settings,
  isExtracting,
  errorMsg,
  onExtractText,
  onLoadStarterPack,
  onOpenSettings,
}: IngestViewProps) {
  const [text, setText] = useState('');
  const [sourceTag, setSourceTag] = useState('Pasted Article');
  const [isReadingPdf, setIsReadingPdf] = useState(false);
  const [pdfStatus, setPdfStatus] = useState<string | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const pdfInputRef = useRef<HTMLInputElement | null>(null);

  const lexiconStats = getLexiconStats();
  const hasApiKey = Boolean(settings.apiKey.trim());
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  const handlePdfUpload = async (file: File | undefined) => {
    if (!file) return;
    setIsReadingPdf(true);
    setPdfError(null);
    setPdfStatus(null);
    try {
      const { extractTextFromPdf } = await import('../engine/pdfExtractor');
      const { text: extracted, pageCount } = await extractTextFromPdf(file);
      if (!extracted.trim()) {
        setPdfError('No selectable text found in PDF (scanned image PDFs are not supported).');
        return;
      }
      setText(extracted);
      setSourceTag(file.name.replace(/\.pdf$/i, ''));
      const words = extracted.trim().split(/\s+/).length;
      setPdfStatus(`Loaded ${pageCount} page${pageCount === 1 ? '' : 's'} (${words.toLocaleString()} words) locally.`);
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : 'Failed to parse PDF file.');
    } finally {
      setIsReadingPdf(false);
      if (pdfInputRef.current) pdfInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-4 pb-6">
      <section className="obsidian-surface rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-lg font-medium tracking-tight text-[#F4F4F5]">
              Ingest Academic Material
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-[#8E8E93]">
              Paste prose or upload a PDF. Client-side NGSL/NAWL filtering (
              <span className="font-mono-tabular text-[#F4F4F5]">
                {lexiconStats.ngslEntries.toLocaleString()}
              </span>{' '}
              +{' '}
              <span className="font-mono-tabular text-[#F4F4F5]">
                {lexiconStats.nawlEntries.toLocaleString()}
              </span>{' '}
              forms) isolates <span className="font-mono-tabular">i+1</span> sentences at 0ms.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSettings}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition active:scale-[0.97] ${
              hasApiKey
                ? 'border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]'
                : 'border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#F59E0B]'
            }`}
          >
            {hasApiKey ? <Cpu className="h-3.5 w-3.5" /> : <KeyRound className="h-3.5 w-3.5" />}
            <span>{hasApiKey ? `BYOK (${settings.provider})` : 'Local Logic-Cloze Only'}</span>
          </button>
        </div>

        <div className="mt-5 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={sourceTag}
              onChange={(e) => setSourceTag(e.target.value)}
              placeholder="Source label (e.g., Propulsion Ch. 4)"
              className="min-w-0 flex-1 rounded-xl border border-white/[0.08] bg-[#09090B] px-3.5 py-2 text-xs text-[#F4F4F5] placeholder:text-[#8E8E93]/60 focus:border-[#F59E0B]/60 focus:outline-none"
            />

            <button
              type="button"
              disabled={isReadingPdf}
              onClick={() => pdfInputRef.current?.click()}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#09090B] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] transition hover:border-[#F59E0B]/50 active:scale-[0.97] disabled:opacity-50"
            >
              {isReadingPdf ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#F59E0B]" />
              ) : (
                <FileUp className="h-3.5 w-3.5 text-[#F59E0B]" />
              )}
              <span>{isReadingPdf ? 'Reading PDF...' : 'Upload PDF'}</span>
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
                className="shrink-0 rounded-xl border border-white/[0.08] bg-[#09090B] px-3 py-2 text-xs text-[#8E8E93] transition hover:text-[#F4F4F5] active:scale-[0.97]"
              >
                Clear
              </button>
            )}
          </div>

          {pdfStatus && (
            <div className="font-mono-tabular rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-2 text-xs text-[#10B981]">
              {pdfStatus}
            </div>
          )}

          {pdfError && (
            <div className="rounded-xl border border-[#F43F5E]/30 bg-[#F43F5E]/10 px-3.5 py-2 text-xs text-[#F43F5E]">
              {pdfError}
            </div>
          )}

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={8}
            placeholder="Paste academic prose or upload a PDF above... LaTeX equations ($...$), citations [1, 2], and PDF hyphenations are cleaned automatically."
            className="font-editorial w-full resize-y rounded-xl border border-white/[0.08] bg-[#09090B] p-4 text-[17px] leading-[1.6] text-[#F4F4F5] placeholder:font-sans placeholder:text-sm placeholder:text-[#8E8E93]/60 focus:border-[#F59E0B]/60 focus:outline-none"
          />

          <div className="font-mono-tabular flex items-center justify-between text-[11px] text-[#8E8E93]">
            <span>{wordCount.toLocaleString()} words</span>
            <span>{lexiconStats.connectors} connectors indexed</span>
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-[#F43F5E]/30 bg-[#F43F5E]/10 px-3.5 py-2.5 text-xs text-[#F43F5E]">
              {errorMsg}
            </div>
          )}

          <button
            type="button"
            disabled={!text.trim() || isExtracting}
            onClick={() => onExtractText(text, sourceTag.trim() || 'Pasted Text')}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3 text-sm font-semibold text-[#09090B] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40 active:scale-[0.97]"
          >
            {isExtracting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Extracting Candidates...</span>
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4" />
                <span>Extract Practice Cards</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Topic Starter Packs */}
      <section className="obsidian-surface rounded-2xl p-5 sm:p-6">
        <h2 className="text-sm font-medium tracking-tight text-[#F4F4F5]">
          Topic Starter Packs (Zero-API Ready)
        </h2>
        <p className="mt-1 mb-4 text-xs text-[#8E8E93]">
          Launch straight into Triage with curated cards, or load sample prose into the editor.
        </p>

        <div className="grid gap-3 sm:grid-cols-3">
          {STARTER_PACKS.map((pack) => (
            <div
              key={pack.id}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#09090B] p-4"
            >
              <div>
                <div className="font-mono-tabular text-[10px] font-medium uppercase tracking-widest text-[#F59E0B]">
                  {pack.domain}
                </div>
                <h3 className="mt-1 text-sm font-medium text-[#F4F4F5]">{pack.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#8E8E93]">{pack.subtitle}</p>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onLoadStarterPack(pack)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-3 py-2 text-xs font-medium text-[#F59E0B] transition hover:bg-[#F59E0B]/15 active:scale-[0.97]"
                >
                  <Zap className="h-3.5 w-3.5" />
                  <span>Triage {pack.precomputedCards.length} Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setText(pack.sampleText);
                    setSourceTag(pack.title);
                    setPdfStatus(null);
                    setPdfError(null);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.08] px-3 py-2 text-xs font-medium text-[#8E8E93] transition hover:text-[#F4F4F5] active:scale-[0.97]"
                >
                  <BookPlus className="h-3.5 w-3.5" />
                  <span>Load Sample Prose</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
