import React, { memo, useEffect } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { GAME_COLORS, LETTER_STATE_COLORS } from '../../constants/colors';
import type { TileState } from '../../types';
import { BUTTON_RADIUS } from '../../constants/typography';
import { LARGE_TEXT_SCALE } from '../../constants/config';

const SCREEN_WIDTH = Dimensions.get('window').width;

interface GameTileProps {
  letter: string;
  state: TileState;
  revealed: boolean;
  largeText: boolean;
}

function getTileColors(state: TileState, revealed: boolean) {
  if (!revealed && state === 'filled') {
    return {
      backgroundColor: GAME_COLORS.tileEmpty,
      borderColor: GAME_COLORS.tileFilled,
      textColor: GAME_COLORS.primaryForeground,
    };
  }
  if (!revealed) {
    return {
      backgroundColor: GAME_COLORS.tileEmpty,
      borderColor: GAME_COLORS.tileBorder,
      textColor: GAME_COLORS.primaryForeground,
    };
  }

  switch (state) {
    case 'correct':
      return {
        backgroundColor: LETTER_STATE_COLORS.correct,
        borderColor: LETTER_STATE_COLORS.correct,
        textColor: LETTER_STATE_COLORS.text,
      };
    case 'misplaced':
      return {
        backgroundColor: LETTER_STATE_COLORS.misplaced,
        borderColor: LETTER_STATE_COLORS.misplaced,
        textColor: LETTER_STATE_COLORS.hintText,
      };
    case 'incorrect':
      return {
        backgroundColor: LETTER_STATE_COLORS.incorrect,
        borderColor: LETTER_STATE_COLORS.incorrect,
        textColor: LETTER_STATE_COLORS.text,
      };
    default:
      return {
        backgroundColor: GAME_COLORS.tileEmpty,
        borderColor: GAME_COLORS.tileBorder,
        textColor: GAME_COLORS.primaryForeground,
      };
  }
}

function GameTileComponent({ letter, state, revealed, largeText }: GameTileProps) {
  const flip = useSharedValue(0);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;
  const maxTileSize = (SCREEN_WIDTH - 44) / 5;
  const tileSize = Math.min(64 * scale, maxTileSize);
  const fontSize = Math.min(32 * scale, tileSize * 0.5);

  useEffect(() => {
    if (revealed && state !== 'empty' && state !== 'filled') {
      flip.value = 0;
      flip.value = withTiming(1, { duration: 300 });
    }
  }, [revealed, state, flip]);

  const animatedStyle = useAnimatedStyle(() => {
    const rotateX = interpolate(flip.value, [0, 0.5, 1], [0, 90, 0]);
    return {
      transform: [{ rotateX: `${rotateX}deg` }],
    };
  });

  const colors = getTileColors(state, revealed);

  return (
    <Animated.View style={animatedStyle}>
      <View
        style={[
          styles.tile,
          {
            width: tileSize,
            height: tileSize,
            borderColor: colors.borderColor,
            backgroundColor: colors.backgroundColor,
          },
        ]}
      >
        <Text
          style={[
            styles.letter,
            {
              fontSize,
              color: colors.textColor,
            },
          ]}
        >
          {letter}
        </Text>
      </View>
    </Animated.View>
  );
}

export const GameTile = memo(GameTileComponent);

const styles = StyleSheet.create({
  tile: {
    alignItems: 'center',
    borderRadius: BUTTON_RADIUS,
    borderWidth: 2,
    justifyContent: 'center',
    margin: 3,
  },
  letter: {
    fontWeight: '900',
    letterSpacing: 0.8,
  },
});
