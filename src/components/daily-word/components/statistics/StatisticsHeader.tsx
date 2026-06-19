import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft } from 'phosphor-react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { SPACING, TYPOGRAPHY } from '../../constants/typography';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

interface StatisticsHeaderProps {
  onBack: () => void;
}

function StatisticsHeaderComponent({ onBack }: StatisticsHeaderProps) {
  const insets = useSafeAreaInsets();
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const handleBack = useCallback(() => {
    onBack();
  }, [onBack]);

  return (
    <View style={[styles.wrapper, { paddingTop: insets.top + 12 }]}>
      <View style={styles.row}>
        <Pressable
          onPress={handleBack}
          hitSlop={8}
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        >
          <ArrowLeft size={22 * scale} color={GAME_COLORS.secondaryDark} weight="bold" />
        </Pressable>
        <Text
          style={[
            styles.title,
            {
              fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
            },
          ]}
        >
          Statistics
        </Text>
        <View style={styles.backSpacer} />
      </View>
    </View>
  );
}

export const StatisticsHeader = memo(StatisticsHeaderComponent);

const styles = StyleSheet.create({
  wrapper: {
    paddingBottom: SPACING.xs,
    paddingHorizontal: SPACING.sm,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderRadius: 22,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  backSpacer: {
    width: 44,
  },
  title: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: TYPOGRAPHY.sectionTitle.fontWeight,
    letterSpacing: TYPOGRAPHY.sectionTitle.letterSpacing,
  },
  pressed: {
    opacity: 0.75,
  },
});
