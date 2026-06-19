import React, { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import type { HintType } from '../../types';
import { useGameStore } from '../../stores/gameStore';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';
import { LARGE_TEXT_SCALE } from '../../constants/config';

interface HintSectionProps {
  onUseHint: (type: HintType) => void;
}

function HintSectionComponent({ onUseHint }: HintSectionProps) {
  const hintsUsed = useGameStore((s) => s.hintsUsed);
  const hintsRevealed = useGameStore((s) => s.hintsRevealed);
  const status = useGameStore((s) => s.status);
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;
  const fontSize = 13 * scale;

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

  return (
    <View style={styles.container}>
      <View style={styles.hintRow}>
        {hints.map((hint) => {
          const used = hintsUsed[hint.type];
          return (
            <Pressable
              key={hint.type}
              disabled={used}
              onPress={() => onUseHint(hint.type)}
              style={[
                styles.hintButton,
                used ? styles.usedHintButton : styles.availableHintButton,
              ]}
            >
              <Text
                style={[
                  styles.hintButtonText,
                  {
                    color: used ? GAME_COLORS.secondaryLight : GAME_COLORS.primary,
                    fontSize,
                  },
                ]}
              >
                {hint.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {hints.some((h) => h.reveal) && (
        <View style={styles.reveals}>
          {hints
            .filter((h) => h.reveal)
            .map((h) => (
              <Text
                key={h.type}
                style={[
                  styles.revealText,
                  {
                    fontSize,
                  },
                ]}
              >
                {h.reveal}
              </Text>
            ))}
        </View>
      )}
    </View>
  );
}

export const HintSection = memo(HintSectionComponent);

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  hintRow: {
    flexDirection: 'row',
    gap: 6,
    justifyContent: 'center',
  },
  hintButton: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  availableHintButton: {
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
  },
  usedHintButton: {
    backgroundColor: GAME_COLORS.white,
    borderColor: GAME_COLORS.border,
    opacity: 0.7,
  },
  hintButtonText: {
    fontWeight: '800',
  },
  reveals: {
    alignItems: 'center',
    gap: 3,
    marginTop: 7,
  },
  revealText: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: '600',
  },
});
