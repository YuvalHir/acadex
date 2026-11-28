import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Flame, Sparkles, Wind } from 'lucide-react';
import { getCefrBand } from '../engine/adaptiveEngine';
import type { ReviewStats } from '../storage/acadexStorage';
import type { AcadexCard, AdaptiveState, GameMode, PlayMood } from '../types';

interface HomeViewProps {
  cards: AcadexCard[];
  adaptive: AdaptiveState;
  stats: ReviewStats;
  onStartSession: (mood: PlayMood, mode: GameMode) => void;
}

const GAME_MODES: Array<{ id: GameMode; label: string }> = [
  { id: 'mix', label: 'Mix' },
  { id: 'read', label: 'Read' },
  { id: 'fill', label: 'Fill' },
  { id: 'match', label: 'Match' },
  { id: 'snap', label: 'Snap' },
];

export function HomeView({ cards, adaptive, stats, onStartSession }: HomeViewProps) {
  const [selectedGame, setSelectedGame] = useState<GameMode>('mix');
  const myMaterialCount = cards.filter((c) => c.isUserMaterial).length;

  const tiles: Array<{
    mood: PlayMood;
    title: string;
    tagline: string;
    icon: typeof Wind;
    accent: string;
    count?: number;
  }> = [
    {
      mood: 'chill',
      title: 'Chill',
      tagline: 'Light & everyday',
      icon: Wind,
      accent: '#14B8A6',
    },
    {
      mood: 'sharp',
      title: 'Sharp',
      tagline: 'Academic & precise',
      icon: Sparkles,
      accent: '#F59E0B',
    },
    {
      mood: 'my_material',
      title: 'My Material',
      tagline: 'From your PDFs & notes',
      icon: BookOpen,
      accent: '#38BDF8',
      count: myMaterialCount,
    },
  ];

  return (
    <div className="flex flex-col gap-5 pt-2">
      {/* Minimal header: streak + level badge */}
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

      {/* Session tiles */}
      <div className="flex flex-col gap-3">
        {tiles.map((tile, idx) => {
          const Icon = tile.icon;
          return (
            <motion.button
              key={tile.mood}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.25 }}
              onClick={() => onStartSession(tile.mood, selectedGame)}
              className="editorial-surface group flex items-center gap-4 rounded-2xl p-4 text-left transition active:scale-[0.98]"
              style={{ borderLeft: `3px solid ${tile.accent}` }}
            >
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${tile.accent}1F`, color: tile.accent }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-base font-semibold text-[var(--text-primary)]">
                    {tile.title}
                  </span>
                  {typeof tile.count === 'number' && (
                    <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                      {tile.count} card{tile.count === 1 ? '' : 's'}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">{tile.tagline}</p>
              </div>
              <span
                className="font-mono-tabular text-lg transition-transform group-active:translate-x-0.5"
                style={{ color: tile.accent }}
              >
                →
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Optional game picker */}
      <div className="flex flex-col gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
          Game
        </span>
        <div className="editorial-surface grid grid-cols-5 gap-1 rounded-xl p-1">
          {GAME_MODES.map((m) => {
            const active = selectedGame === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedGame(m.id)}
                className="rounded-lg px-1 py-1.5 text-center text-[11px] font-medium transition active:scale-[0.97]"
                style={
                  active
                    ? {
                        backgroundColor: 'var(--accent-tint)',
                        color: 'var(--accent)',
                      }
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
