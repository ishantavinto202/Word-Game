import { useEffect, useRef } from 'react';
import { useGameStore } from '../stores/gameStore';

export function useGameTimer(active: boolean) {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const setElapsedMs = useGameStore((s) => s.setElapsedMs);
  const startedAt = useGameStore((s) => s.startedAt);

  useEffect(() => {
    if (!active) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setElapsedMs(Date.now() - startedAt);
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [active, startedAt, setElapsedMs]);
}
