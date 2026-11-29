import { ArrowLeft } from 'lucide-react';
import { formatInterval } from '../engine/fsrsService';
import { currentSentenceIndex, vaultLabel, vaultStats, wordSentences } from '../engine/wordEngine';
import type { AcadexCard } from '../types';

interface VaultViewProps {
  cards: AcadexCard[];
  onBack: () => void;
}

function dateLabel(due: Date): string {
  return due.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function VaultView({ cards, onBack }: VaultViewProps) {
  const active = cards
    .filter((c) => c.fsrs.reps > 0)
    .sort((a, b) => a.fsrs.due.getTime() - b.fsrs.due.getTime());
  const stats = vaultStats(cards);
  const now = new Date();

  return (
    <div className="flex flex-col gap-4 pt-2">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="editorial-surface flex h-9 w-9 items-center justify-center rounded-full active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <h1 className="font-editorial text-2xl leading-tight">Memory Vault</h1>
          <p className="text-xs text-[var(--text-muted)]">
            {stats.total} active · {stats.learning} learning · {stats.mastered} locked in
          </p>
        </div>
      </div>

      {active.length === 0 ? (
        <p className="editorial-surface rounded-2xl p-4 text-sm text-[var(--text-muted)]">
          No words yet. Play a few cards and they land here with their next review date.
        </p>
      ) : (
        <ul className="flex flex-col gap-2" data-testid="vault-list">
          {active.map((c) => {
            const label = vaultLabel(c);
            const due = c.fsrs.due;
            const isDue = due.getTime() <= now.getTime();
            return (
              <li
                key={c.id}
                className="editorial-surface flex items-center justify-between gap-3 rounded-xl px-4 py-3"
              >
                <div className="min-w-0">
                  <div className="font-editorial truncate text-lg leading-tight">
                    {c.targetChunk}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    {c.fsrs.reps} rep{c.fsrs.reps === 1 ? '' : 's'} · sentence{' '}
                    {currentSentenceIndex(c) + 1}/{wordSentences(c).length}
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                    style={{ backgroundColor: 'var(--accent-tint)', color: 'var(--accent)' }}
                  >
                    {label}
                  </span>
                  <div className="font-mono-tabular mt-1 text-[11px] text-[var(--text-muted)]">
                    {isDue ? 'Due now' : `${dateLabel(due)} · ${formatInterval(now, due)}`}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
