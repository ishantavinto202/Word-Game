import { ArrowLeft, ChartBar, Gear, Sparkle } from 'phosphor-react-native';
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

  const handleBackPlaceholder = useCallback(() => {
    // Placeholder back action — wire up navigation when ready.
  }, []);

  return (
    <View style={[styles.wrapper, { paddingTop: insets.top + HEADER_TOP_PADDING }]}>
      <View style={styles.topBar}>
        <Pressable
          onPress={handleBackPlaceholder}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          accessibilityHint="Placeholder button"
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
        >
          <ArrowLeft size={22 * scale} color={GAME_COLORS.primaryForeground} weight="bold" />
        </Pressable>
        <View style={styles.actions}>
          <HeaderIconButton onPress={onStatistics} accessibilityLabel="Statistics">
            <ChartBar size={ICON_SIZE * scale} color={GAME_COLORS.primaryForeground} weight="bold" />
          </HeaderIconButton>
          <HeaderIconButton onPress={onSettings} accessibilityLabel="Settings">
            <Gear size={ICON_SIZE * scale} color={GAME_COLORS.primaryForeground} weight="bold" />
          </HeaderIconButton>
        </View>
      </View>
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
          Word Nerd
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
    </View>
  );
}

export const HomeHeader = memo(HomeHeaderComponent);

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: SPACING.sm,
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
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
  titleBlock: {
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
    color: GAME_COLORS.primaryForeground,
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
