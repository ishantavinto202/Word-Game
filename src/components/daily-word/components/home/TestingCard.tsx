import { Code } from 'phosphor-react-native';
import React, { memo, useCallback, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import {
  CARD_ELEVATION,
  CARD_RADIUS,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/typography';
import { GameToggle } from '../settings/GameToggle';
import {
  selectLargeTextMode,
  selectUnlimitedDailyPlays,
  useSettingsStore,
} from '../../stores/settingsStore';

const ICON_BADGE_SIZE = 36;
const ICON_SIZE = 18;

function TestingCardComponent() {
  const largeText = useSettingsStore(selectLargeTextMode);
  const unlimitedDailyPlays = useSettingsStore(selectUnlimitedDailyPlays);
  const updateSetting = useSettingsStore((s) => s.updateSetting);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const handleToggle = useCallback(
    (value: boolean) => {
      void updateSetting('unlimitedDailyPlays', value);
    },
    [updateSetting],
  );

  const titleStyle = useMemo(
    () => [
      styles.title,
      {
        fontSize: TYPOGRAPHY.caption.fontSize * scale * 0.85,
      },
    ],
    [scale],
  );

  const labelStyle = useMemo(
    () => [
      styles.label,
      {
        fontSize: TYPOGRAPHY.body.fontSize * scale,
      },
    ],
    [scale],
  );

  const subtitleStyle = useMemo(
    () => [
      styles.subtitle,
      {
        fontSize: TYPOGRAPHY.caption.fontSize * scale,
      },
    ],
    [scale],
  );

  return (
    <View style={styles.section}>
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={styles.iconBadge}>
            <Code
              size={ICON_SIZE * scale}
              color={GAME_COLORS.secondaryLight}
              weight="regular"
            />
          </View>
          <Text style={titleStyle}>Testing</Text>
        </View>

        <View style={styles.toggleRow}>
          <View style={styles.copy}>
            <Text style={labelStyle}>Unlimited Daily Plays</Text>
            <Text style={subtitleStyle}>
              Replay today&apos;s Daily Challenge with a new random word each round.
            </Text>
          </View>
          <GameToggle
            value={unlimitedDailyPlays}
            onValueChange={handleToggle}
            accessibilityLabel="Unlimited Daily Plays"
          />
        </View>
      </View>
    </View>
  );
}

export const TestingCard = memo(TestingCardComponent);

const styles = StyleSheet.create({
  section: {
    marginTop: SPACING.sm,
  },
  card: {
    backgroundColor: GAME_COLORS.bottomSheet,
    borderColor: GAME_COLORS.border,
    borderRadius: CARD_RADIUS,
    borderWidth: 1,
    overflow: 'hidden',
    paddingBottom: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingTop: SPACING.sm,
    ...CARD_ELEVATION,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
    paddingHorizontal: 2,
  },
  iconBadge: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.surface,
    borderRadius: 10,
    height: ICON_BADGE_SIZE,
    justifyContent: 'center',
    width: ICON_BADGE_SIZE,
  },
  title: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  toggleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: SPACING.xs,
    paddingHorizontal: 2,
  },
  copy: {
    flex: 1,
    minWidth: 0,
  },
  label: {
    color: GAME_COLORS.primaryForeground,
    fontWeight: TYPOGRAPHY.body.fontWeight,
  },
  subtitle: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: '500',
    lineHeight: 18,
    marginTop: 2,
    opacity: 0.85,
  },
});
