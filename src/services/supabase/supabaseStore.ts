import type { SupabaseClient } from '@supabase/supabase-js';
import type {
  CompendiumEntry,
  CosmeticUnlockRecord,
  DrawnCardRecord,
  LocaleCode,
  PersistenceRepository,
  ReadingMode,
  ReadingRecord,
  StoryProgressRecord,
  UserProfileState,
} from '@domain/persistence/types';

interface ProfileRow {
  user_id: string;
  display_name: string | null;
  preferred_locale: LocaleCode;
  allow_reversed: boolean;
  reputation_points: number;
  equipped_card_back: string;
  equipped_tablecloth: string;
  created_at: string;
  updated_at: string;
}

interface ReadingRow {
  id: string;
  user_id: string;
  mode: ReadingMode;
  spread_id: string;
  topic: string;
  question: string;
  drawn_cards: DrawnCardRecord[];
  interpretation_summary: string;
  ai_synthesis: string | null;
  user_notes: string;
  created_at: string;
}

interface CompendiumRow {
  user_id: string;
  card_id: string;
  times_drawn_upright: number;
  times_drawn_reversed: number;
  unlocked_at: string;
}

interface CosmeticRow {
  user_id: string;
  cosmetic_id: string;
  unlocked_at: string;
}

interface StoryProgressRow {
  user_id: string;
  chapter_id: string;
  current_node_id: string;
  trust_score: number;
  ending_id: string | null;
  completed_at: string | null;
}

function mapProfileRow(row: ProfileRow): UserProfileState {
  return {
    displayName: row.display_name,
    preferredLocale: row.preferred_locale,
    allowReversed: row.allow_reversed,
    reputationPoints: row.reputation_points,
    equippedCardBack: row.equipped_card_back,
    equippedTablecloth: row.equipped_tablecloth,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapReadingRow(row: ReadingRow): ReadingRecord {
  return {
    id: row.id,
    mode: row.mode,
    spreadId: row.spread_id,
    topic: row.topic,
    question: row.question,
    drawnCards: Array.isArray(row.drawn_cards) ? row.drawn_cards : [],
    interpretationSummary: row.interpretation_summary,
    aiSynthesis: row.ai_synthesis,
    userNotes: row.user_notes,
    createdAt: row.created_at,
  };
}

function mapCompendiumRow(row: CompendiumRow): CompendiumEntry {
  return {
    cardId: row.card_id,
    timesDrawnUpright: row.times_drawn_upright,
    timesDrawnReversed: row.times_drawn_reversed,
    unlockedAt: row.unlocked_at,
  };
}

function mapCosmeticRow(row: CosmeticRow): CosmeticUnlockRecord {
  return {
    cosmeticId: row.cosmetic_id,
    unlockedAt: row.unlocked_at,
  };
}

function mapStoryProgressRow(row: StoryProgressRow): StoryProgressRecord {
  return {
    chapterId: row.chapter_id,
    currentNodeId: row.current_node_id,
    trustScore: row.trust_score,
    endingId: row.ending_id,
    completedAt: row.completed_at,
  };
}

export class SupabasePersistenceStore implements PersistenceRepository {
  constructor(
    private readonly client: SupabaseClient,
    private readonly userId: string,
  ) {}

  async getProfile(): Promise<UserProfileState | null> {
    const { data, error } = await this.client
      .from('profiles')
      .select('*')
      .eq('user_id', this.userId)
      .maybeSingle<ProfileRow>();

    if (error) {
      throw new Error(`Failed to load profile: ${error.message}`);
    }

    return data ? mapProfileRow(data) : null;
  }

  async saveProfile(profile: UserProfileState): Promise<void> {
    const { error } = await this.client.from('profiles').upsert(
      {
        user_id: this.userId,
        display_name: profile.displayName,
        preferred_locale: profile.preferredLocale,
        allow_reversed: profile.allowReversed,
        reputation_points: profile.reputationPoints,
        equipped_card_back: profile.equippedCardBack,
        equipped_tablecloth: profile.equippedTablecloth,
        created_at: profile.createdAt,
        updated_at: profile.updatedAt,
      },
      { onConflict: 'user_id' },
    );

    if (error) {
      throw new Error(`Failed to save profile: ${error.message}`);
    }
  }

  async listReadings(): Promise<ReadingRecord[]> {
    const { data, error } = await this.client
      .from('readings')
      .select('*')
      .eq('user_id', this.userId)
      .order('created_at', { ascending: false })
      .returns<ReadingRow[]>();

    if (error) {
      throw new Error(`Failed to list readings: ${error.message}`);
    }

    return (data ?? []).map(mapReadingRow);
  }

  async saveReading(reading: ReadingRecord): Promise<void> {
    const { error } = await this.client.from('readings').upsert(
      {
        id: reading.id,
        user_id: this.userId,
        mode: reading.mode,
        spread_id: reading.spreadId,
        topic: reading.topic,
        question: reading.question,
        drawn_cards: reading.drawnCards,
        interpretation_summary: reading.interpretationSummary,
        ai_synthesis: reading.aiSynthesis,
        user_notes: reading.userNotes,
        created_at: reading.createdAt,
      },
      { onConflict: 'id' },
    );

    if (error) {
      throw new Error(`Failed to save reading: ${error.message}`);
    }
  }

  async deleteReading(readingId: string): Promise<void> {
    const { error } = await this.client
      .from('readings')
      .delete()
      .eq('id', readingId)
      .eq('user_id', this.userId);

    if (error) {
      throw new Error(`Failed to delete reading: ${error.message}`);
    }
  }

  async listCompendium(): Promise<CompendiumEntry[]> {
    const { data, error } = await this.client
      .from('compendium_unlocks')
      .select('*')
      .eq('user_id', this.userId)
      .returns<CompendiumRow[]>();

    if (error) {
      throw new Error(`Failed to list compendium unlocks: ${error.message}`);
    }

    return (data ?? []).map(mapCompendiumRow);
  }

  async upsertCompendiumEntry(entry: CompendiumEntry): Promise<void> {
    const { error } = await this.client.from('compendium_unlocks').upsert(
      {
        user_id: this.userId,
        card_id: entry.cardId,
        times_drawn_upright: entry.timesDrawnUpright,
        times_drawn_reversed: entry.timesDrawnReversed,
        unlocked_at: entry.unlockedAt,
      },
      { onConflict: 'user_id,card_id' },
    );

    if (error) {
      throw new Error(`Failed to upsert compendium entry: ${error.message}`);
    }
  }

  async listCosmeticUnlocks(): Promise<CosmeticUnlockRecord[]> {
    const { data, error } = await this.client
      .from('cosmetic_unlocks')
      .select('*')
      .eq('user_id', this.userId)
      .returns<CosmeticRow[]>();

    if (error) {
      throw new Error(`Failed to list cosmetic unlocks: ${error.message}`);
    }

    return (data ?? []).map(mapCosmeticRow);
  }

  async unlockCosmetic(unlock: CosmeticUnlockRecord): Promise<void> {
    const { error } = await this.client.from('cosmetic_unlocks').upsert(
      {
        user_id: this.userId,
        cosmetic_id: unlock.cosmeticId,
        unlocked_at: unlock.unlockedAt,
      },
      { onConflict: 'user_id,cosmetic_id', ignoreDuplicates: true },
    );

    if (error) {
      throw new Error(`Failed to unlock cosmetic: ${error.message}`);
    }
  }

  async listStoryProgress(): Promise<StoryProgressRecord[]> {
    const { data, error } = await this.client
      .from('story_progress')
      .select('*')
      .eq('user_id', this.userId)
      .returns<StoryProgressRow[]>();

    if (error) {
      throw new Error(`Failed to list story progress: ${error.message}`);
    }

    return (data ?? []).map(mapStoryProgressRow);
  }

  async saveStoryProgress(progress: StoryProgressRecord): Promise<void> {
    const { error } = await this.client.from('story_progress').upsert(
      {
        user_id: this.userId,
        chapter_id: progress.chapterId,
        current_node_id: progress.currentNodeId,
        trust_score: progress.trustScore,
        ending_id: progress.endingId,
        completed_at: progress.completedAt,
      },
      { onConflict: 'user_id,chapter_id' },
    );

    if (error) {
      throw new Error(`Failed to save story progress: ${error.message}`);
    }
  }
}

export function createSupabaseStore(client: SupabaseClient, userId: string): PersistenceRepository {
  return new SupabasePersistenceStore(client, userId);
}
