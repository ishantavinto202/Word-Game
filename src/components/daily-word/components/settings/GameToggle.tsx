import React, { memo, useCallback, useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { GAME_COLORS } from '../../constants/colors';

const TRACK_WIDTH = 52;
const TRACK_HEIGHT = 30;
const THUMB_SIZE = 24;
const TRACK_PADDING = 3;
const THUMB_TRAVEL = TRACK_WIDTH - THUMB_SIZE - TRACK_PADDING * 2;

const OFF_TRACK_COLOR = GAME_COLORS.input;
const OFF_BORDER_COLOR = GAME_COLORS.border;

const SPRING_CONFIG = {
  damping: 18,
  stiffness: 320,
  mass: 0.7,
};

interface GameToggleProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  accessibilityLabel: string;
}

function GameToggleComponent({
  value,
  onValueChange,
  disabled = false,
  accessibilityLabel,
}: GameToggleProps) {
  const progress = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    progress.value = withSpring(value ? 1 : 0, SPRING_CONFIG);
  }, [progress, value]);

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [OFF_TRACK_COLOR, GAME_COLORS.primary],
    ),
    borderColor: interpolateColor(
      progress.value,
      [0, 1],
      [OFF_BORDER_COLOR, GAME_COLORS.primary],
    ),
    shadowOpacity: progress.value * 0.22,
  }));

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: progress.value * THUMB_TRAVEL }],
  }));

  const handlePress = useCallback(() => {
    if (disabled) {
      return;
    }
    onValueChange(!value);
  }, [disabled, onValueChange, value]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      accessibilityLabel={accessibilityLabel}
      hitSlop={8}
      style={styles.touchTarget}
    >
      <Animated.View style={[styles.track, trackStyle, disabled && styles.trackDisabled]}>
        <Animated.View style={[styles.thumb, thumbStyle, disabled && styles.thumbDisabled]} />
      </Animated.View>
    </Pressable>
  );
}

export const GameToggle = memo(GameToggleComponent);

const styles = StyleSheet.create({
  touchTarget: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  track: {
    borderRadius: TRACK_HEIGHT / 2,
    borderWidth: 1,
    height: TRACK_HEIGHT,
    justifyContent: 'center',
    padding: TRACK_PADDING,
    shadowColor: GAME_COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    width: TRACK_WIDTH,
  },
  trackDisabled: {
    opacity: 0.45,
    shadowOpacity: 0,
  },
  thumb: {
    backgroundColor: GAME_COLORS.primaryForeground,
    borderRadius: THUMB_SIZE / 2,
    height: THUMB_SIZE,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    width: THUMB_SIZE,
  },
  thumbDisabled: {
    shadowOpacity: 0,
  },
});
