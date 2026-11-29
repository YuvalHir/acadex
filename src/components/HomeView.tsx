import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Flame, Play, Vault } from 'lucide-react';
import { getCefrBand } from '../engine/adaptiveEngine';
import { vaultStats } from '../engine/wordEngine';
import type { ReviewStats } from '../storage/acadexStorage';
import type { AcadexCard, AdaptiveState, GameMode } from '../types';

interface HomeViewProps {
  cards: AcadexCard[];
  adaptive: AdaptiveState;
  stats: ReviewStats;
  onStartSession: (mode: GameMode) => void;
  onOpenVault: () => void;
}

const FILTERS: Array<{ id: GameMode; label: string }> = [
  { id: 'mix', label: 'Mix' },
  { id: 'upgrade', label: 'Upgrade' },
  { id: 'meaning', label: 'Meaning' },
  { id: 'recall', label: 'Recall' },
  { id: 'snap', label: 'Snap' },
];

export function HomeView({ cards, adaptive, stats, onStartSession, onOpenVault }: HomeViewProps) {
  const [filter, setFilter] = useState<GameMode>('mix');
  const vault = vaultStats(cards);

  return (
    <div className="flex flex-col gap-5 pt-2">
      <div className="flex items-center justify-between">
        <div className="editorial-surface inline-flex items-center gap-1.5 rounded-full px-3 py-1.5">
          <Flame className="h-3.5 w-3.5" style={{ color: '#F59E0B' }} />
          <span className="font-mono-tabular text-xs font-semibold text-[var(--text-primary)]">
            {stats.streakDays > 0 ? `${stats.streakDays} day streak` : 'Start your streak'}
          </span>
        </div>
        <div className="editorial-surface inline-flex items-center gap-1.5 rounded-full px-3 py-1.5">
          <span className="font-mono-tabular text-xs font-semibold text-[var(--accent)]">
            Lv {adaptive.userLevel.toFixed(1)} · {getCefrBand(adaptive.userLevel)}
          </span>
        </div>
      </div>

      <motion.button
        type="button"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={onOpenVault}
        className="editorial-surface flex items-center gap-4 rounded-2xl p-4 text-left transition active:scale-[0.98]"
      >
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: 'var(--accent-tint)', color: 'var(--accent)' }}
        >
          <Vault className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
            Memory Vault
          </div>
          <div className="font-editorial text-3xl leading-tight text-[var(--text-primary)]">
            {vault.total} <span className="text-sm text-[var(--text-muted)]">words</span>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            {vault.learning} learning · {vault.mastered} locked in
          </p>
        </div>
        <ChevronRight className="h-5 w-5 text-[var(--text-muted)]" />
      </motion.button>

      <button
        type="button"
        onClick={() => onStartSession(filter)}
        className="flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-base font-semibold transition active:scale-[0.98]"
        style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' }}
      >
        <Play className="h-5 w-5" />
        Play
      </button>

      <div className="flex flex-col gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
          Focus
        </span>
        <div className="editorial-surface grid grid-cols-5 gap-1 rounded-xl p-1">
          {FILTERS.map((m) => {
            const active = filter === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setFilter(m.id)}
                className="rounded-lg px-1 py-1.5 text-center text-[11px] font-medium transition active:scale-[0.97]"
                style={
                  active
                    ? { backgroundColor: 'var(--accent-tint)', color: 'var(--accent)' }
                    : { color: 'var(--text-muted)' }
                }
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
