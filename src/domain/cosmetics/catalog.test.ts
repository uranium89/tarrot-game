import { describe, expect, it } from 'vitest';
import {
  COSMETIC_CATALOG,
  DEFAULT_CARD_BACK_ID,
  DEFAULT_TABLECLOTH_ID,
  equipCosmetic,
  getCosmeticById,
  getCosmeticsByKind,
  isCosmeticOwned,
  unlockCosmetic,
} from '@domain/cosmetics/catalog';
import { createDefaultProfile } from '@domain/persistence/types';

describe('cosmetics catalog & validation', () => {
  it('defines default starter IDs and bilingual items for both card backs and tablecloths', () => {
    const defaultBack = getCosmeticById(DEFAULT_CARD_BACK_ID);
    const defaultCloth = getCosmeticById(DEFAULT_TABLECLOTH_ID);

    expect(defaultBack).toBeDefined();
    expect(defaultBack?.isDefault).toBe(true);
    expect(defaultBack?.cost).toBe(0);

    expect(defaultCloth).toBeDefined();
    expect(defaultCloth?.isDefault).toBe(true);
    expect(defaultCloth?.cost).toBe(0);

    const cardBacks = getCosmeticsByKind('card_back');
    const tablecloths = getCosmeticsByKind('tablecloth');
    expect(cardBacks.length).toBeGreaterThanOrEqual(4);
    expect(tablecloths.length).toBeGreaterThanOrEqual(4);

    for (const item of COSMETIC_CATALOG) {
      expect(item.name.en.trim().length).toBeGreaterThan(0);
      expect(item.name.vi.trim().length).toBeGreaterThan(0);
      expect(item.description.en.trim().length).toBeGreaterThan(0);
      expect(item.description.vi.trim().length).toBeGreaterThan(0);
    }
  });

  it('rejects unlocking when reputation is insufficient', () => {
    const profile = {
      ...createDefaultProfile('2026-01-01T00:00:00.000Z'),
      reputationPoints: 10,
    };

    const result = unlockCosmetic({
      profile,
      unlockedCosmetics: [],
      cosmeticId: 'astral_woodcut',
    });

    expect(result).toEqual({ ok: false, reason: 'insufficient_reputation' });
  });

  it('prevents duplicate purchases of already unlocked or default cosmetics', () => {
    const profile = {
      ...createDefaultProfile('2026-01-01T00:00:00.000Z'),
      reputationPoints: 200,
    };

    const defaultAttempt = unlockCosmetic({
      profile,
      unlockedCosmetics: [],
      cosmeticId: DEFAULT_CARD_BACK_ID,
    });
    expect(defaultAttempt).toEqual({ ok: false, reason: 'already_owned' });

    const duplicateAttempt = unlockCosmetic({
      profile,
      unlockedCosmetics: [{ cosmeticId: 'astral_woodcut', unlockedAt: '2026-01-01T00:00:00.000Z' }],
      cosmeticId: 'astral_woodcut',
    });
    expect(duplicateAttempt).toEqual({ ok: false, reason: 'already_owned' });
  });

  it('deducts exact reputation and returns unlock record on valid purchase', () => {
    const profile = {
      ...createDefaultProfile('2026-01-01T00:00:00.000Z'),
      reputationPoints: 100,
    };

    const result = unlockCosmetic({
      profile,
      unlockedCosmetics: [],
      cosmeticId: 'gilded_rose',
      nowIso: '2026-01-02T12:00:00.000Z',
    });

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }

    expect(result.nextProfile.reputationPoints).toBe(50);
    expect(result.nextProfile.updatedAt).toBe('2026-01-02T12:00:00.000Z');
    expect(result.unlockRecord).toEqual({
      cosmeticId: 'gilded_rose',
      unlockedAt: '2026-01-02T12:00:00.000Z',
    });
  });

  it('rejects equipping unowned or unknown cosmetics and equips owned cosmetics cleanly', () => {
    const profile = createDefaultProfile('2026-01-01T00:00:00.000Z');

    expect(
      equipCosmetic({
        profile,
        unlockedCosmetics: [],
        cosmeticId: 'alchemist_sigil',
      }),
    ).toEqual({ ok: false, reason: 'not_owned' });

    expect(
      equipCosmetic({
        profile,
        unlockedCosmetics: [],
        cosmeticId: 'nonexistent_item',
      }),
    ).toEqual({ ok: false, reason: 'not_found' });

    expect(isCosmeticOwned(DEFAULT_TABLECLOTH_ID, [])).toBe(true);
    expect(isCosmeticOwned('botanical_ink', [])).toBe(false);

    const equipResult = equipCosmetic({
      profile,
      unlockedCosmetics: [{ cosmeticId: 'botanical_ink', unlockedAt: '2026-01-02T00:00:00.000Z' }],
      cosmeticId: 'botanical_ink',
      nowIso: '2026-01-03T00:00:00.000Z',
    });

    expect(equipResult.ok).toBe(true);
    if (!equipResult.ok) {
      return;
    }

    expect(equipResult.nextProfile.equippedTablecloth).toBe('botanical_ink');
    expect(equipResult.nextProfile.equippedCardBack).toBe(DEFAULT_CARD_BACK_ID);
  });
});
