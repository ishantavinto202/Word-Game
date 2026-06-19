import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { CARD_PADDING, CARD_RADIUS, CARD_SHADOW, TYPOGRAPHY } from '../../constants/typography';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

interface StatMetricCardProps {
  label: string;
  value: string;
  delay: number;
}

function StatMetricCardComponent({ label, value, delay }: StatMetricCardProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  return (
    <Animated.View
      entering={FadeInDown.duration(420).delay(delay)}
      style={styles.card}
    >
      <Text
        style={[
          styles.value,
          {
            fontSize: 28 * scale,
          },
        ]}
      >
        {value}
      </Text>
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
    </Animated.View>
  );
}

export const StatMetricCard = memo(StatMetricCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: GAME_COLORS.background,
    borderColor: GAME_COLORS.border,
    borderRadius: CARD_RADIUS,
    borderWidth: 1,
    flex: 1,
    minHeight: 88,
    padding: CARD_PADDING,
    ...CARD_SHADOW,
  },
  value: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  label: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
    letterSpacing: TYPOGRAPHY.caption.letterSpacing,
    marginTop: 6,
    textTransform: 'uppercase',
  },
});
