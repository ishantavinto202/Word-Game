import React, { memo, useCallback, useMemo, useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';
import { KEYBOARD_ROWS } from '../../constants/keyboard';
import { KeyboardKey, type KeyboardKeyDebugLayout } from './KeyboardKey';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { CONTAINER_RADIUS, SPACING } from '../../constants/typography';

const KEYBOARD_DEBUG = false;
const HORIZONTAL_PADDING = 12;
const KEY_GAP = 5;
const ACTION_KEY_RATIO = 1.55;
const MAX_LETTER_KEY_WIDTH = 36;
const EXPECTED_KEYS = KEYBOARD_ROWS.flat();
const EXPECTED_KEY_COUNT = EXPECTED_KEYS.length;

interface GameKeyboardProps {
  onKeyPress: (key: string) => void;
  disabled?: boolean;
}

interface KeyboardRowProps {
  row: readonly string[];
  rowIndex: number;
  metrics: {
    actionWidth: number;
    keyHeight: number;
    letterWidth: number;
  };
  onKeyPress: (key: string) => void;
  largeText: boolean;
  debugEnabled: boolean;
  onDebugKeyLayout: (layout: KeyboardKeyDebugLayout) => void;
}

const KeyboardRow = memo(function KeyboardRow({
  row,
  rowIndex,
  metrics,
  onKeyPress,
  largeText,
  debugEnabled,
  onDebugKeyLayout,
}: KeyboardRowProps) {
  const handleRowLayout = useCallback(
    (event: LayoutChangeEvent) => {
      if (!debugEnabled) return;

      const layout = event.nativeEvent.layout;
      console.info('[DailyWordKeyboard:row-layout]', {
        rowIndex,
        parentComponent: 'GameKeyboard',
        local: {
          x: layout.x,
          y: layout.y,
          width: layout.width,
          height: layout.height,
        },
        keys: row,
        keyCount: row.length,
        reactKey: `keyboard-row-${rowIndex}`,
      });
    },
    [debugEnabled, row, rowIndex],
  );

  return (
    <View
      key={`keyboard-row-${rowIndex}`}
      style={styles.row}
      onLayout={handleRowLayout}
    >
      {row.map((key) => (
        <KeyboardKey
          key={key}
          keyLabel={key}
          width={key === 'ENTER' || key === 'DELETE' ? metrics.actionWidth : metrics.letterWidth}
          height={metrics.keyHeight}
          onPress={onKeyPress}
          largeText={largeText}
          rowIndex={rowIndex}
          debugEnabled={debugEnabled}
          onDebugLayout={onDebugKeyLayout}
        />
      ))}
    </View>
  );
});

function getKeyboardMetrics(containerWidth: number, largeText: boolean) {
  const scale = largeText ? LARGE_TEXT_SCALE : 1;
  const contentWidth = Math.max(0, containerWidth - HORIZONTAL_PADDING * 2);

  const firstRowUnits = KEYBOARD_ROWS[0].length;
  const firstRowGaps = (KEYBOARD_ROWS[0].length - 1) * KEY_GAP;
  const firstRowLetterWidth = (contentWidth - firstRowGaps) / firstRowUnits;

  const thirdRowUnits = 7 + ACTION_KEY_RATIO * 2;
  const thirdRowGaps = (KEYBOARD_ROWS[2].length - 1) * KEY_GAP;
  const thirdRowLetterWidth = (contentWidth - thirdRowGaps) / thirdRowUnits;

  const letterWidth = Math.min(
    MAX_LETTER_KEY_WIDTH * scale,
    firstRowLetterWidth,
    thirdRowLetterWidth,
  );
  const actionWidth = letterWidth * ACTION_KEY_RATIO;
  const keyHeight = Math.max(44, 46 * scale);

  return {
    actionWidth,
    keyHeight,
    letterWidth,
  };
}

function GameKeyboardComponent({ onKeyPress, disabled }: GameKeyboardProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const { width: windowWidth } = useWindowDimensions();
  const [containerWidth, setContainerWidth] = useState(0);
  const measuredWidth = containerWidth > 0 ? containerWidth : windowWidth;
  const metrics = useMemo(
    () => getKeyboardMetrics(measuredWidth, largeText),
    [measuredWidth, largeText],
  );
  const renderedKeys = useMemo(() => KEYBOARD_ROWS.flat(), []);
  const missingKeys = useMemo(
    () => EXPECTED_KEYS.filter((key) => !renderedKeys.includes(key)),
    [renderedKeys],
  );
  const visibleKeyCount = renderedKeys.length;

  const handlePress = useCallback(
    (key: string) => {
      if (!disabled) {
        onKeyPress(key);
      }
    },
    [disabled, onKeyPress],
  );

  const handleLayout = useCallback((event: LayoutChangeEvent) => {
    const layout = event.nativeEvent.layout;
    setContainerWidth(layout.width);

    if (KEYBOARD_DEBUG) {
      console.info('[DailyWordKeyboard:container-layout]', {
        parentComponent: 'GameScreen',
        local: {
          x: layout.x,
          y: layout.y,
          width: layout.width,
          height: layout.height,
        },
        expectedRows: KEYBOARD_ROWS.map((row) => row.length),
        expectedKeyCount: EXPECTED_KEY_COUNT,
      });
    }
  }, []);

  const handleDebugKeyLayout = useCallback((layout: KeyboardKeyDebugLayout) => {
    if (!KEYBOARD_DEBUG) return;

    const row = KEYBOARD_ROWS[layout.rowIndex];
    const keyIsExpectedInRow = row.includes(layout.keyLabel);
    if (!keyIsExpectedInRow) {
      console.error('[DailyWordKeyboard:key-row-mismatch]', {
        keyLabel: layout.keyLabel,
        rowIndex: layout.rowIndex,
        expectedRow: row,
      });
    }
  }, []);

  return (
    <View style={styles.keyboard} onLayout={handleLayout}>
      {KEYBOARD_DEBUG && (
        <View style={styles.debugPanel}>
          {KEYBOARD_ROWS.map((row, rowIndex) => (
            <Text key={`debug-row-${rowIndex}`} style={styles.debugText}>
              Keyboard Row {rowIndex + 1} Count: {row.length}
            </Text>
          ))}
          <Text style={styles.debugText}>
            Visible Key Count: {visibleKeyCount}
          </Text>
          {visibleKeyCount < EXPECTED_KEY_COUNT && (
            <Text style={styles.debugError}>
              Missing Keys: {missingKeys.join(', ')}
            </Text>
          )}
        </View>
      )}
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <KeyboardRow
          key={`keyboard-row-${rowIndex}`}
          row={row}
          rowIndex={rowIndex}
          metrics={metrics}
          onKeyPress={handlePress}
          largeText={largeText}
          debugEnabled={KEYBOARD_DEBUG}
          onDebugKeyLayout={handleDebugKeyLayout}
        />
      ))}
    </View>
  );
}

export const GameKeyboard = memo(GameKeyboardComponent);

const styles = StyleSheet.create({
  keyboard: {
    backgroundColor: GAME_COLORS.keyboardBg,
    borderTopLeftRadius: CONTAINER_RADIUS,
    borderTopRightRadius: CONTAINER_RADIUS,
    flexShrink: 0,
    paddingBottom: SPACING.sm,
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: SPACING.sm,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'nowrap',
    gap: KEY_GAP,
    justifyContent: 'center',
    marginBottom: KEY_GAP,
    width: '100%',
  },
  debugPanel: {
    backgroundColor: GAME_COLORS.bottomSheet,
    borderColor: GAME_COLORS.border,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 8,
    padding: 8,
  },
  debugText: {
    color: GAME_COLORS.primaryForeground,
    fontSize: 11,
    fontWeight: '700',
  },
  debugError: {
    color: GAME_COLORS.red,
    fontSize: 11,
    fontWeight: '900',
  },
});
