import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from './constants/colors';
import { LARGE_TEXT_SCALE } from './constants/config';
import { BACK_BUTTON_SIZE, TYPOGRAPHY } from './constants/typography';
import { ScreenHeader } from './components/common/ScreenHeader';
import { useGameStore } from './stores/gameStore';
import { useSettingsStore, selectLargeTextMode } from './stores/settingsStore';
import { formatSolveTime } from './utils/dateUtils';

interface HeaderProps {
  title: string;
  onBack: () => void;
}

function HeaderTimerComponent() {
  const elapsedMs = useGameStore((s) => s.elapsedMs);
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  return (
    <View style={styles.timerPill}>
      <Text
        numberOfLines={1}
        style={[
          styles.timerText,
          {
            fontSize: TYPOGRAPHY.caption.fontSize * scale,
          },
        ]}
      >
        {formatSolveTime(elapsedMs)}
      </Text>
    </View>
  );
}

const HeaderTimer = memo(HeaderTimerComponent);

function HeaderComponent({ title, onBack }: HeaderProps) {
  return (
    <ScreenHeader
      title={title}
      onBack={onBack}
      titleSize="section"
      bottomSpacing={16}
      rightSlot={<HeaderTimer />}
    />
  );
}

export const Header = memo(HeaderComponent);

const styles = StyleSheet.create({
  timerPill: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderRadius: BACK_BUTTON_SIZE / 2,
    borderWidth: 1,
    height: BACK_BUTTON_SIZE,
    justifyContent: 'center',
    width: 92,
  },
  timerText: {
    color: GAME_COLORS.primaryForeground,
    fontVariant: ['tabular-nums'],
    fontWeight: '700',
    letterSpacing: 0.2,
    textAlign: 'center',
    width: '100%',
  },
});
