import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  createDefaultProfile,
  type CompendiumEntry,
  type CosmeticUnlockRecord,
  type PersistenceRepository,
  type ReadingRecord,
  type StoryProgressRecord,
  type UserProfileState,
} from '@domain/persistence/types';
import { createGuestStore } from '@services/storage/guestStore';
import {
  getSupabaseClient,
  isSupabaseConfigured,
  readSupabaseEnvConfig,
  resetSupabaseClientCache,
  signInWithEmail,
  signInWithGoogle,
} from '@services/supabase/client';
import { syncGuestToCloud } from '@services/supabase/syncGuestToCloud';

function createMockRepository(seed?: {
  profile?: UserProfileState | null;
  readings?: ReadingRecord[];
  compendium?: CompendiumEntry[];
  cosmetics?: CosmeticUnlockRecord[];
  storyProgress?: StoryProgressRecord[];
}): PersistenceRepository & {
  saveReadingSpy: ReturnType<typeof vi.fn>;
  unlockCosmeticSpy: ReturnType<typeof vi.fn>;
  clearAllSpy: ReturnType<typeof vi.fn>;
} {
  let profile: UserProfileState | null = seed?.profile ? { ...seed.profile } : null;
  const readings = new Map<string, ReadingRecord>(
    (seed?.readings ?? []).map((reading) => [reading.id, { ...reading }]),
  );
  const compendium = new Map<string, CompendiumEntry>(
    (seed?.compendium ?? []).map((entry) => [entry.cardId, { ...entry }]),
  );
  const cosmetics = new Map<string, CosmeticUnlockRecord>(
    (seed?.cosmetics ?? []).map((unlock) => [unlock.cosmeticId, { ...unlock }]),
  );
  const storyProgress = new Map<string, StoryProgressRecord>(
    (seed?.storyProgress ?? []).map((chapter) => [chapter.chapterId, { ...chapter }]),
  );

  const saveReadingSpy = vi.fn(async (reading: ReadingRecord) => {
    readings.set(reading.id, { ...reading });
  });

  const unlockCosmeticSpy = vi.fn(async (unlock: CosmeticUnlockRecord) => {
    if (!cosmetics.has(unlock.cosmeticId)) {
      cosmetics.set(unlock.cosmeticId, { ...unlock });
    }
  });

  const clearAllSpy = vi.fn(async () => {
    profile = null;
    readings.clear();
    compendium.clear();
    cosmetics.clear();
    storyProgress.clear();
  });

  return {
    saveReadingSpy,
    unlockCosmeticSpy,
    clearAllSpy,
    async getProfile() {
      return profile ? { ...profile } : null;
    },
    async saveProfile(nextProfile) {
      profile = { ...nextProfile };
    },
    async listReadings() {
      return Array.from(readings.values());
    },
    saveReading: saveReadingSpy,
    async deleteReading(readingId) {
      readings.delete(readingId);
    },
    async listCompendium() {
      return Array.from(compendium.values());
    },
    async upsertCompendiumEntry(entry) {
      compendium.set(entry.cardId, { ...entry });
    },
    async listCosmeticUnlocks() {
      return Array.from(cosmetics.values());
    },
    unlockCosmetic: unlockCosmeticSpy,
    async listStoryProgress() {
      return Array.from(storyProgress.values());
    },
    async saveStoryProgress(progress) {
      storyProgress.set(progress.chapterId, { ...progress });
    },
    clearAll: clearAllSpy,
  };
}

function makeReading(id: string, createdAt: string): ReadingRecord {
  return {
    id,
    mode: 'free',
    spreadId: 'three_card_timeline',
    topic: 'inner_growth',
    question: 'What should I reflect on today?',
    drawnCards: [{ cardId: 'major_00_fool', positionId: 'present', isReversed: false }],
    interpretationSummary: 'Begin with curiosity.',
    aiSynthesis: null,
    userNotes: '',
    createdAt,
  };
}

describe('syncGuestToCloud & Guest mode persistence', () => {
  beforeEach(() => {
    resetSupabaseClientCache();
  });

  it('deduplicates readings by client UUID and never inserts existing cloud readings twice', async () => {
    const sharedUuid = '11111111-1111-4111-8111-111111111111';
    const guestNewUuid = '22222222-2222-4222-8222-222222222222';

    const guestRepo = createMockRepository({
      readings: [
        makeReading(sharedUuid, '2026-01-01T10:00:00.000Z'),
        makeReading(guestNewUuid, '2026-01-02T10:00:00.000Z'),
      ],
    });
    const cloudRepo = createMockRepository({
      readings: [makeReading(sharedUuid, '2026-01-01T10:00:00.000Z')],
    });

    const firstResult = await syncGuestToCloud(guestRepo, cloudRepo, {
      clearGuestAfterSync: false,
    });

    expect(firstResult.readingsSynced).toBe(1);
    expect(firstResult.readingsSkipped).toBe(1);
    expect(cloudRepo.saveReadingSpy).toHaveBeenCalledTimes(1);
    expect(cloudRepo.saveReadingSpy).toHaveBeenCalledWith(
      expect.objectContaining({ id: guestNewUuid }),
    );

    // Re-running without clearing guest must still skip both existing UUIDs
    const secondResult = await syncGuestToCloud(guestRepo, cloudRepo, {
      clearGuestAfterSync: false,
    });

    expect(secondResult.readingsSynced).toBe(0);
    expect(secondResult.readingsSkipped).toBe(2);
    expect(cloudRepo.saveReadingSpy).toHaveBeenCalledTimes(1);
    expect(await cloudRepo.listReadings()).toHaveLength(2);
  });

  it('sums compendium draw counts accurately and preserves earliest unlock timestamp', async () => {
    const guestRepo = createMockRepository({
      compendium: [
        {
          cardId: 'major_00_fool',
          timesDrawnUpright: 3,
          timesDrawnReversed: 1,
          unlockedAt: '2026-01-01T08:00:00.000Z',
        },
        {
          cardId: 'major_01_magician',
          timesDrawnUpright: 2,
          timesDrawnReversed: 0,
          unlockedAt: '2026-01-03T12:00:00.000Z',
        },
      ],
    });
    const cloudRepo = createMockRepository({
      compendium: [
        {
          cardId: 'major_00_fool',
          timesDrawnUpright: 4,
          timesDrawnReversed: 2,
          unlockedAt: '2026-01-02T09:00:00.000Z',
        },
      ],
    });

    const result = await syncGuestToCloud(guestRepo, cloudRepo);
    expect(result.compendiumMerged).toBe(2);
    expect(result.guestCleared).toBe(true);

    const mergedCompendium = await cloudRepo.listCompendium();
    const fool = mergedCompendium.find((item) => item.cardId === 'major_00_fool');
    const magician = mergedCompendium.find((item) => item.cardId === 'major_01_magician');

    expect(fool).toEqual({
      cardId: 'major_00_fool',
      timesDrawnUpright: 7,
      timesDrawnReversed: 3,
      unlockedAt: '2026-01-01T08:00:00.000Z',
    });
    expect(magician).toEqual({
      cardId: 'major_01_magician',
      timesDrawnUpright: 2,
      timesDrawnReversed: 0,
      unlockedAt: '2026-01-03T12:00:00.000Z',
    });
  });

  it('merges reputation points, cosmetic unlocks, and story progress deterministically', async () => {
    const guestProfile: UserProfileState = {
      ...createDefaultProfile('2026-01-01T00:00:00.000Z'),
      displayName: 'Guest Seeker',
      preferredLocale: 'vi',
      allowReversed: false,
      reputationPoints: 35,
      equippedCardBack: 'gilded_moon',
      equippedTablecloth: 'velvet_burgundy',
      updatedAt: '2026-01-05T12:00:00.000Z',
    };

    const cloudProfile: UserProfileState = {
      ...createDefaultProfile('2026-01-02T00:00:00.000Z'),
      displayName: 'Atelier Patron',
      preferredLocale: 'en',
      allowReversed: true,
      reputationPoints: 120,
      equippedCardBack: 'classic_ivory',
      equippedTablecloth: 'emerald_baize',
      updatedAt: '2026-01-04T12:00:00.000Z',
    };

    const guestRepo = createMockRepository({
      profile: guestProfile,
      cosmetics: [
        { cosmeticId: 'velvet_burgundy', unlockedAt: '2026-01-05T10:00:00.000Z' },
        { cosmeticId: 'gilded_moon', unlockedAt: '2026-01-04T10:00:00.000Z' },
        { cosmeticId: 'classic_ivory', unlockedAt: '2026-01-01T10:00:00.000Z' },
      ],
      storyProgress: [
        {
          chapterId: 'prologue',
          currentNodeId: 'ending_clarity',
          trustScore: 8,
          endingId: 'clarity',
          completedAt: '2026-01-05T11:00:00.000Z',
        },
      ],
    });

    const cloudRepo = createMockRepository({
      profile: cloudProfile,
      cosmetics: [{ cosmeticId: 'classic_ivory', unlockedAt: '2026-01-02T10:00:00.000Z' }],
      storyProgress: [
        {
          chapterId: 'prologue',
          currentNodeId: 'node_02',
          trustScore: 3,
          endingId: null,
          completedAt: null,
        },
      ],
    });

    const result = await syncGuestToCloud(guestRepo, cloudRepo);

    expect(result.profileMerged).toBe(true);
    expect(result.cosmeticsUnlocked).toBe(2);
    expect(result.storyChaptersMerged).toBe(1);
    expect(result.guestCleared).toBe(true);

    // Deterministic sorted order for newly unlocked cosmetics
    expect(cloudRepo.unlockCosmeticSpy.mock.calls.map(([arg]) => arg.cosmeticId)).toEqual([
      'gilded_moon',
      'velvet_burgundy',
    ]);

    const mergedProfile = await cloudRepo.getProfile();
    expect(mergedProfile).toEqual({
      displayName: 'Atelier Patron',
      preferredLocale: 'vi',
      allowReversed: false,
      reputationPoints: 155,
      equippedCardBack: 'gilded_moon',
      equippedTablecloth: 'velvet_burgundy',
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-05T12:00:00.000Z',
    });

    const mergedStory = await cloudRepo.listStoryProgress();
    expect(mergedStory).toEqual([
      {
        chapterId: 'prologue',
        currentNodeId: 'ending_clarity',
        trustScore: 8,
        endingId: 'clarity',
        completedAt: '2026-01-05T11:00:00.000Z',
      },
    ]);

    // Subsequent sync after guest clear is an idempotent no-op
    const followUp = await syncGuestToCloud(guestRepo, cloudRepo);
    expect(followUp).toEqual({
      readingsSynced: 0,
      readingsSkipped: 0,
      compendiumMerged: 0,
      cosmeticsUnlocked: 0,
      storyChaptersMerged: 0,
      profileMerged: false,
      guestCleared: true,
    });
  });

  it('operates cleanly in Guest mode when Supabase credentials are absent', async () => {
    expect(readSupabaseEnvConfig({})).toBeNull();
    expect(
      readSupabaseEnvConfig({ VITE_SUPABASE_URL: '   ', VITE_SUPABASE_ANON_KEY: '' }),
    ).toBeNull();
    expect(isSupabaseConfigured({})).toBe(false);
    expect(getSupabaseClient({})).toBeNull();

    const emailResult = await signInWithEmail('guest@example.com', 'secret123');
    expect(emailResult.data).toBeNull();
    expect(emailResult.error?.message).toContain('guest-only mode');

    const googleResult = await signInWithGoogle();
    expect(googleResult.data).toBeNull();
    expect(googleResult.error?.message).toContain('guest-only mode');

    const guestStore = createGuestStore();
    const profile = createDefaultProfile('2026-01-01T00:00:00.000Z');
    await guestStore.saveProfile(profile);
    await guestStore.saveReading(
      makeReading('33333333-3333-4333-8333-333333333333', '2026-01-01T01:00:00.000Z'),
    );
    await guestStore.upsertCompendiumEntry({
      cardId: 'major_00_fool',
      timesDrawnUpright: 1,
      timesDrawnReversed: 0,
      unlockedAt: '2026-01-01T01:00:00.000Z',
    });

    expect(await guestStore.getProfile()).toEqual(profile);
    expect(await guestStore.listReadings()).toHaveLength(1);
    expect(await guestStore.listCompendium()).toHaveLength(1);
  });
});
