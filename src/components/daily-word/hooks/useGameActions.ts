import { useCallback } from 'react';
import { useGameStore } from '../stores/gameStore';

export function useGameActions() {
  const pressLetter = useGameStore((s) => s.pressLetter);
  const deleteLetter = useGameStore((s) => s.deleteLetter);
  const submitGuess = useGameStore((s) => s.submitGuess);
  const useHint = useGameStore((s) => s.useHint);
  const pauseGame = useGameStore((s) => s.pauseGame);
  const resumeGame = useGameStore((s) => s.resumeGame);
  const restartGame = useGameStore((s) => s.restartGame);

  const onKeyPress = useCallback(
    (key: string) => {
      if (key === 'ENTER') {
        submitGuess();
      } else if (key === 'DELETE') {
        deleteLetter();
      } else {
        pressLetter(key);
      }
    },
    [submitGuess, deleteLetter, pressLetter],
  );

  return {
    onKeyPress,
    useHint,
    pauseGame,
    resumeGame,
    restartGame,
  };
}
