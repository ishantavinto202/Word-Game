import type { IconProps } from 'phosphor-react-native';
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

const ACTION_ICON_SIZE = 20;

interface ActionCardProps {
  title: string;
  subtitle: string;
  onPress: () => void;
  icon: React.ComponentType<IconProps>;
}

function ActionCardComponent({ title, subtitle, onPress, icon: Icon }: ActionCardProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const handlePress = useCallback(() => {
    onPress();
  }, [onPress]);

  const accessibilityLabel = `${title}. ${subtitle}`;

  const buttonLabel = useMemo(
    () => `${title} ${subtitle.toLowerCase()}`,
    [title, subtitle],
  );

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
        <Icon
          size={ACTION_ICON_SIZE * scale}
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
        >
          {buttonLabel}
        </Text>
      </View>
    </Pressable>
  );
}

export const ActionCard = memo(ActionCardComponent);

const styles = StyleSheet.create({
  button: {
    alignSelf: 'stretch',
    width: '100%',
  },
  buttonContent: {
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: GAME_COLORS.primary,
    borderRadius: BUTTON_RADIUS,
    flexDirection: 'column',
    gap: 4,
    justifyContent: 'center',
    minHeight: PRIMARY_BUTTON_HEIGHT,
    paddingHorizontal: SPACING.xs,
    paddingVertical: SPACING.sm,
    width: '100%',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonLabel: {
    color: GAME_COLORS.white,
    fontWeight: '700',
    textAlign: 'center',
  },
});
