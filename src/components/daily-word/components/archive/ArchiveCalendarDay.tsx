import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';
import type { ArchivePuzzleStatus } from '../../types';
import { dateKeyFromDate } from '../../utils/archiveUtils';

const DAY_CIRCLE_SIZE = 38;
const INDICATOR_SIZE = 5;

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
  const isCompleted = status === 'won' || status === 'lost';

  const handlePress = useCallback(() => {
    onSelect(dateKey);
  }, [dateKey, onSelect]);

  const accessibilityLabel = `${dateKey}${isToday ? ', today' : ''}${
    isSelected ? ', selected' : ''
  }${isCompleted ? `, ${status}` : ''}`;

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
            isSelected && styles.dayCircleSelected,
            isToday && !isSelected && styles.dayCircleToday,
            !isAvailable && styles.dayCircleDisabled,
          ]}
        >
          <Text
            style={[
              styles.dayNumber,
              {
                fontSize: TYPOGRAPHY.body.fontSize * scale * 0.88,
              },
              isSelected && styles.dayNumberSelected,
              !isAvailable && styles.dayNumberDisabled,
            ]}
          >
            {dayNumber}
          </Text>
        </View>

        {isAvailable && isCompleted && (
          <View style={styles.indicatorSlot}>
            {status === 'won' && (
              <View
                style={[
                  styles.indicatorFilled,
                  isSelected && styles.indicatorFilledSelected,
                ]}
              />
            )}
            {status === 'lost' && (
              <View
                style={[
                  styles.indicatorOutlined,
                  isSelected && styles.indicatorOutlinedSelected,
                ]}
              />
            )}
          </View>
        )}

        {isAvailable && status === 'in_progress' && (
          <View style={styles.indicatorSlot}>
            <View
              style={[
                styles.indicatorHalfWrap,
                isSelected && styles.indicatorHalfWrapSelected,
              ]}
            >
              <View
                style={[
                  styles.indicatorHalfFill,
                  isSelected && styles.indicatorHalfFillSelected,
                ]}
              />
            </View>
          </View>
        )}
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
    paddingBottom: 6,
  },
  pressablePressed: {
    opacity: 0.78,
  },
  dayCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircleSelected: {
    backgroundColor: GAME_COLORS.primary,
  },
  dayCircleToday: {
    borderColor: GAME_COLORS.primary,
    borderWidth: 2,
  },
  dayCircleDisabled: {
    opacity: 0.32,
  },
  dayNumber: {
    color: GAME_COLORS.secondaryDark,
    fontVariant: ['tabular-nums'],
    fontWeight: '700',
  },
  dayNumberSelected: {
    color: GAME_COLORS.white,
  },
  dayNumberDisabled: {
    color: GAME_COLORS.secondaryLight,
  },
  indicatorSlot: {
    alignItems: 'center',
    bottom: 0,
    justifyContent: 'center',
    position: 'absolute',
  },
  indicatorFilled: {
    backgroundColor: GAME_COLORS.primary,
    borderRadius: INDICATOR_SIZE / 2,
    height: INDICATOR_SIZE,
    width: INDICATOR_SIZE,
  },
  indicatorFilledSelected: {
    backgroundColor: GAME_COLORS.white,
  },
  indicatorOutlined: {
    borderColor: GAME_COLORS.primary,
    borderRadius: INDICATOR_SIZE / 2,
    borderWidth: 1.5,
    height: INDICATOR_SIZE,
    width: INDICATOR_SIZE,
  },
  indicatorOutlinedSelected: {
    borderColor: GAME_COLORS.white,
  },
  indicatorHalfWrap: {
    borderColor: GAME_COLORS.primary,
    borderRadius: INDICATOR_SIZE / 2,
    borderWidth: 1.5,
    height: INDICATOR_SIZE,
    overflow: 'hidden',
    width: INDICATOR_SIZE,
  },
  indicatorHalfWrapSelected: {
    borderColor: GAME_COLORS.white,
  },
  indicatorHalfFill: {
    backgroundColor: GAME_COLORS.primary,
    height: '50%',
    width: '100%',
  },
  indicatorHalfFillSelected: {
    backgroundColor: GAME_COLORS.white,
  },
});
