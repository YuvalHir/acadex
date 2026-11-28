import { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  Wifi,
  XCircle,
} from 'lucide-react';
import { testLLMConnection } from '../engine/llmClient';
import { buildExportPayload, parseImportPayload } from '../storage/acadexStorage';
import type { AcadexCard, AcadexSettings, AdaptiveState, LLMProvider, ThemeMode } from '../types';

interface SettingsViewProps {
  settings: AcadexSettings;
  adaptive: AdaptiveState;
  cards: AcadexCard[];
  knownWords: Set<string>;
  onUpdateSettings: (next: AcadexSettings) => void;
  onUpdateKnownWords: (next: Set<string>) => void;
  onRecalibrate: () => void;
  onImportAll: (data: {
    cards: AcadexCard[];
    knownWords: Set<string>;
    settings: AcadexSettings;
    adaptive?: AdaptiveState;
  }) => void;
  onResetAll: () => void;
}

export function SettingsView({
  settings,
  adaptive,
  cards,
  knownWords,
  onUpdateSettings,
  onUpdateKnownWords,
  onRecalibrate,
  onImportAll,
  onResetAll,
}: SettingsViewProps) {
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [wordSearch, setWordSearch] = useState('');
  const [newWord, setNewWord] = useState('');
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleProviderChange = (provider: LLMProvider) => {
    const defaultModel =
      provider === 'gemini' ? 'gemini-2.5-flash' : 'llama-3.3-70b-versatile';
    onUpdateSettings({
      ...settings,
      provider,
      modelId:
        settings.provider !== provider &&
        (settings.modelId === 'gemini-2.5-flash' ||
          settings.modelId === 'llama-3.3-70b-versatile' ||
          !settings.modelId)
          ? defaultModel
          : settings.modelId,
    });
    setTestResult(null);
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    const res = await testLLMConnection(settings);
    setTestResult({ ok: res.ok, message: res.message });
    setTesting(false);
  };

  const handleExport = () => {
    const payload = buildExportPayload(cards, knownWords, settings, adaptive);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `acadex-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const content = await file.text();
      const parsed = parseImportPayload(content);
      onImportAll(parsed);
      setImportStatus(
        `Imported ${parsed.cards.length} cards and ${parsed.knownWords.size} known words.`
      );
    } catch (err) {
      setImportStatus(err instanceof Error ? err.message : 'Failed to import JSON.');
    }
  };

  const filteredKnown = [...knownWords]
    .sort()
    .filter((w) => !wordSearch.trim() || w.includes(wordSearch.trim().toLowerCase()));

  const addKnownWord = () => {
    const clean = newWord.trim().toLowerCase();
    if (!clean) return;
    const next = new Set(knownWords);
    next.add(clean);
    onUpdateKnownWords(next);
    setNewWord('');
  };

  const removeKnownWord = (word: string) => {
    const next = new Set(knownWords);
    next.delete(word);
    onUpdateKnownWords(next);
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Appearance & Calibration */}
      <section className="editorial-surface space-y-4 rounded-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-medium tracking-tight text-[var(--text-primary)]">
              Appearance &amp; Level
            </h1>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              Paper &amp; Obsidian theme adapts to your system automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={onRecalibrate}
            className="editorial-inset inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)] active:scale-[0.97]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>Recalibrate (Lv {adaptive.userLevel.toFixed(1).replace(/\.0$/, '')})</span>
          </button>
        </div>

        <div className="editorial-inset grid grid-cols-3 gap-1 rounded-xl p-1">
          {(['auto', 'light', 'dark'] as ThemeMode[]).map((mode) => {
            const active = settings.theme === mode;
            const labels: Record<ThemeMode, string> = {
              auto: 'Auto',
              light: 'Light (Paper)',
              dark: 'Dark (Obsidian)',
            };
            return (
              <button
                key={mode}
                type="button"
                onClick={() => onUpdateSettings({ ...settings, theme: mode })}
                className="rounded-lg px-2 py-2 text-xs font-medium transition active:scale-[0.97]"
                style={
                  active
                    ? {
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-contrast)',
                      }
                    : { color: 'var(--text-muted)' }
                }
              >
                {labels[mode]}
              </button>
            );
          })}
        </div>
      </section>

      {/* BYOK AI Enrichment */}
      <section className="editorial-surface space-y-4 rounded-2xl p-5 sm:p-6">
        <div>
          <h2 className="text-base font-medium tracking-tight text-[var(--text-primary)]">
            BYOK AI Enrichment
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            Keys stay strictly in browser{' '}
            <code className="font-mono-tabular text-[var(--text-primary)]">localStorage</code> and
            talk directly to your provider. Leave blank for 100% local Logic-Cloze mode.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleProviderChange('gemini')}
            className="rounded-xl border px-3 py-2.5 text-xs font-medium transition active:scale-[0.97]"
            style={
              settings.provider === 'gemini'
                ? {
                    borderColor: 'var(--accent-border)',
                    backgroundColor: 'var(--accent-tint)',
                    color: 'var(--accent)',
                  }
                : {
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-inset)',
                    color: 'var(--text-muted)',
                  }
            }
          >
            Google Gemini REST
          </button>
          <button
            type="button"
            onClick={() => handleProviderChange('openai_compatible')}
            className="rounded-xl border px-3 py-2.5 text-xs font-medium transition active:scale-[0.97]"
            style={
              settings.provider === 'openai_compatible'
                ? {
                    borderColor: 'var(--accent-border)',
                    backgroundColor: 'var(--accent-tint)',
                    color: 'var(--accent)',
                  }
                : {
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-inset)',
                    color: 'var(--text-muted)',
                  }
            }
          >
            OpenAI-Compatible
          </button>
        </div>

        <div className="space-y-3">
          {settings.provider === 'openai_compatible' && (
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Base URL
              </label>
              <input
                type="url"
                value={settings.openaiBaseUrl}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, openaiBaseUrl: e.target.value })
                }
                placeholder="https://api.groq.com/openai/v1"
                className="editorial-inset font-mono-tabular w-full rounded-xl px-3.5 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-border)] focus:outline-none"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[
                  { label: 'Groq', url: 'https://api.groq.com/openai/v1' },
                  { label: 'OpenRouter', url: 'https://openrouter.ai/api/v1' },
                  { label: 'OpenAI', url: 'https://api.openai.com/v1' },
                  { label: 'Ollama', url: 'http://localhost:11434/v1' },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() =>
                      onUpdateSettings({ ...settings, openaiBaseUrl: preset.url })
                    }
                    className="editorial-inset rounded-lg px-2.5 py-1 text-[11px] text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              API Key
            </label>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={settings.apiKey}
                onChange={(e) => onUpdateSettings({ ...settings, apiKey: e.target.value })}
                placeholder={
                  settings.provider === 'gemini' ? 'AIza...' : 'sk-... / gsk_...'
                }
                className="editorial-inset font-mono-tabular w-full rounded-xl py-2.5 pr-11 pl-3.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-border)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                aria-label="Toggle API key visibility"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Model ID
              </label>
              <input
                type="text"
                value={settings.modelId}
                onChange={(e) => onUpdateSettings({ ...settings, modelId: e.target.value })}
                placeholder={
                  settings.provider === 'gemini'
                    ? 'gemini-2.5-flash'
                    : 'llama-3.3-70b-versatile'
                }
                className="editorial-inset font-mono-tabular w-full rounded-xl px-3.5 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-border)] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Target L1 Language
              </label>
              <input
                type="text"
                value={settings.targetL1}
                onChange={(e) => onUpdateSettings({ ...settings, targetL1: e.target.value })}
                placeholder="Hebrew"
                className="editorial-inset w-full rounded-xl px-3.5 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-border)] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              disabled={testing}
              onClick={handleTest}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-tint)] px-4 py-2 text-xs font-medium text-[var(--accent)] transition active:scale-[0.97] disabled:opacity-50"
            >
              {testing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Wifi className="h-3.5 w-3.5" />
              )}
              <span>Test Connection</span>
            </button>

            {testResult && (
              <span
                className="font-mono-tabular inline-flex items-center gap-1.5 text-xs"
                style={{ color: testResult.ok ? 'var(--success)' : 'var(--danger)' }}
              >
                {testResult.ok ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <XCircle className="h-3.5 w-3.5" />
                )}
                <span>{testResult.message}</span>
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Known Words Manager */}
      <section className="editorial-surface space-y-3 rounded-2xl p-5 sm:p-6">
        <div>
          <h2 className="text-base font-medium tracking-tight text-[var(--text-primary)]">
            Known Words Filter
          </h2>
          <p className="font-mono-tabular mt-0.5 text-xs text-[var(--text-muted)]">
            {knownWords.size} lemmas marked known
          </p>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={wordSearch}
              onChange={(e) => setWordSearch(e.target.value)}
              placeholder="Search known words..."
              className="editorial-inset w-full rounded-xl py-2 pr-3 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent-border)] focus:outline-none"
            />
          </div>
          <input
            type="text"
            value={newWord}
            onChange={(e) => setNewWord(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') addKnownWord();
            }}
            placeholder="Add lemma..."
            className="editorial-inset w-28 rounded-xl px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent-border)] focus:outline-none sm:w-32"
          />
          <button
            type="button"
            onClick={addKnownWord}
            aria-label="Add known word"
            className="editorial-inset rounded-xl px-3 py-2 text-[var(--text-primary)] transition hover:border-[var(--accent-border)] active:scale-[0.97]"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto pt-1">
          {filteredKnown.length === 0 ? (
            <span className="text-xs text-[var(--text-muted)]">
              {knownWords.size === 0
                ? 'No known words yet. Calibrate or mark words during Ingest.'
                : 'No matching words.'}
            </span>
          ) : (
            filteredKnown.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => removeKnownWord(word)}
                title="Remove word"
                className="editorial-inset font-mono-tabular inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs text-[var(--text-primary)] transition hover:border-[var(--danger)] hover:text-[var(--danger)]"
              >
                <span>{word}</span>
                <span className="text-[var(--text-muted)]">×</span>
              </button>
            ))
          )}
        </div>
      </section>

      {/* Backup & Reset */}
      <section className="editorial-surface space-y-3 rounded-2xl p-5 sm:p-6">
        <div>
          <h2 className="text-base font-medium tracking-tight text-[var(--text-primary)]">
            Backup &amp; iOS Sync
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Export or restore your FSRS deck (
            <span className="font-mono-tabular text-[var(--text-primary)]">{cards.length}</span>{' '}
            cards) and known words as JSON to guard against iOS Safari 7-day storage eviction.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="editorial-inset flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)] active:scale-[0.97]"
          >
            <Download className="h-4 w-4 text-[var(--accent)]" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="editorial-inset flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)] active:scale-[0.97]"
          >
            <Upload className="h-4 w-4 text-[var(--accent)]" />
            <span>Import JSON</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={(e) => handleImportFile(e.target.files?.[0])}
            className="hidden"
          />
        </div>

        {importStatus && (
          <div className="font-mono-tabular rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-2 text-xs text-[var(--success)]">
            {importStatus}
          </div>
        )}

        <div className="pt-2">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--danger)]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Reset all local data</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-[#F43F5E]/35 bg-[#F43F5E]/10 p-3">
              <span className="flex-1 text-xs text-[var(--text-primary)]">
                Erase all cards, known words, and settings?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-[var(--danger)] px-3 py-1.5 text-xs font-semibold text-white active:scale-[0.97]"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="editorial-inset rounded-lg px-3 py-1.5 text-xs text-[var(--text-muted)]"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
