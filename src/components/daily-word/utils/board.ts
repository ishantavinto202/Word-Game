import { WORD_LENGTH, MAX_GUESSES } from '../constants/config';
import type { TileData } from '../types';

export function createEmptyTile(): TileData {
  return { letter: '', state: 'empty', revealed: false };
}

export function createEmptyRow(): TileData[] {
  return Array.from({ length: WORD_LENGTH }, () => createEmptyTile());
}

export function createEmptyBoard(): TileData[][] {
  return Array.from({ length: MAX_GUESSES }, () => createEmptyRow());
}

export function cloneBoard(rows: TileData[][]): TileData[][] {
  return rows.map((row) => row.map((tile) => ({ ...tile })));
}
