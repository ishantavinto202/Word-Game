import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { IconProps } from 'phosphor-react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { CARD_PADDING, CARD_RADIUS, CARD_SHADOW, SPACING, TYPOGRAPHY } from '../../constants/typography';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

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

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.iconWrap}>
        <Icon size={22 * scale} color={GAME_COLORS.secondaryDark} weight="bold" />
      </View>
      <Text
        style={[
          styles.title,
          {
            fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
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
    </Pressable>
  );
}

export const ActionCard = memo(ActionCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: GAME_COLORS.background,
    borderColor: GAME_COLORS.border,
    borderRadius: CARD_RADIUS,
    borderWidth: 1,
    flex: 1,
    minHeight: 120,
    padding: CARD_PADDING,
    ...CARD_SHADOW,
  },
  cardPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.985 }],
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.surface,
    borderRadius: 14,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  title: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: TYPOGRAPHY.sectionTitle.fontWeight,
    letterSpacing: TYPOGRAPHY.sectionTitle.letterSpacing,
    marginTop: SPACING.sm,
  },
  subtitle: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
    marginTop: SPACING.xs,
  },
});
