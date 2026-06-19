import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { CARD_PADDING, CARD_RADIUS, CARD_SHADOW, SPACING, TYPOGRAPHY } from '../../constants/typography';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';
import { getStreakMessage } from '../../utils/statisticsUtils';

interface StreakHeroCardProps {
  streak: number;
  gamesPlayed: number;
}

function StreakHeroCardComponent({ streak, gamesPlayed }: StreakHeroCardProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;
  const message = getStreakMessage(streak, gamesPlayed);

  return (
    <Animated.View entering={FadeInDown.duration(450).delay(0)} style={styles.card}>
      <Text
        style={[
          styles.value,
          {
            fontSize: 64 * scale,
          },
        ]}
      >
        {streak}
      </Text>
      <Text
        style={[
          styles.label,
          {
            fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
          },
        ]}
      >
        Current Streak
      </Text>
      <Text
        style={[
          styles.message,
          {
            fontSize: TYPOGRAPHY.body.fontSize * scale,
          },
        ]}
      >
        {message}
      </Text>
    </Animated.View>
  );
}

export const StreakHeroCard = memo(StreakHeroCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: GAME_COLORS.primary,
    borderRadius: CARD_RADIUS,
    padding: CARD_PADDING,
    ...CARD_SHADOW,
  },
  value: {
    color: GAME_COLORS.white,
    fontWeight: '900',
    letterSpacing: -2,
    lineHeight: 68,
  },
  label: {
    color: GAME_COLORS.white,
    fontWeight: '800',
    marginTop: SPACING.xs,
    opacity: 0.95,
  },
  message: {
    color: GAME_COLORS.white,
    fontWeight: '600',
    marginTop: SPACING.sm,
    opacity: 0.88,
  },
});
