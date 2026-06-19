import React, { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Lightbulb } from 'phosphor-react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import {
  BUTTON_RADIUS,
  CONTAINER_RADIUS,
  SCREEN_HORIZONTAL_PADDING,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/typography';
import type { HintType } from '../../types';
import { useGameStore } from '../../stores/gameStore';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

interface HintSectionProps {
  onUseHint: (type: HintType) => void;
}

function HintSectionComponent({ onUseHint }: HintSectionProps) {
  const hintsUsed = useGameStore((s) => s.hintsUsed);
  const hintsRevealed = useGameStore((s) => s.hintsRevealed);
  const status = useGameStore((s) => s.status);
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  if (status !== 'playing' && status !== 'paused') {
    return null;
  }

  const hints: { type: HintType; label: string; reveal?: string }[] = [
    {
      type: 'category',
      label: 'Category',
      reveal: hintsRevealed.category ? `Category: ${hintsRevealed.category}` : undefined,
    },
    {
      type: 'firstLetter',
      label: 'First Letter',
      reveal: hintsRevealed.firstLetter
        ? `Starts with ${hintsRevealed.firstLetter}`
        : undefined,
    },
    {
      type: 'vowel',
      label: 'Vowels',
      reveal: hintsRevealed.vowel,
    },
  ];

  const hasReveals = hints.some((hint) => hint.reveal);

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Lightbulb size={16 * scale} color={GAME_COLORS.secondaryLight} weight="regular" />
          <Text
            style={[
              styles.headerLabel,
              {
                fontSize: TYPOGRAPHY.caption.fontSize * scale,
              },
            ]}
          >
            Hints
          </Text>
        </View>

        <View style={styles.hintRow}>
          {hints.map((hint) => {
            const used = hintsUsed[hint.type];
            return (
              <Pressable
                key={hint.type}
                disabled={used}
                onPress={() => onUseHint(hint.type)}
                accessibilityRole="button"
                accessibilityState={{ disabled: used }}
                accessibilityLabel={`${hint.label} hint`}
                style={({ pressed }) => [
                  styles.hintButton,
                  used ? styles.usedHintButton : styles.availableHintButton,
                  pressed && !used && styles.hintButtonPressed,
                ]}
              >
                <Text
                  style={[
                    styles.hintButtonText,
                    {
                      color: used ? GAME_COLORS.secondaryLight : GAME_COLORS.primary,
                      fontSize: TYPOGRAPHY.caption.fontSize * scale,
                    },
                  ]}
                >
                  {hint.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {hasReveals && (
          <View style={styles.reveals}>
            {hints
              .filter((hint) => hint.reveal)
              .map((hint) => (
                <Text
                  key={hint.type}
                  style={[
                    styles.revealText,
                    {
                      fontSize: TYPOGRAPHY.caption.fontSize * scale,
                    },
                  ]}
                >
                  {hint.reveal}
                </Text>
              ))}
          </View>
        )}
      </View>
    </View>
  );
}

export const HintSection = memo(HintSectionComponent);

const styles = StyleSheet.create({
  wrapper: {
    paddingBottom: SPACING.xs,
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
  },
  container: {
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderRadius: CONTAINER_RADIUS,
    borderWidth: 1,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  headerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
    marginBottom: SPACING.xs,
  },
  headerLabel: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  hintRow: {
    flexDirection: 'row',
    gap: SPACING.xs,
    justifyContent: 'center',
  },
  hintButton: {
    alignItems: 'center',
    borderRadius: BUTTON_RADIUS,
    borderWidth: 1,
    flex: 1,
    minHeight: 36,
    justifyContent: 'center',
    paddingHorizontal: SPACING.xs,
    paddingVertical: 8,
  },
  availableHintButton: {
    backgroundColor: GAME_COLORS.background,
    borderColor: GAME_COLORS.border,
  },
  usedHintButton: {
    backgroundColor: GAME_COLORS.surfaceStrong,
    borderColor: GAME_COLORS.border,
    opacity: 0.75,
  },
  hintButtonPressed: {
    opacity: 0.82,
  },
  hintButtonText: {
    fontWeight: '700',
    textAlign: 'center',
  },
  reveals: {
    alignItems: 'center',
    gap: 4,
    marginTop: SPACING.xs,
    paddingTop: SPACING.xs,
    borderTopColor: GAME_COLORS.border,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  revealText: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.body.fontWeight,
    textAlign: 'center',
  },
});
