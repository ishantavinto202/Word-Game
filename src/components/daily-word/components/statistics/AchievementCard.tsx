import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { IconProps } from 'phosphor-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { BUTTON_RADIUS, CARD_PADDING, CARD_RADIUS, SPACING, TYPOGRAPHY } from '../../constants/typography';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

interface AchievementCardProps {
  label: string;
  value: string;
  icon: React.ComponentType<IconProps>;
  delay: number;
}

function AchievementCardComponent({ label, value, icon: Icon, delay }: AchievementCardProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  return (
    <Animated.View
      entering={FadeInDown.duration(420).delay(delay)}
      style={styles.card}
    >
      <View style={styles.iconWrap}>
        <Icon size={22 * scale} color={GAME_COLORS.primary} weight="fill" />
      </View>
      <View style={styles.content}>
        <Text
          style={[
            styles.label,
            {
              fontSize: TYPOGRAPHY.caption.fontSize * scale,
            },
          ]}
        >
          {label}
        </Text>
        <Text
          style={[
            styles.value,
            {
              fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
            },
          ]}
        >
          {value}
        </Text>
      </View>
    </Animated.View>
  );
}

export const AchievementCard = memo(AchievementCardComponent);

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderRadius: CARD_RADIUS,
    borderWidth: 1,
    flex: 1,
    flexDirection: 'row',
    minHeight: 76,
    padding: CARD_PADDING,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.background,
    borderColor: GAME_COLORS.border,
    borderRadius: BUTTON_RADIUS,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  content: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  label: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
    letterSpacing: TYPOGRAPHY.caption.letterSpacing,
    textTransform: 'uppercase',
  },
  value: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: '900',
    marginTop: 4,
  },
});
