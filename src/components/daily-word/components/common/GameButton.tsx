import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { BUTTON_RADIUS, TYPOGRAPHY } from '../../constants/typography';

interface GameButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  scale?: number;
  disabled?: boolean;
  icon?: React.ReactNode;
  accessibilityLabel?: string;
}

function GameButtonComponent({
  label,
  onPress,
  variant = 'primary',
  scale = 1,
  disabled = false,
  icon,
  accessibilityLabel,
}: GameButtonProps) {
  const handlePress = useCallback(() => {
    if (!disabled) {
      onPress();
    }
  }, [disabled, onPress]);

  const isPrimary = variant === 'primary';

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.pressable,
        pressed && !disabled && styles.pressed,
      ]}
    >
      <View
        style={[
          styles.button,
          isPrimary ? styles.primaryButton : styles.secondaryButton,
          disabled && styles.buttonDisabled,
        ]}
      >
        {icon}
        <Text
          style={[
            isPrimary ? styles.primaryText : styles.secondaryText,
            {
              fontSize: TYPOGRAPHY.body.fontSize * scale,
            },
            disabled && styles.textDisabled,
          ]}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

export const GameButton = memo(GameButtonComponent);

const styles = StyleSheet.create({
  pressable: {
    width: '100%',
  },
  button: {
    alignItems: 'center',
    borderRadius: BUTTON_RADIUS,
    flexDirection: 'row',
    gap: 8,
    height: 48,
    justifyContent: 'center',
    width: '100%',
  },
  primaryButton: {
    backgroundColor: GAME_COLORS.primary,
  },
  secondaryButton: {
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderWidth: 1,
  },
  buttonDisabled: {
    opacity: 0.55,
  },
  primaryText: {
    color: GAME_COLORS.white,
    fontWeight: '700',
  },
  secondaryText: {
    color: GAME_COLORS.primaryForeground,
    fontWeight: '700',
  },
  textDisabled: {
    color: GAME_COLORS.secondaryLight,
  },
  pressed: {
    opacity: 0.82,
  },
});
