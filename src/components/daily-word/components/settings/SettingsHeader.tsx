import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft } from 'phosphor-react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

const HORIZONTAL_PADDING = 24;
const BOTTOM_SPACING = 24;
const BACK_BUTTON_SIZE = 44;
const TITLE_FONT_SIZE = 30;

interface SettingsHeaderProps {
  onBack: () => void;
}

function SettingsHeaderComponent({ onBack }: SettingsHeaderProps) {
  const insets = useSafeAreaInsets();
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const handleBack = useCallback(() => {
    onBack();
  }, [onBack]);

  return (
    <View
      style={[
        styles.wrapper,
        {
          paddingTop: insets.top,
          paddingHorizontal: HORIZONTAL_PADDING,
          paddingBottom: BOTTOM_SPACING,
        },
      ]}
    >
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
        <Text
          style={[
            styles.title,
            {
              fontSize: TITLE_FONT_SIZE * scale,
            },
          ]}
        >
          Settings
        </Text>
        <View style={styles.backSpacer} />
      </View>
    </View>
  );
}

export const SettingsHeader = memo(SettingsHeaderComponent);

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: GAME_COLORS.background,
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
  backSpacer: {
    width: BACK_BUTTON_SIZE,
  },
  title: {
    color: GAME_COLORS.primaryForeground,
    fontWeight: '700',
    letterSpacing: -0.4,
    textAlign: 'center',
  },
});
