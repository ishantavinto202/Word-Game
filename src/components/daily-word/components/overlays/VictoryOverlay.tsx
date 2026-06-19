import React, { memo } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { formatSolveTime } from '../../utils/dateUtils';
import type { CompletedGameResult } from '../../types';
import { ConfettiCelebration } from '../animations/ConfettiCelebration';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';
import { useStatisticsStore, selectStatistics } from '../../stores/statisticsStore';
import { LARGE_TEXT_SCALE } from '../../constants/config';

interface VictoryOverlayProps {
  visible: boolean;
  result: CompletedGameResult | null;
  onPlayPractice: () => void;
  onBackHome: () => void;
}

function VictoryOverlayComponent({
  visible,
  result,
  onPlayPractice,
  onBackHome,
}: VictoryOverlayProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const statistics = useStatisticsStore(selectStatistics);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  if (!result) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.backdrop}>
        <ConfettiCelebration active={visible} />
        <ScrollView
          bounces={false}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <Text
              style={[
                styles.eyebrow,
                {
                  fontSize: 12 * scale,
                },
              ]}
            >
              SOLVED WORD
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
              <ResultRow label="Attempts" value={String(result.attempts)} scale={scale} />
              <ResultRow
                label="Streak"
                value={String(statistics.currentStreak)}
                scale={scale}
              />
              <ResultRow
                label="Time"
                value={formatSolveTime(result.elapsedMs)}
                scale={scale}
              />
            </View>

            <View style={styles.buttonContainer}>
              <Pressable
                onPress={onPlayPractice}
                style={({ pressed }) => [styles.pressableBase, pressed && styles.pressed]}
              >
                <View style={styles.primaryButton}>
                  <Text style={[styles.primaryButtonText, { fontSize: 16 * scale }]}>
                    Play Again
                  </Text>
                </View>
              </Pressable>
              <Pressable
                onPress={onBackHome}
                style={({ pressed }) => [styles.pressableBase, pressed && styles.pressed]}
              >
                <View style={styles.homeButton}>
                  <Text style={[styles.homeButtonText, { fontSize: 16 * scale }]}>
                    HOME
                  </Text>
                </View>
              </Pressable>
            </View>
          </View>
        </ScrollView>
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

export const VictoryOverlay = memo(VictoryOverlayComponent);

const styles = StyleSheet.create({
  backdrop: {
    backgroundColor: GAME_COLORS.overlay,
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center',
    padding: 22,
  },
  card: {
    alignSelf: 'stretch',
    backgroundColor: GAME_COLORS.white,
    borderRadius: 26,
    maxWidth: 350,
    padding: 22,
    width: '100%',
    zIndex: 1,
  },
  eyebrow: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: '900',
    letterSpacing: 1.3,
    textAlign: 'center',
  },
  word: {
    color: GAME_COLORS.primary,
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
  buttonContainer: {
    gap: 10,
    marginTop: 18,
    width: '100%',
  },
  pressableBase: {
    width: '100%',
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.primary,
    borderRadius: 16,
    height: 44,
    justifyContent: 'center',
    width: '100%',
  },
  homeButton: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.primary,
    borderRadius: 16,
    height: 44,
    justifyContent: 'center',
    width: '100%',
  },
  primaryButtonText: {
    color: GAME_COLORS.white,
    fontWeight: '900',
    textAlign: 'center',
  },
  homeButtonText: {
    color: GAME_COLORS.white,
    fontWeight: '900',
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.82,
  },
});
