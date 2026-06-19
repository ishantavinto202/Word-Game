import { STORAGE_KEYS } from '../constants/storageKeys';
import type { ArchivePuzzleStatus } from '../types';
import { sessionToArchiveStatus } from '../utils/archiveUtils';
import { loadGameSession } from './persistenceService';

export async function loadArchiveStatuses(
  dateKeys: string[],
): Promise<Record<string, ArchivePuzzleStatus>> {
  const entries = await Promise.all(
    dateKeys.map(async (dateKey) => {
      const session = await loadGameSession(STORAGE_KEYS.archive(dateKey));
      return [dateKey, sessionToArchiveStatus(session)] as const;
    }),
  );

  return Object.fromEntries(entries);
}
