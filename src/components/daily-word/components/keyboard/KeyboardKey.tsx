import React, { memo, useCallback, useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';
import { GAME_COLORS, LETTER_STATE_COLORS } from '../../constants/colors';
import type { KeyState } from '../../types';
import { BUTTON_RADIUS } from '../../constants/typography';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { useGameStore, selectKeyState } from '../../stores/gameStore';

export interface KeyboardKeyDebugLayout {
  keyLabel: string;
  parentComponent: string;
  rowIndex: number;
  local: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  screen: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

interface KeyboardKeyProps {
  keyLabel: string;
  width: number;
  height: number;
  onPress: (key: string) => void;
  largeText: boolean;
  rowIndex: number;
  debugEnabled: boolean;
  onDebugLayout: (layout: KeyboardKeyDebugLayout) => void;
}

function KeyboardKeyComponent({
  keyLabel,
  width,
  height,
  onPress,
  largeText,
  rowIndex,
  debugEnabled,
  onDebugLayout,
}: KeyboardKeyProps) {
  const keyRef = useRef<View>(null);
  const keyState = useGameStore(selectKeyState(keyLabel));
  const colors = getKeyColors(keyLabel.length === 1 ? keyState : 'unused');
  const scale = largeText ? LARGE_TEXT_SCALE : 1;
  const fontSize = (keyLabel.length > 1 ? 11 : 14) * scale;
  const isActionKey = keyLabel === 'ENTER' || keyLabel === 'DELETE';
  const keyDimensions = {
    width,
    height,
    minWidth: width,
    minHeight: height,
  };

  const handleLayout = useCallback(
    (event: LayoutChangeEvent) => {
      if (!debugEnabled) return;

      const local = event.nativeEvent.layout;
      keyRef.current?.measureInWindow((x, y, measuredWidth, measuredHeight) => {
        const debugLayout: KeyboardKeyDebugLayout = {
          keyLabel,
          parentComponent: `KeyboardRow ${rowIndex + 1}`,
          rowIndex,
          local: {
            x: local.x,
            y: local.y,
            width: local.width,
            height: local.height,
          },
          screen: {
            x,
            y,
            width: measuredWidth,
            height: measuredHeight,
          },
        };

        console.info('[DailyWordKeyboard:key-layout]', debugLayout);
        onDebugLayout(debugLayout);
      });
    },
    [debugEnabled, keyLabel, onDebugLayout, rowIndex],
  );

  return (
    <Pressable
      ref={keyRef}
      onLayout={handleLayout}
      onPress={() => onPress(keyLabel)}
      style={[styles.keyOuter, keyDimensions]}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.key,
            isActionKey && styles.actionKey,
            keyDimensions,
            {
              backgroundColor: colors.bg,
              opacity: pressed ? 0.72 : 1,
            },
          ]}
        >
          <Text style={[styles.keyText, { color: colors.text, fontSize }]}>
            {keyLabel === 'DELETE' ? '⌫' : keyLabel}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

function getKeyColors(state: KeyState) {
  switch (state) {
    case 'correct':
      return { bg: LETTER_STATE_COLORS.correct, text: LETTER_STATE_COLORS.text };
    case 'misplaced':
      return { bg: LETTER_STATE_COLORS.misplaced, text: LETTER_STATE_COLORS.hintText };
    case 'incorrect':
      return { bg: LETTER_STATE_COLORS.incorrect, text: LETTER_STATE_COLORS.text };
    default:
      return { bg: GAME_COLORS.keyboardIdleKey, text: GAME_COLORS.keyboardText };
  }
}

export const KeyboardKey = memo(KeyboardKeyComponent);

const styles = StyleSheet.create({
  keyOuter: {
    flexGrow: 0,
    flexShrink: 0,
  },
  key: {
    alignItems: 'center',
    borderRadius: BUTTON_RADIUS,
    justifyContent: 'center',
  },
  actionKey: {
    borderColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
  },
  keyText: {
    fontWeight: '900',
    letterSpacing: 0.2,
  },
});
