import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChartBar, Gear } from 'phosphor-react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { SPACING, TYPOGRAPHY } from '../../constants/typography';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

const HEADER_TOP_PADDING = 20;
const ICON_BUTTON_SIZE = 44;
const ICON_SIZE = 22;

interface HomeHeaderProps {
  subtitle: string;
  onStatistics: () => void;
  onSettings: () => void;
}

interface HeaderIconButtonProps {
  onPress: () => void;
  children: React.ReactNode;
}

function HeaderIconButtonComponent({ onPress, children }: HeaderIconButtonProps) {
  const handlePress = useCallback(() => {
    onPress();
  }, [onPress]);

  return (
    <Pressable
      onPress={handlePress}
      hitSlop={8}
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
        <View style={styles.actions}>
          <HeaderIconButton onPress={onStatistics}>
            <ChartBar size={ICON_SIZE * scale} color={GAME_COLORS.primary} weight="bold" />
          </HeaderIconButton>
          <HeaderIconButton onPress={onSettings}>
            <Gear size={ICON_SIZE * scale} color={GAME_COLORS.primary} weight="bold" />
          </HeaderIconButton>
        </View>
      </View>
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
  );
}

export const HomeHeader = memo(HomeHeaderComponent);

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: SPACING.sm,
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pageTitle: {
    color: GAME_COLORS.secondaryDark,
    flex: 1,
    fontWeight: TYPOGRAPHY.pageTitle.fontWeight,
    letterSpacing: TYPOGRAPHY.pageTitle.letterSpacing,
  },
  subtitle: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.body.fontWeight,
    marginTop: SPACING.xs,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  iconButton: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderRadius: ICON_BUTTON_SIZE / 2,
    borderWidth: 1,
    height: ICON_BUTTON_SIZE,
    justifyContent: 'center',
    width: ICON_BUTTON_SIZE,
  },
  iconButtonPressed: {
    opacity: 0.75,
  },
});
