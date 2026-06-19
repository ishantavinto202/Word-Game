import React, { memo } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import type { CompletedGameResult } from '../../types';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';
import { useStatisticsStore, selectStatistics } from '../../stores/statisticsStore';
import { LARGE_TEXT_SCALE } from '../../constants/config';

interface DefeatOverlayProps {
  visible: boolean;
  result: CompletedGameResult | null;
  onTryPractice: () => void;
  onBackHome: () => void;
}

function DefeatOverlayComponent({
  visible,
  result,
  onTryPractice,
  onBackHome,
}: DefeatOverlayProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const statistics = useStatisticsStore(selectStatistics);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  if (!result) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text
            style={[
              styles.eyebrow,
              {
                fontSize: 12 * scale,
              },
            ]}
          >
            ANSWER
          </Text>
          <Text
            style={[
              styles.word,
              {
                fontSize: 42 * scale,
              },
            ]}
          >
            {result.answer.toUpperCase()}
          </Text>

          <View style={styles.results}>
            <ResultRow label="Score" value={String(result.score)} scale={scale} />
            <ResultRow
              label="Best Streak"
              value={String(statistics.bestStreak)}
              scale={scale}
            />
            <ResultRow
              label="Games Won"
              value={String(statistics.gamesWon)}
              scale={scale}
            />
          </View>

          <Pressable
            onPress={onTryPractice}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
          >
            <Text style={[styles.primaryText, { fontSize: 16 * scale }]}>
              Practice Mode
            </Text>
          </Pressable>
          <Pressable
            onPress={onBackHome}
            style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
          >
            <Text style={[styles.secondaryText, { fontSize: 16 * scale }]}>
              Home
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const ResultRow = memo(function ResultRow({
  label,
  value,
  scale,
}: {
  label: string;
  value: string;
  scale: number;
}) {
  return (
    <View style={styles.resultRow}>
      <Text style={[styles.resultLabel, { fontSize: 14 * scale }]}>{label}</Text>
      <Text style={[styles.resultValue, { fontSize: 16 * scale }]}>
        {value}
      </Text>
    </View>
  );
});

export const DefeatOverlay = memo(DefeatOverlayComponent);

const styles = StyleSheet.create({
  backdrop: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.overlay,
    flex: 1,
    justifyContent: 'center',
    padding: 22,
  },
  card: {
    backgroundColor: GAME_COLORS.white,
    borderRadius: 26,
    maxWidth: 350,
    padding: 22,
    width: '100%',
  },
  eyebrow: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: '900',
    letterSpacing: 1.3,
    textAlign: 'center',
  },
  word: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: '900',
    letterSpacing: 4,
    marginTop: 8,
    textAlign: 'center',
  },
  results: {
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderRadius: 18,
    borderWidth: 1,
    gap: 10,
    marginTop: 18,
    padding: 14,
  },
  resultRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  resultLabel: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: '700',
  },
  resultValue: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: '900',
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.primary,
    borderRadius: 16,
    marginTop: 18,
    paddingVertical: 15,
  },
  primaryText: {
    color: GAME_COLORS.white,
    fontWeight: '900',
  },
  secondaryButton: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.white,
    borderColor: GAME_COLORS.border,
    borderRadius: 16,
    borderWidth: 1,
    marginTop: 10,
    paddingVertical: 14,
  },
  secondaryText: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: '900',
  },
  pressed: {
    opacity: 0.82,
  },
});
