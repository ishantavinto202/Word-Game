import React, { memo, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { SPACING, TYPOGRAPHY } from '../../constants/typography';
import { formatCountdown, getMsUntilNextPuzzle } from '../../utils/dateUtils';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

function NextPuzzleCountdownComponent() {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;
  const [remaining, setRemaining] = useState(getMsUntilNextPuzzle());

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining(getMsUntilNextPuzzle());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.label,
          {
            fontSize: TYPOGRAPHY.caption.fontSize * scale,
          },
        ]}
      >
        Next puzzle in
      </Text>
      <Text
        style={[
          styles.timer,
          {
            fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
          },
        ]}
      >
        {formatCountdown(remaining)}
      </Text>
    </View>
  );
}

export const NextPuzzleCountdown = memo(NextPuzzleCountdownComponent);

const styles = StyleSheet.create({
  container: {
    marginTop: SPACING.xs,
  },
  label: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
    textAlign: 'center',
  },
  timer: {
    color: GAME_COLORS.primary,
    fontVariant: ['tabular-nums'],
    fontWeight: '800',
    letterSpacing: -0.3,
    marginTop: 4,
    textAlign: 'center',
  },
});
