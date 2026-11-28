import { createEmptyCard, fsrs, Rating, type Grade } from 'ts-fsrs';
import type { AcademicCardContent, AcadexCard } from '../types';

const scheduler = fsrs({
  enable_fuzz: false,
  enable_short_term: true,
});

export const FSRS_RATINGS: ReadonlyArray<{
  grade: Grade;
  label: string;
  shortcut: string;
}> = [
  { grade: Rating.Again, label: 'Again', shortcut: '1' },
  { grade: Rating.Hard, label: 'Hard', shortcut: '2' },
  { grade: Rating.Good, label: 'Good', shortcut: '3' },
  { grade: Rating.Easy, label: 'Easy', shortcut: '4' },
];

export function initAcadexCard(content: AcademicCardContent, now = new Date()): AcadexCard {
  return {
    ...content,
    fsrs: createEmptyCard(now),
    createdAt: now.toISOString(),
  };
}

export function isCardDue(card: AcadexCard, now = new Date()): boolean {
  return card.fsrs.due.getTime() <= now.getTime();
}

export function scheduleAcadexCard(
  card: AcadexCard,
  grade: Grade,
  now = new Date()
): AcadexCard {
  const result = scheduler.repeat(card.fsrs, now);
  const next = result[grade];
  return {
    ...card,
    fsrs: next.card,
  };
}

export function formatInterval(from: Date, to: Date): string {
  const diffMs = Math.max(0, to.getTime() - from.getTime());
  const mins = Math.round(diffMs / 60000);
  if (mins < 1) return '<1m';
  if (mins < 60) return `${mins}m`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.round(diffMs / 86400000);
  if (days < 30) return `${days}d`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months}mo`;
  const years = (days / 365).toFixed(1).replace(/\.0$/, '');
  return `${years}y`;
}

export function previewCardIntervals(
  card: AcadexCard,
  now = new Date()
): Record<Grade, string> {
  const result = scheduler.repeat(card.fsrs, now);
  return {
    [Rating.Again]: formatInterval(now, result[Rating.Again].card.due),
    [Rating.Hard]: formatInterval(now, result[Rating.Hard].card.due),
    [Rating.Good]: formatInterval(now, result[Rating.Good].card.due),
    [Rating.Easy]: formatInterval(now, result[Rating.Easy].card.due),
  };
}
