import { CaretLeft, CaretRight } from 'phosphor-react-native';
import React, { memo, useCallback } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { BACK_BUTTON_SIZE, SPACING, TYPOGRAPHY } from '../../constants/typography';
import type { ArchivePuzzleStatus } from '../../types';
import {
  WEEKDAY_LABELS,
  dateKeyFromDate,
  formatMonthYear,
} from '../../utils/archiveUtils';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';
import { ArchiveCalendarDay } from './ArchiveCalendarDay';

interface ArchiveCalendarProps {
  visibleMonth: Date;
  weeks: (Date | null)[][];
  todayKey: string;
  selectedDateKey: string | null;
  statuses: Record<string, ArchivePuzzleStatus>;
  loading: boolean;
  canGoPrevious: boolean;
  canGoNext: boolean;
  isDateAvailable: (dateKey: string) => boolean;
  onPreviousMonth: () => void;
  onNextMonth: () => void;
  onSelectDate: (dateKey: string) => void;
}

function ArchiveCalendarComponent({
  visibleMonth,
  weeks,
  todayKey,
  selectedDateKey,
  statuses,
  loading,
  canGoPrevious,
  canGoNext,
  isDateAvailable,
  onPreviousMonth,
  onNextMonth,
  onSelectDate,
}: ArchiveCalendarProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;
  const iconSize = 18 * scale;
  const navSize = BACK_BUTTON_SIZE * scale;

  const handlePrevious = useCallback(() => {
    onPreviousMonth();
  }, [onPreviousMonth]);

  const handleNext = useCallback(() => {
    onNextMonth();
  }, [onNextMonth]);

  return (
    <View style={styles.section}>
      <View style={styles.monthNav}>
        <Pressable
          onPress={handlePrevious}
          disabled={!canGoPrevious}
          accessibilityRole="button"
          accessibilityLabel="Previous month"
          accessibilityState={{ disabled: !canGoPrevious }}
          style={({ pressed }) => [
            styles.navButton,
            {
              height: navSize,
              width: navSize,
              borderRadius: navSize / 2,
            },
            !canGoPrevious && styles.navButtonDisabled,
            pressed && canGoPrevious && styles.navButtonPressed,
          ]}
        >
          <CaretLeft
            size={iconSize}
            color={canGoPrevious ? GAME_COLORS.primaryForeground : GAME_COLORS.mutedForeground}
            weight="bold"
          />
        </Pressable>

        <Text
          style={[
            styles.monthLabel,
            {
              fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
            },
          ]}
        >
          {formatMonthYear(visibleMonth)}
        </Text>

        <Pressable
          onPress={handleNext}
          disabled={!canGoNext}
          accessibilityRole="button"
          accessibilityLabel="Next month"
          accessibilityState={{ disabled: !canGoNext }}
          style={({ pressed }) => [
            styles.navButton,
            {
              height: navSize,
              width: navSize,
              borderRadius: navSize / 2,
            },
            !canGoNext && styles.navButtonDisabled,
            pressed && canGoNext && styles.navButtonPressed,
          ]}
        >
          <CaretRight
            size={iconSize}
            color={canGoNext ? GAME_COLORS.primaryForeground : GAME_COLORS.mutedForeground}
            weight="bold"
          />
        </Pressable>
      </View>

      <View style={styles.weekdayRow}>
        {WEEKDAY_LABELS.map((label) => (
          <Text
            key={label}
            style={[
              styles.weekdayLabel,
              {
                fontSize: TYPOGRAPHY.caption.fontSize * scale * 0.8,
              },
            ]}
          >
            {label}
          </Text>
        ))}
      </View>

      {loading ? (
        <View style={styles.loading}>
          <ActivityIndicator size="small" color={GAME_COLORS.primary} />
        </View>
      ) : (
        <View style={styles.weeks}>
          {weeks.map((week, weekIndex) => (
            <View key={`week-${weekIndex}`} style={styles.weekRow}>
              {week.map((date, dayIndex) => {
                if (!date) {
                  return <View key={`empty-${weekIndex}-${dayIndex}`} style={styles.emptyCell} />;
                }

                const dateKey = dateKeyFromDate(date);

                return (
                  <ArchiveCalendarDay
                    key={dateKey}
                    date={date}
                    status={statuses[dateKey] ?? 'not_started'}
                    isToday={dateKey === todayKey}
                    isSelected={dateKey === selectedDateKey}
                    isAvailable={isDateAvailable(dateKey)}
                    scale={scale}
                    onSelect={onSelectDate}
                  />
                );
              })}
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

export const ArchiveCalendar = memo(ArchiveCalendarComponent);

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: SPACING.sm,
    paddingTop: SPACING.sm,
  },
  monthNav: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  navButton: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderWidth: 1,
    justifyContent: 'center',
  },
  navButtonDisabled: {
    opacity: 0.4,
  },
  navButtonPressed: {
    opacity: 0.75,
  },
  monthLabel: {
    color: GAME_COLORS.primaryForeground,
    fontWeight: TYPOGRAPHY.sectionTitle.fontWeight,
    letterSpacing: TYPOGRAPHY.sectionTitle.letterSpacing,
  },
  weekdayRow: {
    flexDirection: 'row',
    marginBottom: 2,
  },
  weekdayLabel: {
    color: GAME_COLORS.secondaryLight,
    flex: 1,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  weeks: {
    gap: 0,
  },
  weekRow: {
    flexDirection: 'row',
  },
  emptyCell: {
    flex: 1,
    minHeight: 48,
  },
  loading: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
  },
});
