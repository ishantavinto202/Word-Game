import { CaretRight } from 'phosphor-react-native';
import type { IconProps } from 'phosphor-react-native';
import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import {
  BUTTON_RADIUS,
  CARD_ELEVATION,
  CARD_RADIUS,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/typography';
import { selectLargeTextMode, useSettingsStore } from '../../stores/settingsStore';

const MODE_ICON_SIZE = 18;
const MODE_BUTTON_HEIGHT = 44;

interface ActionCardProps {
  title: string;
  subtitle: string;
  onPress: () => void;
  icon: React.ComponentType<IconProps>;
  accentColor?: string;
  variant?: 'card' | 'button';
}

function ActionCardComponent({
  title,
  subtitle,
  onPress,
  icon: Icon,
  accentColor = GAME_COLORS.primary,
  variant = 'card',
}: ActionCardProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const handlePress = useCallback(() => {
    onPress();
  }, [onPress]);

  const accessibilityLabel = `${title}. ${subtitle}`;

  if (variant === 'button') {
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
            size={MODE_ICON_SIZE * scale}
            color={GAME_COLORS.white}
            weight="fill"
          />
          <Text
            style={[
              styles.buttonTitle,
              {
                fontSize: TYPOGRAPHY.body.fontSize * scale * 0.94,
              },
            ]}
          >
            {title}
          </Text>
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={[styles.iconBadge, { backgroundColor: `${accentColor}18` }]}>
        <Icon size={MODE_ICON_SIZE * scale} color={accentColor} weight="fill" />
      </View>
      <View style={styles.copy}>
        <Text
          style={[
            styles.title,
            {
              fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale * 0.95,
            },
          ]}
        >
          {title}
        </Text>
        <Text
          style={[
            styles.subtitle,
            {
              fontSize: TYPOGRAPHY.caption.fontSize * scale,
            },
          ]}
        >
          {subtitle}
        </Text>
      </View>
      <View style={styles.chevron}>
        <CaretRight
          size={18 * scale}
          color={GAME_COLORS.secondaryLight}
          weight="bold"
        />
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
    flexDirection: 'row',
    gap: SPACING.xs,
    height: MODE_BUTTON_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: SPACING.sm,
    width: '100%',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonTitle: {
    color: GAME_COLORS.white,
    fontWeight: '800',
    textAlign: 'center',
  },
  card: {
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: GAME_COLORS.bottomSheet,
    borderColor: GAME_COLORS.border,
    borderRadius: CARD_RADIUS,
    borderWidth: 1,
    flexDirection: 'row',
    gap: SPACING.sm,
    minHeight: 80,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
    ...CARD_ELEVATION,
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.985 }],
  },
  iconBadge: {
    alignItems: 'center',
    borderRadius: 16,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  copy: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    color: GAME_COLORS.primaryForeground,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  subtitle: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.body.fontWeight,
    lineHeight: 18,
    marginTop: 2,
  },
  chevron: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
  },
});
