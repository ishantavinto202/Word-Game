import { format, startOfDay, addDays, differenceInCalendarDays } from 'date-fns';

export function toDateKey(date: Date): string {
  return format(startOfDay(date), 'yyyy-MM-dd');
}

export function parseDateKey(dateKey: string): Date {
  const [year, month, day] = dateKey.split('-').map(Number);
  return startOfDay(new Date(year, month - 1, day));
}

export function getTodayKey(): string {
  return toDateKey(new Date());
}

export function getTomorrowKey(): string {
  return toDateKey(addDays(new Date(), 1));
}

export function getMsUntilNextPuzzle(): number {
  const now = new Date();
  const tomorrow = startOfDay(addDays(now, 1));
  return tomorrow.getTime() - now.getTime();
}

export function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatSolveTime(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}hr ${minutes}min`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }
  return `${seconds}s`;
}

export function getArchiveDateKeys(startDateKey: string, endDateKey: string): string[] {
  const start = parseDateKey(startDateKey);
  const end = parseDateKey(endDateKey);
  const days = differenceInCalendarDays(end, start);
  const keys: string[] = [];

  for (let i = 0; i <= days; i++) {
    keys.push(toDateKey(addDays(start, i)));
  }

  return keys;
}

export function formatDisplayDate(dateKey: string): string {
  return format(parseDateKey(dateKey), 'MMM d, yyyy');
}

export function formatHeaderDate(dateKey: string): string {
  return format(parseDateKey(dateKey), 'dd-MM-yyyy');
}
