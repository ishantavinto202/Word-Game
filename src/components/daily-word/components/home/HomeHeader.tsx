import { ChartBar, Gear } from 'phosphor-react-native';
import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { BACK_BUTTON_SIZE, SPACING, TYPOGRAPHY } from '../../constants/typography';
import { selectLargeTextMode, useSettingsStore } from '../../stores/settingsStore';

const HEADER_TOP_PADDING = SPACING.sm;
const ICON_SIZE = 24;

interface HomeHeaderProps {
  subtitle: string;
  onStatistics: () => void;
  onSettings: () => void;
}

interface HeaderIconButtonProps {
  onPress: () => void;
  accessibilityLabel: string;
  children: React.ReactNode;
}

function HeaderIconButtonComponent({
  onPress,
  accessibilityLabel,
  children,
}: HeaderIconButtonProps) {
  const handlePress = useCallback(() => {
    onPress();
  }, [onPress]);

  return (
    <Pressable
      onPress={handlePress}
      hitSlop={4}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.iconButton,
        pressed && styles.iconButtonPressed,
      ]}
    >
      {children}
    </Pressable>
  );
}

const HeaderIconButton = memo(HeaderIconButtonComponent);

function HomeHeaderComponent({ subtitle, onStatistics, onSettings }: HomeHeaderProps) {
  const insets = useSafeAreaInsets();
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  return (
    <View style={[styles.wrapper, { paddingTop: insets.top + HEADER_TOP_PADDING }]}>
      <View style={styles.titleRow}>
        <View style={styles.titleBlock}>
          <Text
            style={[
              styles.pageTitle,
              {
                fontSize: TYPOGRAPHY.pageTitle.fontSize * scale,
              },
            ]}
          >
            Daily Word
          </Text>
          <Text
            style={[
              styles.subtitle,
              {
                fontSize: TYPOGRAPHY.body.fontSize * scale,
              },
            ]}
          >
            {subtitle}
          </Text>
        </View>
        <View style={styles.actions}>
          <HeaderIconButton onPress={onStatistics} accessibilityLabel="Statistics">
            <ChartBar size={ICON_SIZE * scale} color={GAME_COLORS.secondaryDark} weight="regular" />
          </HeaderIconButton>
          <HeaderIconButton onPress={onSettings} accessibilityLabel="Settings">
            <Gear size={ICON_SIZE * scale} color={GAME_COLORS.secondaryDark} weight="regular" />
          </HeaderIconButton>
        </View>
      </View>
    </View>
  );
}

export const HomeHeader = memo(HomeHeaderComponent);

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: SPACING.md,
  },
  titleRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  titleBlock: {
    flex: 1,
    paddingRight: SPACING.xs,
  },
  pageTitle: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: TYPOGRAPHY.pageTitle.fontWeight,
    letterSpacing: TYPOGRAPHY.pageTitle.letterSpacing,
  },
  subtitle: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.body.fontWeight,
    lineHeight: 22,
    marginTop: SPACING.xs,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.xs,
    paddingTop: 4,
  },
  iconButton: {
    alignItems: 'center',
    height: BACK_BUTTON_SIZE,
    justifyContent: 'center',
    width: BACK_BUTTON_SIZE,
  },
  iconButtonPressed: {
    opacity: 0.6,
  },
});
