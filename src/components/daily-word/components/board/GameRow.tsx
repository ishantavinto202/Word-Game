import React, { memo } from 'react';
import { View } from 'react-native';
import { GameTile } from './GameTile';
import { ShakeAnimation } from '../animations/ShakeAnimation';
import { useGameStore, selectTile } from '../../stores/gameStore';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

interface GameRowProps {
  rowIndex: number;
  isShaking: boolean;
}

function GameRowComponent({ rowIndex, isShaking }: GameRowProps) {
  const largeText = useSettingsStore(selectLargeTextMode);

  const content = (
    <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
      {Array.from({ length: 5 }).map((_, colIndex) => (
        <GameRowTile key={colIndex} rowIndex={rowIndex} colIndex={colIndex} largeText={largeText} />
      ))}
    </View>
  );

  if (isShaking) {
    return <ShakeAnimation active={isShaking}>{content}</ShakeAnimation>;
  }

  return content;
}

interface GameRowTileProps {
  rowIndex: number;
  colIndex: number;
  largeText: boolean;
}

const GameRowTile = memo(function GameRowTile({ rowIndex, colIndex, largeText }: GameRowTileProps) {
  const tile = useGameStore(selectTile(rowIndex, colIndex));
  return (
    <GameTile
      letter={tile.letter}
      state={tile.state}
      revealed={tile.revealed}
      largeText={largeText}
    />
  );
});

export const GameRow = memo(GameRowComponent);
