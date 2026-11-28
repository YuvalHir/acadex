import { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Search,
  Trash2,
  Upload,
  Wifi,
  XCircle,
} from 'lucide-react';
import { testLLMConnection } from '../engine/llmClient';
import { buildExportPayload, parseImportPayload } from '../storage/acadexStorage';
import type { AcadexCard, AcadexSettings, LLMProvider } from '../types';

interface SettingsViewProps {
  settings: AcadexSettings;
  cards: AcadexCard[];
  knownWords: Set<string>;
  onUpdateSettings: (next: AcadexSettings) => void;
  onUpdateKnownWords: (next: Set<string>) => void;
  onImportAll: (data: {
    cards: AcadexCard[];
    knownWords: Set<string>;
    settings: AcadexSettings;
  }) => void;
  onResetAll: () => void;
}

export function SettingsView({
  settings,
  cards,
  knownWords,
  onUpdateSettings,
  onUpdateKnownWords,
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
    const payload = buildExportPayload(cards, knownWords, settings);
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
    <div className="space-y-4 pb-8">
      {/* BYOK AI Configuration */}
      <section className="glass-card rounded-3xl p-5 space-y-4">
        <div>
          <h1 className="text-lg font-semibold text-white">BYOK AI Enrichment</h1>
          <p className="mt-1 text-xs text-slate-400">
            Keys stay strictly in your browser&apos;s <code className="text-slate-300">localStorage</code>{' '}
            and are sent directly to your chosen provider. Leave blank for zero-cost local
            Logic-Cloze mode.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleProviderChange('gemini')}
            className={`rounded-2xl border px-3 py-2.5 text-xs font-semibold transition ${
              settings.provider === 'gemini'
                ? 'border-indigo-400 bg-indigo-500/20 text-indigo-100'
                : 'border-slate-700/80 bg-slate-900/60 text-slate-400 hover:text-slate-200'
            }`}
          >
            Google Gemini REST
          </button>
          <button
            type="button"
            onClick={() => handleProviderChange('openai_compatible')}
            className={`rounded-2xl border px-3 py-2.5 text-xs font-semibold transition ${
              settings.provider === 'openai_compatible'
                ? 'border-indigo-400 bg-indigo-500/20 text-indigo-100'
                : 'border-slate-700/80 bg-slate-900/60 text-slate-400 hover:text-slate-200'
            }`}
          >
            OpenAI-Compatible
          </button>
        </div>

        <div className="space-y-3">
          {settings.provider === 'openai_compatible' && (
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Base URL</label>
              <input
                type="url"
                value={settings.openaiBaseUrl}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, openaiBaseUrl: e.target.value })
                }
                placeholder="https://api.groq.com/openai/v1"
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-3.5 py-2.5 text-sm text-slate-100 focus:border-indigo-400 focus:outline-none"
              />
              <div className="mt-1.5 flex flex-wrap gap-1.5">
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
                    className="rounded-lg bg-slate-800/80 px-2.5 py-1 text-[11px] text-slate-300 hover:bg-slate-700"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">API Key</label>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={settings.apiKey}
                onChange={(e) => onUpdateSettings({ ...settings, apiKey: e.target.value })}
                placeholder={
                  settings.provider === 'gemini' ? 'AIza...' : 'sk-... / gsk_...'
                }
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 py-2.5 pr-11 pl-3.5 text-sm text-slate-100 focus:border-indigo-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                aria-label="Toggle API key visibility"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Model ID</label>
              <input
                type="text"
                value={settings.modelId}
                onChange={(e) => onUpdateSettings({ ...settings, modelId: e.target.value })}
                placeholder={
                  settings.provider === 'gemini'
                    ? 'gemini-2.5-flash'
                    : 'llama-3.3-70b-versatile'
                }
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-3.5 py-2.5 text-sm text-slate-100 focus:border-indigo-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                Target L1 Language
              </label>
              <input
                type="text"
                value={settings.targetL1}
                onChange={(e) => onUpdateSettings({ ...settings, targetL1: e.target.value })}
                placeholder="Hebrew"
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-3.5 py-2.5 text-sm text-slate-100 focus:border-indigo-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              disabled={testing}
              onClick={handleTest}
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-500/20 px-4 py-2.5 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-500/30 disabled:opacity-50"
            >
              {testing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Wifi className="h-3.5 w-3.5" />
              )}
              Test Connection
            </button>

            {testResult && (
              <span
                className={`inline-flex items-center gap-1.5 text-xs ${
                  testResult.ok ? 'text-emerald-300' : 'text-rose-300'
                }`}
              >
                {testResult.ok ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <XCircle className="h-3.5 w-3.5" />
                )}
                {testResult.message}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Known Words Manager */}
      <section className="glass-card rounded-3xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-white">Known Words Filter</h2>
            <p className="text-xs text-slate-400">
              {knownWords.size} lemmas marked known (skipped during i+1 mining)
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={wordSearch}
              onChange={(e) => setWordSearch(e.target.value)}
              placeholder="Search known words..."
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 py-2 pr-3 pl-8 text-xs text-slate-100 focus:border-indigo-400 focus:outline-none"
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
            className="w-32 rounded-xl border border-slate-700/80 bg-slate-950/75 px-3 py-2 text-xs text-slate-100 focus:border-indigo-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={addKnownWord}
            aria-label="Add known word"
            className="rounded-xl bg-slate-800 px-3 py-2 text-slate-200 hover:bg-slate-700"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto pt-1">
          {filteredKnown.length === 0 ? (
            <span className="text-xs text-slate-500">
              {knownWords.size === 0
                ? 'No known words added yet. Mark words as "Already Know" during Triage.'
                : 'No matching words.'}
            </span>
          ) : (
            filteredKnown.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => removeKnownWord(word)}
                title="Click to remove"
                className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900/80 px-2.5 py-1 text-xs text-slate-300 hover:border-rose-400/50 hover:text-rose-200"
              >
                <span>{word}</span>
                <span className="text-slate-500">×</span>
              </button>
            ))
          )}
        </div>
      </section>

      {/* Export / Import Backup & Reset */}
      <section className="glass-card rounded-3xl p-5 space-y-3">
        <div>
          <h2 className="text-base font-semibold text-white">Backup &amp; iOS Sync</h2>
          <p className="mt-1 text-xs text-slate-400">
            Protect against iOS Safari 7-day storage eviction or transfer your FSRS deck ({cards.length}{' '}
            cards) between desktop and mobile.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-xs font-semibold text-slate-100 hover:border-indigo-400/50"
          >
            <Download className="h-4 w-4 text-indigo-300" />
            Export JSON
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-xs font-semibold text-slate-100 hover:border-cyan-400/50"
          >
            <Upload className="h-4 w-4 text-cyan-300" />
            Import JSON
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
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
            {importStatus}
          </div>
        )}

        <div className="pt-2">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-300 hover:text-rose-200"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Reset all local data
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3">
              <span className="flex-1 text-xs text-rose-200">
                Permanently erase all cards, known words, and settings?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300"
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
