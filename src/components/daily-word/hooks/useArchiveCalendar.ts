import { useFocusEffect } from '@react-navigation/native';
import { startOfMonth } from 'date-fns';
import { useCallback, useMemo, useState } from 'react';
import { loadArchiveStatuses } from '../services/archiveService';
import { puzzleProvider } from '../services/puzzleService';
import type { ArchivePuzzleStatus } from '../types';
import {
  canNavigateToMonth,
  getMonthNavigationBounds,
  getNextMonth,
  getPreviousMonth,
  getMonthCalendarWeeks,
  isDateKeyInArchiveRange,
  monthHasAvailableDates,
} from '../utils/archiveUtils';
import { getArchiveDateKeys, getTodayKey } from '../utils/dateUtils';

export function useArchiveCalendar() {
  const todayKey = useMemo(() => getTodayKey(), []);
  const archiveStartKey = useMemo(() => puzzleProvider.getArchiveStartDateKey(), []);
  const allDateKeys = useMemo(
    () => getArchiveDateKeys(archiveStartKey, todayKey),
    [archiveStartKey, todayKey],
  );
  const monthBounds = useMemo(
    () => getMonthNavigationBounds(archiveStartKey, todayKey),
    [archiveStartKey, todayKey],
  );

  const [visibleMonth, setVisibleMonth] = useState(() => startOfMonth(new Date()));
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(todayKey);
  const [statuses, setStatuses] = useState<Record<string, ArchivePuzzleStatus>>({});
  const [loading, setLoading] = useState(true);

  const refreshStatuses = useCallback(async () => {
    const nextStatuses = await loadArchiveStatuses(allDateKeys);
    setStatuses(nextStatuses);
    setLoading(false);
  }, [allDateKeys]);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      void refreshStatuses();
    }, [refreshStatuses]),
  );

  const weeks = useMemo(() => getMonthCalendarWeeks(visibleMonth), [visibleMonth]);

  const canGoPrevious = useMemo(
    () => canNavigateToMonth(getPreviousMonth(visibleMonth), monthBounds),
    [visibleMonth, monthBounds],
  );

  const canGoNext = useMemo(
    () => canNavigateToMonth(getNextMonth(visibleMonth), monthBounds),
    [visibleMonth, monthBounds],
  );

  const monthHasPuzzles = useMemo(
    () => monthHasAvailableDates(visibleMonth, archiveStartKey, todayKey),
    [visibleMonth, archiveStartKey, todayKey],
  );

  const selectedStatus = selectedDateKey
    ? statuses[selectedDateKey] ?? 'not_started'
    : null;

  const goToPreviousMonth = useCallback(() => {
    if (!canGoPrevious) {
      return;
    }
    setVisibleMonth(getPreviousMonth(visibleMonth));
  }, [canGoPrevious, visibleMonth]);

  const goToNextMonth = useCallback(() => {
    if (!canGoNext) {
      return;
    }
    setVisibleMonth(getNextMonth(visibleMonth));
  }, [canGoNext, visibleMonth]);

  const selectDate = useCallback(
    (dateKey: string) => {
      if (!isDateKeyInArchiveRange(dateKey, archiveStartKey, todayKey)) {
        return;
      }
      setSelectedDateKey(dateKey);
    },
    [archiveStartKey, todayKey],
  );

  const isDateAvailable = useCallback(
    (dateKey: string) => isDateKeyInArchiveRange(dateKey, archiveStartKey, todayKey),
    [archiveStartKey, todayKey],
  );

  return {
    todayKey,
    archiveStartKey,
    visibleMonth,
    selectedDateKey,
    selectedStatus,
    statuses,
    weeks,
    loading,
    canGoPrevious,
    canGoNext,
    monthHasPuzzles,
    goToPreviousMonth,
    goToNextMonth,
    selectDate,
    isDateAvailable,
  };
}
