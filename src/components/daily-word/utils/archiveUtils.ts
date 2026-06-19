import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  getDay,
  isAfter,
  isBefore,
  startOfDay,
  startOfMonth,
} from 'date-fns';
import type { ArchivePuzzleStatus, GameSession } from '../types';
import { parseDateKey, toDateKey } from './dateUtils';

export const WEEKDAY_LABELS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] as const;

export function formatMonthYear(date: Date): string {
  return format(date, 'MMMM yyyy');
}

export function getMonthCalendarWeeks(monthDate: Date): (Date | null)[][] {
  const start = startOfMonth(monthDate);
  const end = endOfMonth(monthDate);
  const days = eachDayOfInterval({ start, end });
  const leadingEmpty = (getDay(start) + 6) % 7;
  const cells: (Date | null)[] = [...Array(leadingEmpty).fill(null), ...days];

  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const weeks: (Date | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return weeks;
}

export function isDateKeyInArchiveRange(
  dateKey: string,
  archiveStartKey: string,
  todayKey: string,
): boolean {
  return dateKey >= archiveStartKey && dateKey <= todayKey;
}

export function sessionToArchiveStatus(session: GameSession | null): ArchivePuzzleStatus {
  if (!session) {
    return 'not_started';
  }
  if (session.status === 'won') {
    return 'won';
  }
  if (session.status === 'lost') {
    return 'lost';
  }
  if (session.status === 'playing' || session.status === 'paused') {
    return 'in_progress';
  }
  return 'not_started';
}

export function getArchiveStatusLabel(status: ArchivePuzzleStatus): string {
  switch (status) {
    case 'won':
      return 'Completed · Won';
    case 'lost':
      return 'Completed · Lost';
    case 'in_progress':
      return 'In Progress';
    default:
      return 'Not Started';
  }
}

export function getArchiveActionLabel(status: ArchivePuzzleStatus): string {
  switch (status) {
    case 'in_progress':
      return 'Resume';
    case 'won':
    case 'lost':
      return 'Replay';
    default:
      return 'Play';
  }
}

export function getArchiveStatusDescription(status: ArchivePuzzleStatus): string {
  switch (status) {
    case 'won':
      return 'You solved this daily puzzle.';
    case 'lost':
      return 'This puzzle was not solved in six tries.';
    case 'in_progress':
      return 'A saved game is ready to continue.';
    default:
      return 'This daily puzzle has not been played yet.';
  }
}

export function getArchiveStatusHeadline(status: ArchivePuzzleStatus): string {
  switch (status) {
    case 'won':
      return 'Solved';
    case 'lost':
      return 'Unsolved';
    case 'in_progress':
      return 'In Progress';
    default:
      return 'Unplayed';
  }
}

export function getMonthNavigationBounds(
  archiveStartKey: string,
  todayKey: string,
): { minMonth: Date; maxMonth: Date } {
  return {
    minMonth: startOfMonth(parseDateKey(archiveStartKey)),
    maxMonth: startOfMonth(parseDateKey(todayKey)),
  };
}

export function canNavigateToMonth(
  targetMonth: Date,
  bounds: { minMonth: Date; maxMonth: Date },
): boolean {
  const target = startOfMonth(targetMonth);
  return !isBefore(target, bounds.minMonth) && !isAfter(target, bounds.maxMonth);
}

export function getPreviousMonth(month: Date): Date {
  return startOfMonth(addMonths(month, -1));
}

export function getNextMonth(month: Date): Date {
  return startOfMonth(addMonths(month, 1));
}

export function monthHasAvailableDates(
  monthDate: Date,
  archiveStartKey: string,
  todayKey: string,
): boolean {
  const monthStart = startOfMonth(monthDate);
  const monthEnd = endOfMonth(monthDate);
  const rangeStart = parseDateKey(archiveStartKey);
  const rangeEnd = parseDateKey(todayKey);

  if (isAfter(monthStart, rangeEnd) || isBefore(monthEnd, rangeStart)) {
    return false;
  }

  const effectiveStart = isBefore(monthStart, rangeStart) ? rangeStart : monthStart;
  const effectiveEnd = isAfter(monthEnd, rangeEnd) ? rangeEnd : monthEnd;

  return eachDayOfInterval({ start: effectiveStart, end: effectiveEnd }).length > 0;
}

export function dateKeyFromDate(date: Date): string {
  return toDateKey(date);
}

export function dateFromDateKey(dateKey: string): Date {
  return startOfDay(parseDateKey(dateKey));
}
