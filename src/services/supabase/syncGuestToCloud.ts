import type {
  CompendiumEntry,
  PersistenceRepository,
  StoryProgressRecord,
  UserProfileState,
} from '@domain/persistence/types';

export interface SyncGuestToCloudOptions {
  /**
   * Clears the guest repository after a successful cloud sync so subsequent logins
   * do not double-count compendium draw totals or reputation points. Defaults to true.
   */
  clearGuestAfterSync?: boolean;
}

export interface SyncGuestToCloudResult {
  readingsSynced: number;
  readingsSkipped: number;
  compendiumMerged: number;
  cosmeticsUnlocked: number;
  storyChaptersMerged: number;
  profileMerged: boolean;
  guestCleared: boolean;
}

function compareIsoAsc(a: string, b: string): number {
  const timeA = Date.parse(a);
  const timeB = Date.parse(b);
  if (Number.isNaN(timeA) || Number.isNaN(timeB)) {
    return a.localeCompare(b);
  }
  return timeA - timeB;
}

function pickEarliestIso(a: string, b: string): string {
  return compareIsoAsc(a, b) <= 0 ? a : b;
}

function pickLatestIso(a: string, b: string): string {
  return compareIsoAsc(a, b) >= 0 ? a : b;
}

export function mergeProfiles(
  guest: UserProfileState | null,
  cloud: UserProfileState | null,
): UserProfileState | null {
  if (!guest) {
    return cloud;
  }
  if (!cloud) {
    return { ...guest };
  }

  const preferGuestPrefs = compareIsoAsc(guest.updatedAt, cloud.updatedAt) > 0;

  return {
    displayName: cloud.displayName ?? guest.displayName,
    preferredLocale: preferGuestPrefs ? guest.preferredLocale : cloud.preferredLocale,
    allowReversed: preferGuestPrefs ? guest.allowReversed : cloud.allowReversed,
    reputationPoints: cloud.reputationPoints + guest.reputationPoints,
    equippedCardBack: preferGuestPrefs ? guest.equippedCardBack : cloud.equippedCardBack,
    equippedTablecloth: preferGuestPrefs ? guest.equippedTablecloth : cloud.equippedTablecloth,
    createdAt: pickEarliestIso(cloud.createdAt, guest.createdAt),
    updatedAt: pickLatestIso(cloud.updatedAt, guest.updatedAt),
  };
}

export function mergeCompendiumEntry(
  guest: CompendiumEntry,
  cloud: CompendiumEntry | undefined,
): CompendiumEntry {
  if (!cloud) {
    return { ...guest };
  }
  return {
    cardId: guest.cardId,
    timesDrawnUpright: cloud.timesDrawnUpright + guest.timesDrawnUpright,
    timesDrawnReversed: cloud.timesDrawnReversed + guest.timesDrawnReversed,
    unlockedAt: pickEarliestIso(cloud.unlockedAt, guest.unlockedAt),
  };
}

export function mergeStoryProgress(
  guest: StoryProgressRecord,
  cloud: StoryProgressRecord | undefined,
): StoryProgressRecord {
  if (!cloud) {
    return { ...guest };
  }

  let completedAt: string | null = null;
  let preferGuestCompletion = false;

  if (cloud.completedAt && guest.completedAt) {
    completedAt = pickEarliestIso(cloud.completedAt, guest.completedAt);
    preferGuestCompletion = completedAt === guest.completedAt && completedAt !== cloud.completedAt;
  } else if (cloud.completedAt) {
    completedAt = cloud.completedAt;
  } else if (guest.completedAt) {
    completedAt = guest.completedAt;
    preferGuestCompletion = true;
  }

  return {
    chapterId: guest.chapterId,
    currentNodeId: preferGuestCompletion ? guest.currentNodeId : cloud.currentNodeId,
    trustScore: Math.max(cloud.trustScore, guest.trustScore),
    endingId: preferGuestCompletion ? guest.endingId : (cloud.endingId ?? guest.endingId ?? null),
    completedAt,
  };
}

function isSameStoryProgress(a: StoryProgressRecord, b: StoryProgressRecord): boolean {
  return (
    a.chapterId === b.chapterId &&
    a.currentNodeId === b.currentNodeId &&
    a.trustScore === b.trustScore &&
    a.endingId === b.endingId &&
    a.completedAt === b.completedAt
  );
}

export async function syncGuestToCloud(
  guestRepo: PersistenceRepository,
  cloudRepo: PersistenceRepository,
  options: SyncGuestToCloudOptions = {},
): Promise<SyncGuestToCloudResult> {
  const clearGuestAfterSync = options.clearGuestAfterSync ?? true;

  // 1. Deduplicate readings by client-generated UUID
  const [guestReadings, cloudReadings] = await Promise.all([
    guestRepo.listReadings(),
    cloudRepo.listReadings(),
  ]);
  const seenReadingIds = new Set(cloudReadings.map((reading) => reading.id));
  let readingsSynced = 0;
  let readingsSkipped = 0;

  for (const reading of guestReadings) {
    if (seenReadingIds.has(reading.id)) {
      readingsSkipped += 1;
      continue;
    }
    await cloudRepo.saveReading(reading);
    seenReadingIds.add(reading.id);
    readingsSynced += 1;
  }

  // 2. Sum compendium draw counts while preserving earliest unlock timestamp
  const [guestCompendium, cloudCompendium] = await Promise.all([
    guestRepo.listCompendium(),
    cloudRepo.listCompendium(),
  ]);
  const cloudCompendiumMap = new Map(cloudCompendium.map((entry) => [entry.cardId, entry]));
  const sortedGuestCompendium = [...guestCompendium].sort((a, b) =>
    a.cardId.localeCompare(b.cardId),
  );
  let compendiumMerged = 0;

  for (const guestEntry of sortedGuestCompendium) {
    const merged = mergeCompendiumEntry(guestEntry, cloudCompendiumMap.get(guestEntry.cardId));
    await cloudRepo.upsertCompendiumEntry(merged);
    cloudCompendiumMap.set(merged.cardId, merged);
    compendiumMerged += 1;
  }

  // 3. Merge cosmetic unlocks deterministically (sorted by cosmeticId)
  const [guestCosmetics, cloudCosmetics] = await Promise.all([
    guestRepo.listCosmeticUnlocks(),
    cloudRepo.listCosmeticUnlocks(),
  ]);
  const knownCosmetics = new Set(cloudCosmetics.map((item) => item.cosmeticId));
  const sortedGuestCosmetics = [...guestCosmetics].sort((a, b) =>
    a.cosmeticId.localeCompare(b.cosmeticId),
  );
  let cosmeticsUnlocked = 0;

  for (const cosmetic of sortedGuestCosmetics) {
    if (knownCosmetics.has(cosmetic.cosmeticId)) {
      continue;
    }
    await cloudRepo.unlockCosmetic(cosmetic);
    knownCosmetics.add(cosmetic.cosmeticId);
    cosmeticsUnlocked += 1;
  }

  // 4. Merge story progress deterministically
  const [guestStory, cloudStory] = await Promise.all([
    guestRepo.listStoryProgress(),
    cloudRepo.listStoryProgress(),
  ]);
  const cloudStoryMap = new Map(cloudStory.map((item) => [item.chapterId, item]));
  const sortedGuestStory = [...guestStory].sort((a, b) => a.chapterId.localeCompare(b.chapterId));
  let storyChaptersMerged = 0;

  for (const guestChapter of sortedGuestStory) {
    const existingCloud = cloudStoryMap.get(guestChapter.chapterId);
    const merged = mergeStoryProgress(guestChapter, existingCloud);
    if (!existingCloud || !isSameStoryProgress(existingCloud, merged)) {
      await cloudRepo.saveStoryProgress(merged);
      cloudStoryMap.set(merged.chapterId, merged);
      storyChaptersMerged += 1;
    }
  }

  // 5. Merge profile preferences & reputation points
  const [guestProfile, cloudProfile] = await Promise.all([
    guestRepo.getProfile(),
    cloudRepo.getProfile(),
  ]);
  let profileMerged = false;
  if (guestProfile) {
    const mergedProfile = mergeProfiles(guestProfile, cloudProfile);
    if (mergedProfile) {
      await cloudRepo.saveProfile(mergedProfile);
      profileMerged = true;
    }
  }

  // 6. Clear guest store after successful migration if requested
  let guestCleared = false;
  if (clearGuestAfterSync && guestRepo.clearAll) {
    await guestRepo.clearAll();
    guestCleared = true;
  }

  return {
    readingsSynced,
    readingsSkipped,
    compendiumMerged,
    cosmeticsUnlocked,
    storyChaptersMerged,
    profileMerged,
    guestCleared,
  };
}
