import { describe, expect, it } from 'vitest';
import { DICTIONARY, t, type TranslationKey } from '../i18n/dictionary';
import {
  ALL_TAROT_CARDS,
  CUPS_CARDS,
  MAJOR_ARCANA_CARDS,
  PENTACLES_CARDS,
  SWORDS_CARDS,
  WANDS_CARDS,
  getCardById,
} from './cards';
import { SPREADS, getSpreadById } from './spreads';
import type { TarotCardMeaning } from './types';

interface NodeEnvSubset {
  existsSync(path: string): boolean;
  statSync(path: string): { readonly size: number };
  resolvePath(...segments: readonly string[]): string;
  cwd(): string;
}

async function getNodeEnv(): Promise<NodeEnvSubset> {
  const fsId = 'node:fs';
  const pathId = 'node:path';
  const processId = 'node:process';
  const [fsMod, pathMod, procMod] = await Promise.all([
    import(/* @vite-ignore */ fsId) as Promise<{
      existsSync(path: string): boolean;
      statSync(path: string): { readonly size: number };
    }>,
    import(/* @vite-ignore */ pathId) as Promise<{
      resolve(...segments: readonly string[]): string;
    }>,
    import(/* @vite-ignore */ processId) as Promise<{
      cwd(): string;
    }>,
  ]);
  return {
    existsSync: fsMod.existsSync,
    statSync: fsMod.statSync,
    resolvePath: pathMod.resolve,
    cwd: procMod.cwd,
  };
}

function assertNonEmptyLocalizedText(value: { en: string; vi: string }, label: string): void {
  expect(value.en.trim().length, `${label}.en should be non-empty`).toBeGreaterThan(0);
  expect(value.vi.trim().length, `${label}.vi should be non-empty`).toBeGreaterThan(0);
}

function assertValidMeaning(meaning: TarotCardMeaning, label: string): void {
  expect(meaning.keywords.length, `${label}.keywords should have entries`).toBeGreaterThanOrEqual(
    3,
  );
  for (const [idx, kw] of meaning.keywords.entries()) {
    assertNonEmptyLocalizedText(kw, `${label}.keywords[${idx}]`);
  }
  assertNonEmptyLocalizedText(meaning.summary, `${label}.summary`);
  assertNonEmptyLocalizedText(meaning.topics.love, `${label}.topics.love`);
  assertNonEmptyLocalizedText(meaning.topics.career, `${label}.topics.career`);
  assertNonEmptyLocalizedText(meaning.topics.finance, `${label}.topics.finance`);
  assertNonEmptyLocalizedText(meaning.topics.inner_growth, `${label}.topics.inner_growth`);
  assertNonEmptyLocalizedText(meaning.advice, `${label}.advice`);
  assertNonEmptyLocalizedText(meaning.symbolism, `${label}.symbolism`);
}

describe('78-card Rider-Waite-Smith tarot dataset', () => {
  it('contains exactly 78 unique cards (22 Major + 14x4 Minor)', () => {
    expect(MAJOR_ARCANA_CARDS).toHaveLength(22);
    expect(WANDS_CARDS).toHaveLength(14);
    expect(CUPS_CARDS).toHaveLength(14);
    expect(SWORDS_CARDS).toHaveLength(14);
    expect(PENTACLES_CARDS).toHaveLength(14);
    expect(ALL_TAROT_CARDS).toHaveLength(78);

    const uniqueIds = new Set(ALL_TAROT_CARDS.map((c) => c.id));
    expect(uniqueIds.size).toBe(78);

    const uniqueImageKeys = new Set(ALL_TAROT_CARDS.map((c) => c.imageKey));
    expect(uniqueImageKeys.size).toBe(78);

    for (const card of ALL_TAROT_CARDS) {
      expect(getCardById(card.id)).toBe(card);
    }
    expect(getCardById('non_existent_card')).toBeUndefined();
  });

  it('has valid Major (0..21) and Minor (1..14) numbering and suits', () => {
    expect(MAJOR_ARCANA_CARDS.map((c) => c.number)).toEqual(
      Array.from({ length: 22 }, (_, i) => i),
    );
    for (const card of MAJOR_ARCANA_CARDS) {
      expect(card.arcana).toBe('major');
      expect(card.suit).toBeUndefined();
    }

    const minorSuits = [
      ['wands', WANDS_CARDS],
      ['cups', CUPS_CARDS],
      ['swords', SWORDS_CARDS],
      ['pentacles', PENTACLES_CARDS],
    ] as const;

    for (const [suit, cards] of minorSuits) {
      expect(cards.map((c) => c.number)).toEqual(Array.from({ length: 14 }, (_, i) => i + 1));
      for (const card of cards) {
        expect(card.arcana).toBe('minor');
        expect(card.suit).toBe(suit);
      }
    }
  });

  it('has rich, non-empty bilingual EN & VI upright and reversed meanings for every card', () => {
    for (const card of ALL_TAROT_CARDS) {
      assertNonEmptyLocalizedText(card.name, `${card.id}.name`);
      assertValidMeaning(card.upright, `${card.id}.upright`);
      assertValidMeaning(card.reversed, `${card.id}.reversed`);
    }
  });

  it('maps every card imageKey to an existing non-empty file in public/assets/cards/rws/ with LICENSE.txt', async () => {
    const { existsSync, statSync, resolvePath, cwd } = await getNodeEnv();
    const rwsDir = resolvePath(cwd(), 'public/assets/cards/rws');
    const licensePath = resolvePath(rwsDir, 'LICENSE.txt');
    expect(existsSync(licensePath)).toBe(true);
    expect(statSync(licensePath).size).toBeGreaterThan(100);

    for (const card of ALL_TAROT_CARDS) {
      const assetPath = resolvePath(rwsDir, card.imageKey);
      expect(existsSync(assetPath), `Missing RWS image for ${card.id}: ${assetPath}`).toBe(true);
      expect(statSync(assetPath).size, `Empty RWS image for ${card.id}`).toBeGreaterThan(1024);
    }
  });
});

describe('Spread definitions', () => {
  it('defines all five standard spreads with valid normalized 0..1 coordinates and unique indices', () => {
    const expectedCounts = {
      daily_one: 1,
      three_card_timeline: 3,
      three_card_guidance: 3,
      five_card_decision: 5,
      celtic_cross: 10,
    } as const;

    expect(SPREADS).toHaveLength(5);

    for (const [id, count] of Object.entries(expectedCounts)) {
      const spread = getSpreadById(id);
      expect(spread, `Missing spread ${id}`).toBeDefined();
      if (!spread) continue;

      assertNonEmptyLocalizedText(spread.name, `spread.${id}.name`);
      assertNonEmptyLocalizedText(spread.description, `spread.${id}.description`);
      expect(spread.cardCount).toBe(count);
      expect(spread.positions).toHaveLength(count);

      const indices = new Set<number>();
      for (const pos of spread.positions) {
        expect(pos.index).toBeGreaterThanOrEqual(0);
        expect(pos.index).toBeLessThan(count);
        expect(indices.has(pos.index)).toBe(false);
        indices.add(pos.index);

        expect(pos.x).toBeGreaterThanOrEqual(0);
        expect(pos.x).toBeLessThanOrEqual(1);
        expect(pos.y).toBeGreaterThanOrEqual(0);
        expect(pos.y).toBeLessThanOrEqual(1);
        expect(Number.isFinite(pos.rotationDeg)).toBe(true);

        assertNonEmptyLocalizedText(pos.label, `spread.${id}.pos[${pos.index}].label`);
        assertNonEmptyLocalizedText(pos.promptHint, `spread.${id}.pos[${pos.index}].promptHint`);
      }
    }
  });
});

describe('Bilingual i18n dictionary', () => {
  it('provides non-empty EN and VI translations for every key', () => {
    const keys = Object.keys(DICTIONARY) as TranslationKey[];
    expect(keys.length).toBeGreaterThan(20);

    for (const key of keys) {
      expect(t('en', key).trim().length).toBeGreaterThan(0);
      expect(t('vi', key).trim().length).toBeGreaterThan(0);
    }
  });
});
