import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CalendarBlank } from 'phosphor-react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import {
  BUTTON_RADIUS,
  PRIMARY_BUTTON_HEIGHT,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/typography';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

const ICON_SIZE = 20;

interface ArchivePuzzleRowProps {
  dateKey: string;
  displayDate: string;
  scale: number;
  onPress: (dateKey: string) => void;
}

const ArchivePuzzleRow = memo(function ArchivePuzzleRow({
  dateKey,
  displayDate,
  scale,
  onPress,
}: ArchivePuzzleRowProps) {
  const handlePress = useCallback(() => {
    onPress(dateKey);
  }, [dateKey, onPress]);

  const accessibilityLabel = `${displayDate} daily puzzle`;

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
      ]}
    >
      <View style={styles.buttonContent}>
        <CalendarBlank
          size={ICON_SIZE * scale}
          color={GAME_COLORS.white}
          weight="fill"
        />
        <Text
          style={[
            styles.buttonLabel,
            {
              fontSize: TYPOGRAPHY.body.fontSize * scale,
            },
          ]}
          numberOfLines={1}
        >
          {displayDate}
          <Text style={styles.buttonLabelMuted}>{' · Daily Puzzle'}</Text>
        </Text>
      </View>
    </Pressable>
  );
});

interface ArchivePuzzleListProps {
  dateKeys: string[];
  displayDates: Record<string, string>;
  onPressPuzzle: (dateKey: string) => void;
}

function ArchivePuzzleListComponent({
  dateKeys,
  displayDates,
  onPressPuzzle,
}: ArchivePuzzleListProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  return (
    <View style={styles.list}>
      {dateKeys.map((dateKey) => (
        <ArchivePuzzleRow
          key={dateKey}
          dateKey={dateKey}
          displayDate={displayDates[dateKey] ?? dateKey}
          scale={scale}
          onPress={onPressPuzzle}
        />
      ))}
    </View>
  );
}

export const ArchivePuzzleList = memo(ArchivePuzzleListComponent);

const styles = StyleSheet.create({
  list: {
    gap: SPACING.sm,
    width: '100%',
  },
  button: {
    alignSelf: 'stretch',
    width: '100%',
  },
  buttonContent: {
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: GAME_COLORS.primary,
    borderRadius: BUTTON_RADIUS,
    flexDirection: 'row',
    gap: SPACING.xs,
    height: PRIMARY_BUTTON_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: SPACING.sm,
    width: '100%',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonLabel: {
    color: GAME_COLORS.white,
    flexShrink: 1,
    fontWeight: '700',
    textAlign: 'center',
  },
  buttonLabelMuted: {
    color: GAME_COLORS.white,
    fontWeight: TYPOGRAPHY.body.fontWeight,
    opacity: 0.85,
  },
});
