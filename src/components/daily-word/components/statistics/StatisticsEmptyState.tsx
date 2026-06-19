import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ChartBar } from 'phosphor-react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { BUTTON_RADIUS, CARD_PADDING, CARD_RADIUS, SPACING, TYPOGRAPHY } from '../../constants/typography';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

function StatisticsEmptyStateComponent() {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  return (
    <Animated.View entering={FadeInDown.duration(450)} style={styles.card}>
      <View style={styles.iconWrap}>
        <ChartBar size={28 * scale} color={GAME_COLORS.primary} weight="bold" />
      </View>
      <Text
        style={[
          styles.title,
          {
            fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
          },
        ]}
      >
        No stats yet
      </Text>
      <Text
        style={[
          styles.message,
          {
            fontSize: TYPOGRAPHY.body.fontSize * scale,
          },
        ]}
      >
        Complete your first daily puzzle to unlock streaks, guess distribution, and play history.
      </Text>
    </Animated.View>
  );
}

export const StatisticsEmptyState = memo(StatisticsEmptyStateComponent);

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderRadius: CARD_RADIUS,
    borderWidth: 1,
    padding: CARD_PADDING,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.background,
    borderColor: GAME_COLORS.border,
    borderRadius: BUTTON_RADIUS,
    borderWidth: 1,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
  title: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: '900',
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  message: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.body.fontWeight,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
});
