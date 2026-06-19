import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft } from 'phosphor-react-native';
import { GAME_COLORS } from './constants/colors';
import { LARGE_TEXT_SCALE } from './constants/config';
import { useGameStore } from './stores/gameStore';
import { useSettingsStore, selectLargeTextMode } from './stores/settingsStore';
import { formatSolveTime } from './utils/dateUtils';

const SIDE_SLOT_WIDTH = 72;
const HEADER_ROW_HEIGHT = 56;
const CONTENT_PADDING_TOP = 16;
const CONTENT_PADDING_HORIZONTAL = 20;

interface HeaderProps {
  title: string;
  onBack: () => void;
}

interface BackButtonProps {
  onBack: () => void;
  scale: number;
}

interface TitleProps {
  title: string;
  scale: number;
}

function BackButtonComponent({ onBack, scale }: BackButtonProps) {
  const handlePress = useCallback(() => {
    onBack();
  }, [onBack]);

  return (
    <Pressable onPress={handlePress} hitSlop={12} style={styles.iconButton}>
      <ArrowLeft size={21 * scale} color={GAME_COLORS.secondaryDark} />
    </Pressable>
  );
}

const BackButton = memo(BackButtonComponent);

function TitleComponent({ title, scale }: TitleProps) {
  return (
    <Text
      numberOfLines={1}
      ellipsizeMode="tail"
      style={[
        styles.title,
        {
          fontSize: 16 * scale,
        },
      ]}
    >
      {title}
    </Text>
  );
}

const Title = memo(TitleComponent);

function HeaderTimerComponent() {
  const elapsedMs = useGameStore((s) => s.elapsedMs);
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  return (
    <Text
      numberOfLines={1}
      style={[
        styles.timerText,
        {
          fontSize: 13 * scale,
        },
      ]}
    >
      {formatSolveTime(elapsedMs)}
    </Text>
  );
}

const HeaderTimer = memo(HeaderTimerComponent);

function HeaderComponent({ title, onBack }: HeaderProps) {
  const insets = useSafeAreaInsets();
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  return (
    <View style={[styles.safeArea, { paddingTop: insets.top + CONTENT_PADDING_TOP }]}>
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <View style={styles.sideSlot}>
            <BackButton onBack={onBack} scale={scale} />
          </View>
          <View style={styles.centerSlot}>
            <Title title={title} scale={scale} />
          </View>
          <View style={styles.sideSlotRight}>
            <HeaderTimer />
          </View>
        </View>
      </View>
    </View>
  );
}

export const Header = memo(HeaderComponent);

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: GAME_COLORS.background,
  },
  content: {
    paddingHorizontal: CONTENT_PADDING_HORIZONTAL,
    paddingTop: CONTENT_PADDING_TOP,
  },
  headerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    height: HEADER_ROW_HEIGHT,
  },
  sideSlot: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: SIDE_SLOT_WIDTH,
  },
  sideSlotRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    width: SIDE_SLOT_WIDTH,
  },
  centerSlot: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  iconButton: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderRadius: 13,
    borderWidth: 1,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  title: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: '900',
    letterSpacing: -0.2,
    textAlign: 'center',
  },
  timerText: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: '900',
    textAlign: 'right',
  },
});
