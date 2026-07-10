import { Play } from 'phosphor-react-native';
import React, { memo, useCallback, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import {
  BUTTON_RADIUS,
  PRIMARY_BUTTON_HEIGHT,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/typography';
import { selectLargeTextMode, useSettingsStore } from '../../stores/settingsStore';

interface DailyPuzzleCTAProps {
  dailyCompleted: boolean;
  dailyInProgress: boolean;
  unlimitedDailyPlays: boolean;
  onPress: () => void;
}

function DailyPuzzleCTAComponent({
  dailyCompleted,
  dailyInProgress,
  unlimitedDailyPlays,
  onPress,
}: DailyPuzzleCTAProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const handlePress = useCallback(() => {
    onPress();
  }, [onPress]);

  const isDisabled = dailyCompleted && !unlimitedDailyPlays;

  const buttonLabel = useMemo(() => {
    if (dailyCompleted && unlimitedDailyPlays) return 'Play Again';
    if (dailyCompleted) return 'Completed Today';
    if (dailyInProgress) return 'Continue Daily Puzzle';
    return 'Play Daily Puzzle';
  }, [dailyCompleted, dailyInProgress, unlimitedDailyPlays]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={buttonLabel}
      accessibilityState={{ disabled: isDisabled }}
      style={({ pressed }) => [
        styles.button,
        pressed && !isDisabled && styles.buttonPressed,
      ]}
    >
      <View
        style={[
          styles.buttonContent,
          isDisabled && styles.buttonContentDisabled,
        ]}
      >
        <Play
          size={20 * scale}
          color={isDisabled ? GAME_COLORS.secondaryLight : GAME_COLORS.white}
          weight="fill"
        />
        <Text
          style={[
            styles.buttonText,
            isDisabled && styles.buttonTextDisabled,
            {
              fontSize: TYPOGRAPHY.body.fontSize * scale,
            },
          ]}
        >
          {buttonLabel}
        </Text>
      </View>
    </Pressable>
  );
}

export const DailyPuzzleCTA = memo(DailyPuzzleCTAComponent);

const styles = StyleSheet.create({
  button: {
    width: '100%',
  },
  buttonContent: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.primary,
    borderRadius: BUTTON_RADIUS,
    flexDirection: 'row',
    gap: SPACING.xs,
    height: PRIMARY_BUTTON_HEIGHT,
    justifyContent: 'center',
  },
  buttonContentDisabled: {
    backgroundColor: GAME_COLORS.surfaceStrong,
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonText: {
    color: GAME_COLORS.white,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  buttonTextDisabled: {
    color: GAME_COLORS.secondaryLight,
  },
});
