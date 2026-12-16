import type {
  CompendiumEntry,
  PersistenceRepository,
  ReadingMode,
  ReadingRecord,
} from '@domain/persistence/types';
import { sanitizeQuestion, sanitizeUserNote } from '@domain/tarot/interpreter';
import type { RitualDrawnCard } from '@domain/tarot/ritual';
import type { ReadingTopic, SpreadId } from '@domain/tarot/types';

export interface SaveCompletedReadingParams {
  readonly readingId: string;
  readonly mode?: ReadingMode;
  readonly spreadId: SpreadId;
  readonly topic: ReadingTopic;
  readonly question: string;
  readonly drawnCards: readonly RitualDrawnCard[];
  readonly interpretationSummary: string;
  readonly aiSynthesis?: string | null;
  readonly userNotes?: string;
  readonly createdAt?: string;
}

export function createReadingId(): string {
  if (
    typeof globalThis.crypto !== 'undefined' &&
    typeof globalThis.crypto.randomUUID === 'function'
  ) {
    return globalThis.crypto.randomUUID();
  }
  return `reading-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function buildReadingRecord(params: SaveCompletedReadingParams): ReadingRecord {
  const createdAt = params.createdAt ?? new Date().toISOString();
  return {
    id: params.readingId,
    mode: params.mode ?? 'free',
    spreadId: params.spreadId,
    topic: params.topic,
    question: sanitizeQuestion(params.question),
    drawnCards: params.drawnCards.map((entry) => ({
      cardId: entry.card.id,
      positionId: String(entry.position.index),
      isReversed: entry.isReversed,
    })),
    interpretationSummary: params.interpretationSummary,
    aiSynthesis: params.aiSynthesis ?? null,
    userNotes: sanitizeUserNote(params.userNotes ?? ''),
    createdAt,
  };
}

/**
 * Persists a completed reading and increments `compendium_unlocks` draw counts
 * for every drawn card via the active `PersistenceRepository`.
 */
export async function persistCompletedReading(
  repository: PersistenceRepository,
  params: SaveCompletedReadingParams,
): Promise<ReadingRecord> {
  const createdAt = params.createdAt ?? new Date().toISOString();
  const record = buildReadingRecord({ ...params, createdAt });

  await repository.saveReading(record);

  const existingEntries = await repository.listCompendium();
  const entryByCardId = new Map<string, CompendiumEntry>(
    existingEntries.map((entry) => [entry.cardId, entry]),
  );

  for (const drawn of params.drawnCards) {
    const previous = entryByCardId.get(drawn.card.id);
    const updated: CompendiumEntry = {
      cardId: drawn.card.id,
      timesDrawnUpright: (previous?.timesDrawnUpright ?? 0) + (drawn.isReversed ? 0 : 1),
      timesDrawnReversed: (previous?.timesDrawnReversed ?? 0) + (drawn.isReversed ? 1 : 0),
      unlockedAt: previous?.unlockedAt ?? createdAt,
    };
    entryByCardId.set(drawn.card.id, updated);
    await repository.upsertCompendiumEntry(updated);
  }

  return record;
}
