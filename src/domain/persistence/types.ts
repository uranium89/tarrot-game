export type LocaleCode = 'en' | 'vi';

export type ReadingMode = 'free' | 'story';

export interface DrawnCardRecord {
  cardId: string;
  positionId: string;
  isReversed: boolean;
}

export interface UserProfileState {
  displayName: string | null;
  preferredLocale: LocaleCode;
  allowReversed: boolean;
  reputationPoints: number;
  equippedCardBack: string;
  equippedTablecloth: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReadingRecord {
  id: string;
  mode: ReadingMode;
  spreadId: string;
  topic: string;
  question: string;
  drawnCards: DrawnCardRecord[];
  interpretationSummary: string;
  aiSynthesis: string | null;
  userNotes: string;
  createdAt: string;
}

export interface CompendiumEntry {
  cardId: string;
  timesDrawnUpright: number;
  timesDrawnReversed: number;
  unlockedAt: string;
}

export interface CosmeticUnlockRecord {
  cosmeticId: string;
  unlockedAt: string;
}

export interface StoryProgressRecord {
  chapterId: string;
  currentNodeId: string;
  trustScore: number;
  endingId: string | null;
  completedAt: string | null;
}

export interface PersistenceRepository {
  getProfile(): Promise<UserProfileState | null>;
  saveProfile(profile: UserProfileState): Promise<void>;

  listReadings(): Promise<ReadingRecord[]>;
  saveReading(reading: ReadingRecord): Promise<void>;
  deleteReading(readingId: string): Promise<void>;

  listCompendium(): Promise<CompendiumEntry[]>;
  upsertCompendiumEntry(entry: CompendiumEntry): Promise<void>;

  listCosmeticUnlocks(): Promise<CosmeticUnlockRecord[]>;
  unlockCosmetic(unlock: CosmeticUnlockRecord): Promise<void>;

  listStoryProgress(): Promise<StoryProgressRecord[]>;
  saveStoryProgress(progress: StoryProgressRecord): Promise<void>;

  clearAll?(): Promise<void>;
}

export const DEFAULT_USER_PROFILE: Readonly<Omit<UserProfileState, 'createdAt' | 'updatedAt'>> = {
  displayName: null,
  preferredLocale: 'en',
  allowReversed: true,
  reputationPoints: 0,
  equippedCardBack: 'classic_ivory',
  equippedTablecloth: 'emerald_baize',
};

export function createDefaultProfile(nowIso: string = new Date().toISOString()): UserProfileState {
  return {
    ...DEFAULT_USER_PROFILE,
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}
