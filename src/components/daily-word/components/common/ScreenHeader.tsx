import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft } from 'phosphor-react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import {
  BACK_BUTTON_SIZE,
  SCREEN_HORIZONTAL_PADDING,
  SCREEN_TITLE_SIZE,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/typography';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

interface ScreenHeaderProps {
  title: string;
  onBack: () => void;
  titleSize?: 'screen' | 'section';
  bottomSpacing?: number;
  rightSlot?: React.ReactNode;
}

function ScreenHeaderComponent({
  title,
  onBack,
  titleSize = 'screen',
  bottomSpacing = SPACING.md,
  rightSlot,
}: ScreenHeaderProps) {
  const insets = useSafeAreaInsets();
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const handleBack = useCallback(() => {
    onBack();
  }, [onBack]);

  const titleFontSize =
    titleSize === 'screen'
      ? SCREEN_TITLE_SIZE * scale
      : TYPOGRAPHY.sectionTitle.fontSize * scale;

  return (
    <View
      style={[
        styles.wrapper,
        {
          paddingTop: insets.top,
          paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
          paddingBottom: bottomSpacing,
        },
      ]}
    >
      <View style={styles.headerBar}>
        <View style={styles.row}>
          <Pressable
            onPress={handleBack}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          >
            <ArrowLeft size={22 * scale} color={GAME_COLORS.primaryForeground} weight="bold" />
          </Pressable>
          {rightSlot ?? <View style={styles.sideSpacer} />}
        </View>
        <View pointerEvents="none" style={styles.titleOverlay}>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[
              styles.title,
              titleSize === 'section' && styles.sectionTitle,
              {
                fontSize: titleFontSize,
              },
            ]}
          >
            {title}
          </Text>
        </View>
      </View>
    </View>
  );
}

export const ScreenHeader = memo(ScreenHeaderComponent);

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: GAME_COLORS.background,
  },
  headerBar: {
    minHeight: BACK_BUTTON_SIZE,
    position: 'relative',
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
    borderRadius: BACK_BUTTON_SIZE / 2,
    borderWidth: 1,
    height: BACK_BUTTON_SIZE,
    justifyContent: 'center',
    width: BACK_BUTTON_SIZE,
  },
  backButtonPressed: {
    opacity: 0.75,
  },
  sideSpacer: {
    width: BACK_BUTTON_SIZE,
  },
  titleOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: BACK_BUTTON_SIZE + SPACING.xs,
  },
  title: {
    color: GAME_COLORS.primaryForeground,
    fontWeight: '700',
    letterSpacing: -0.4,
    textAlign: 'center',
    width: '100%',
  },
  sectionTitle: {
    fontWeight: TYPOGRAPHY.sectionTitle.fontWeight,
    letterSpacing: TYPOGRAPHY.sectionTitle.letterSpacing,
  },
});
