import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { GameRow } from './GameRow';
import { useGameStore } from '../../stores/gameStore';
import { MAX_GUESSES } from '../../constants/config';

function GameBoardComponent() {
  const shakingRow = useGameStore((s) => s.shakingRow);

  return (
    <View style={styles.board}>
      {Array.from({ length: MAX_GUESSES }).map((_, rowIndex) => (
        <GameRow
          key={rowIndex}
          rowIndex={rowIndex}
          isShaking={shakingRow === rowIndex}
        />
      ))}
    </View>
  );
}

export const GameBoard = memo(GameBoardComponent);

const styles = StyleSheet.create({
  board: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
});
