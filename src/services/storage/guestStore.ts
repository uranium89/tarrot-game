import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type {
  CompendiumEntry,
  CosmeticUnlockRecord,
  PersistenceRepository,
  ReadingRecord,
  StoryProgressRecord,
  UserProfileState,
} from '@domain/persistence/types';

export const GUEST_DB_NAME = 'tarrot_guest_db';
export const GUEST_DB_VERSION = 1;

const PROFILE_KEY = 'singleton';

interface GuestDbSchema extends DBSchema {
  profile: {
    key: string;
    value: UserProfileState;
  };
  readings: {
    key: string;
    value: ReadingRecord;
    indexes: { 'by-createdAt': string };
  };
  compendium: {
    key: string;
    value: CompendiumEntry;
  };
  cosmetics: {
    key: string;
    value: CosmeticUnlockRecord;
  };
  storyProgress: {
    key: string;
    value: StoryProgressRecord;
  };
}

function earliestTimestamp(a: string, b: string): string {
  const timeA = Date.parse(a);
  const timeB = Date.parse(b);
  if (Number.isNaN(timeA)) return b;
  if (Number.isNaN(timeB)) return a;
  return timeA <= timeB ? a : b;
}

function sortReadingsNewestFirst(readings: ReadingRecord[]): ReadingRecord[] {
  return [...readings].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export class IndexedDbGuestStore implements PersistenceRepository {
  private dbPromise: Promise<IDBPDatabase<GuestDbSchema>> | null = null;

  private getDb(): Promise<IDBPDatabase<GuestDbSchema>> {
    if (!this.dbPromise) {
      this.dbPromise = openDB<GuestDbSchema>(GUEST_DB_NAME, GUEST_DB_VERSION, {
        upgrade(db) {
          if (!db.objectStoreNames.contains('profile')) {
            db.createObjectStore('profile');
          }
          if (!db.objectStoreNames.contains('readings')) {
            const readingsStore = db.createObjectStore('readings', { keyPath: 'id' });
            readingsStore.createIndex('by-createdAt', 'createdAt');
          }
          if (!db.objectStoreNames.contains('compendium')) {
            db.createObjectStore('compendium', { keyPath: 'cardId' });
          }
          if (!db.objectStoreNames.contains('cosmetics')) {
            db.createObjectStore('cosmetics', { keyPath: 'cosmeticId' });
          }
          if (!db.objectStoreNames.contains('storyProgress')) {
            db.createObjectStore('storyProgress', { keyPath: 'chapterId' });
          }
        },
      });
    }
    return this.dbPromise;
  }

  async getProfile(): Promise<UserProfileState | null> {
    const db = await this.getDb();
    const record = await db.get('profile', PROFILE_KEY);
    return record ?? null;
  }

  async saveProfile(profile: UserProfileState): Promise<void> {
    const db = await this.getDb();
    await db.put('profile', profile, PROFILE_KEY);
  }

  async listReadings(): Promise<ReadingRecord[]> {
    const db = await this.getDb();
    const rows = await db.getAll('readings');
    return sortReadingsNewestFirst(rows);
  }

  async saveReading(reading: ReadingRecord): Promise<void> {
    const db = await this.getDb();
    await db.put('readings', reading);
  }

  async deleteReading(readingId: string): Promise<void> {
    const db = await this.getDb();
    await db.delete('readings', readingId);
  }

  async listCompendium(): Promise<CompendiumEntry[]> {
    const db = await this.getDb();
    return db.getAll('compendium');
  }

  async upsertCompendiumEntry(entry: CompendiumEntry): Promise<void> {
    const db = await this.getDb();
    await db.put('compendium', entry);
  }

  async listCosmeticUnlocks(): Promise<CosmeticUnlockRecord[]> {
    const db = await this.getDb();
    return db.getAll('cosmetics');
  }

  async unlockCosmetic(unlock: CosmeticUnlockRecord): Promise<void> {
    const db = await this.getDb();
    const tx = db.transaction('cosmetics', 'readwrite');
    const existing = await tx.store.get(unlock.cosmeticId);
    const nextValue: CosmeticUnlockRecord = existing
      ? {
          cosmeticId: unlock.cosmeticId,
          unlockedAt: earliestTimestamp(existing.unlockedAt, unlock.unlockedAt),
        }
      : unlock;
    await tx.store.put(nextValue);
    await tx.done;
  }

  async listStoryProgress(): Promise<StoryProgressRecord[]> {
    const db = await this.getDb();
    return db.getAll('storyProgress');
  }

  async saveStoryProgress(progress: StoryProgressRecord): Promise<void> {
    const db = await this.getDb();
    await db.put('storyProgress', progress);
  }

  async clearAll(): Promise<void> {
    const db = await this.getDb();
    const tx = db.transaction(
      ['profile', 'readings', 'compendium', 'cosmetics', 'storyProgress'],
      'readwrite',
    );
    await Promise.all([
      tx.objectStore('profile').clear(),
      tx.objectStore('readings').clear(),
      tx.objectStore('compendium').clear(),
      tx.objectStore('cosmetics').clear(),
      tx.objectStore('storyProgress').clear(),
    ]);
    await tx.done;
  }
}

export class InMemoryGuestStore implements PersistenceRepository {
  private profile: UserProfileState | null = null;
  private readings = new Map<string, ReadingRecord>();
  private compendium = new Map<string, CompendiumEntry>();
  private cosmetics = new Map<string, CosmeticUnlockRecord>();
  private storyProgress = new Map<string, StoryProgressRecord>();

  async getProfile(): Promise<UserProfileState | null> {
    return this.profile ? { ...this.profile } : null;
  }

  async saveProfile(profile: UserProfileState): Promise<void> {
    this.profile = { ...profile };
  }

  async listReadings(): Promise<ReadingRecord[]> {
    return sortReadingsNewestFirst(Array.from(this.readings.values()));
  }

  async saveReading(reading: ReadingRecord): Promise<void> {
    this.readings.set(reading.id, {
      ...reading,
      drawnCards: reading.drawnCards.map((card) => ({ ...card })),
    });
  }

  async deleteReading(readingId: string): Promise<void> {
    this.readings.delete(readingId);
  }

  async listCompendium(): Promise<CompendiumEntry[]> {
    return Array.from(this.compendium.values()).map((entry) => ({ ...entry }));
  }

  async upsertCompendiumEntry(entry: CompendiumEntry): Promise<void> {
    this.compendium.set(entry.cardId, { ...entry });
  }

  async listCosmeticUnlocks(): Promise<CosmeticUnlockRecord[]> {
    return Array.from(this.cosmetics.values()).map((unlock) => ({ ...unlock }));
  }

  async unlockCosmetic(unlock: CosmeticUnlockRecord): Promise<void> {
    const existing = this.cosmetics.get(unlock.cosmeticId);
    this.cosmetics.set(unlock.cosmeticId, {
      cosmeticId: unlock.cosmeticId,
      unlockedAt: existing
        ? earliestTimestamp(existing.unlockedAt, unlock.unlockedAt)
        : unlock.unlockedAt,
    });
  }

  async listStoryProgress(): Promise<StoryProgressRecord[]> {
    return Array.from(this.storyProgress.values()).map((item) => ({ ...item }));
  }

  async saveStoryProgress(progress: StoryProgressRecord): Promise<void> {
    this.storyProgress.set(progress.chapterId, { ...progress });
  }

  async clearAll(): Promise<void> {
    this.profile = null;
    this.readings.clear();
    this.compendium.clear();
    this.cosmetics.clear();
    this.storyProgress.clear();
  }
}

export function createGuestStore(): PersistenceRepository {
  if (typeof indexedDB !== 'undefined') {
    return new IndexedDbGuestStore();
  }
  return new InMemoryGuestStore();
}
