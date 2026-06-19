import { ChartBar, Gear, Sparkle } from 'phosphor-react-native';
import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { BACK_BUTTON_SIZE, SPACING, TYPOGRAPHY } from '../../constants/typography';
import { selectLargeTextMode, useSettingsStore } from '../../stores/settingsStore';

const HEADER_TOP_PADDING = SPACING.xs;
const ICON_SIZE = 22;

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
          <View style={styles.brandRow}>
            <View style={styles.brandIcon}>
              <Sparkle size={16 * scale} color={GAME_COLORS.primary} weight="fill" />
            </View>
            <Text
              style={[
                styles.eyebrow,
                {
                  fontSize: TYPOGRAPHY.caption.fontSize * scale,
                },
              ]}
            >
              Daily Challenge
            </Text>
          </View>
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
            <ChartBar size={ICON_SIZE * scale} color={GAME_COLORS.secondaryDark} weight="bold" />
          </HeaderIconButton>
          <HeaderIconButton onPress={onSettings} accessibilityLabel="Settings">
            <Gear size={ICON_SIZE * scale} color={GAME_COLORS.secondaryDark} weight="bold" />
          </HeaderIconButton>
        </View>
      </View>
    </View>
  );
}

export const HomeHeader = memo(HomeHeaderComponent);

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: SPACING.sm,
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
  brandRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
    marginBottom: 4,
  },
  brandIcon: {
    alignItems: 'center',
    backgroundColor: `${GAME_COLORS.primary}14`,
    borderRadius: 8,
    height: 24,
    justifyContent: 'center',
    width: 24,
  },
  eyebrow: {
    color: GAME_COLORS.primary,
    fontWeight: '800',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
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
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.xs,
    paddingTop: 2,
  },
  iconButton: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderRadius: BACK_BUTTON_SIZE / 2,
    borderWidth: 1,
    height: BACK_BUTTON_SIZE,
    justifyContent: 'center',
    width: BACK_BUTTON_SIZE,
  },
  iconButtonPressed: {
    opacity: 0.75,
  },
});
