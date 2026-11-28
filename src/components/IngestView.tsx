import { useState } from 'react';
import { BookPlus, Cpu, KeyRound, Loader2, Sparkles, Wand2, Zap } from 'lucide-react';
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
  const lexiconStats = getLexiconStats();
  const hasApiKey = Boolean(settings.apiKey.trim());
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-4 pb-6">
      <div className="glass-card rounded-3xl p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-lg font-semibold text-white">Ingest Academic Text</h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Paste 1–3 pages from arXiv, textbooks, or lecture slides. Local NGSL/NAWL scoring (
              {lexiconStats.ngslEntries.toLocaleString()} + {lexiconStats.nawlEntries.toLocaleString()}{' '}
              forms) filters out basic English &amp; math noise at 0ms.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSettings}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
              hasApiKey
                ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30'
                : 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/30 hover:bg-amber-500/25'
            }`}
          >
            {hasApiKey ? <Cpu className="h-3.5 w-3.5" /> : <KeyRound className="h-3.5 w-3.5" />}
            {hasApiKey ? `BYOK Ready (${settings.provider})` : 'Local Logic-Cloze Only (Add Key)'}
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <input
              type="text"
              value={sourceTag}
              onChange={(e) => setSourceTag(e.target.value)}
              placeholder="Source label (e.g., Propulsion Ch. 4)"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
            />
            {text && (
              <button
                type="button"
                onClick={() => setText('')}
                className="shrink-0 rounded-xl border border-slate-700/70 px-3 py-2 text-xs text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={9}
            placeholder="Paste academic prose here... LaTeX equations ($...$), citations [1, 2], and PDF hyphenated line-wraps are cleaned automatically."
            className="w-full resize-y rounded-2xl border border-slate-700/80 bg-slate-950/75 p-4 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
          />

          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{wordCount} words</span>
            <span>{lexiconStats.connectors} logical connectors indexed</span>
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
              {errorMsg}
            </div>
          )}

          <button
            type="button"
            disabled={!text.trim() || isExtracting}
            onClick={() => onExtractText(text, sourceTag.trim() || 'Pasted Text')}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45 active:scale-[0.99]"
          >
            {isExtracting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Running Hybrid Extraction...
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4" />
                Extract Practice Cards
              </>
            )}
          </button>
        </div>
      </div>

      {/* Built-in Starter Packs */}
      <section className="glass-card rounded-3xl p-5">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-cyan-300" />
          <h2 className="text-sm font-semibold text-white">Topic Starter Packs (Zero-API Ready)</h2>
        </div>
        <p className="mb-4 text-xs text-slate-400">
          Test the full workflow immediately with curated sentences, or load the sample text into
          the extractor above.
        </p>

        <div className="grid gap-3 sm:grid-cols-3">
          {STARTER_PACKS.map((pack) => (
            <div
              key={pack.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-700/70 bg-slate-900/65 p-4"
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                  {pack.domain}
                </div>
                <h3 className="mt-1 text-sm font-semibold text-white">{pack.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{pack.subtitle}</p>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onLoadStarterPack(pack)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-500/20 px-3 py-2 text-xs font-semibold text-indigo-200 ring-1 ring-indigo-400/35 transition hover:bg-indigo-500/30 active:scale-[0.98]"
                >
                  <Zap className="h-3.5 w-3.5" />
                  Triage {pack.precomputedCards.length} Curated Cards
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setText(pack.sampleText);
                    setSourceTag(pack.title);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
                >
                  <BookPlus className="h-3.5 w-3.5" />
                  Paste Sample into Editor
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
