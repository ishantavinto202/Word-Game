import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';
import type { ArchivePuzzleStatus } from '../../types';
import { dateKeyFromDate } from '../../utils/archiveUtils';

const DAY_CIRCLE_SIZE = 38;

interface ArchiveCalendarDayProps {
  date: Date;
  status: ArchivePuzzleStatus;
  isToday: boolean;
  isSelected: boolean;
  isAvailable: boolean;
  scale: number;
  onSelect: (dateKey: string) => void;
}

function ArchiveCalendarDayComponent({
  date,
  status,
  isToday,
  isSelected,
  isAvailable,
  scale,
  onSelect,
}: ArchiveCalendarDayProps) {
  const dateKey = dateKeyFromDate(date);
  const dayNumber = date.getDate();
  const circleSize = DAY_CIRCLE_SIZE * scale;
  const isInProgress = status === 'in_progress';
  const isSolved = status === 'won';
  const isLost = status === 'lost';
  const hasStatusFill = isInProgress || isSolved || isLost;
  const showTodayOutline = isToday && !isSelected && !hasStatusFill;

  const handlePress = useCallback(() => {
    onSelect(dateKey);
  }, [dateKey, onSelect]);

  const accessibilityLabel = `${dateKey}${isToday ? ', today' : ''}${
    isSelected ? ', selected' : ''
  }${isInProgress ? ', in progress' : ''}${isSolved ? ', solved' : ''}${isLost ? ', lost' : ''}`;

  return (
    <View style={styles.cellSlot}>
      <Pressable
        onPress={handlePress}
        disabled={!isAvailable}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ disabled: !isAvailable, selected: isSelected }}
        style={({ pressed }) => [
          styles.pressable,
          pressed && isAvailable && styles.pressablePressed,
        ]}
      >
        <View
          style={[
            styles.dayCircle,
            {
              width: circleSize,
              height: circleSize,
              borderRadius: circleSize / 2,
            },
            isInProgress && styles.dayCircleInProgress,
            isSolved && styles.dayCircleSolved,
            isLost && styles.dayCircleLost,
            isSelected && !hasStatusFill && styles.dayCircleSelected,
            isSelected && hasStatusFill && styles.dayCircleSelectedStroke,
            showTodayOutline && styles.dayCircleToday,
            !isAvailable && styles.dayCircleDisabled,
          ]}
        >
          <Text
            style={[
              styles.dayNumber,
              {
                fontSize: TYPOGRAPHY.body.fontSize * scale * 0.88,
              },
              isSelected && !hasStatusFill && styles.dayNumberSelected,
              isInProgress && styles.dayNumberOnYellowFill,
              (isSolved || isLost) && styles.dayNumberOnStatusFill,
              !isAvailable && styles.dayNumberDisabled,
            ]}
          >
            {dayNumber}
          </Text>
        </View>
      </Pressable>
    </View>
  );
}

export const ArchiveCalendarDay = memo(ArchiveCalendarDayComponent);

const styles = StyleSheet.create({
  cellSlot: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    minHeight: 52,
  },
  pressable: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressablePressed: {
    opacity: 0.78,
  },
  dayCircle: {
    alignItems: 'center',
    borderColor: 'transparent',
    borderWidth: 2,
    justifyContent: 'center',
  },
  dayCircleSelected: {
    backgroundColor: GAME_COLORS.primary,
    borderColor: GAME_COLORS.primary,
  },
  dayCircleSelectedStroke: {
    borderColor: GAME_COLORS.primary,
    borderWidth: 2,
  },
  dayCircleInProgress: {
    backgroundColor: GAME_COLORS.misplaced,
    borderColor: GAME_COLORS.misplaced,
  },
  dayCircleSolved: {
    backgroundColor: GAME_COLORS.green,
    borderColor: GAME_COLORS.green,
  },
  dayCircleLost: {
    backgroundColor: GAME_COLORS.red,
    borderColor: GAME_COLORS.red,
  },
  dayCircleToday: {
    borderColor: GAME_COLORS.primary,
  },
  dayCircleDisabled: {
    opacity: 0.32,
  },
  dayNumber: {
    color: GAME_COLORS.primaryForeground,
    fontVariant: ['tabular-nums'],
    fontWeight: '700',
  },
  dayNumberSelected: {
    color: GAME_COLORS.white,
  },
  dayNumberOnYellowFill: {
    color: GAME_COLORS.secondary,
  },
  dayNumberOnStatusFill: {
    color: GAME_COLORS.white,
  },
  dayNumberDisabled: {
    color: GAME_COLORS.secondaryLight,
  },
});
