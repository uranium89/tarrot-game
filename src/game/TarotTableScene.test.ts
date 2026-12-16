import { describe, expect, it } from 'vitest';
import {
  DEFAULT_CARD_BACK_ID,
  DEFAULT_TABLECLOTH_ID,
  getCosmeticsByKind,
} from '@domain/cosmetics/catalog';
import { TarotTableScene, resolveTableclothTheme } from '@game/TarotTableScene';
import { resolveCardBackPalette } from '@game/cards/CardView';

describe('TarotTableScene cosmetics support', () => {
  it('maps every catalog item to a dedicated card back palette and tablecloth theme', () => {
    const defaultPalette = resolveCardBackPalette(DEFAULT_CARD_BACK_ID);
    for (const item of getCosmeticsByKind('card_back')) {
      const palette = resolveCardBackPalette(item.id);
      if (!item.isDefault) {
        expect(palette).not.toEqual(defaultPalette);
      }
    }

    const defaultTheme = resolveTableclothTheme(DEFAULT_TABLECLOTH_ID);
    for (const item of getCosmeticsByKind('tablecloth')) {
      const theme = resolveTableclothTheme(item.id);
      if (!item.isDefault) {
        expect(theme).not.toEqual(defaultTheme);
      }
    }
  });

  it('accepts setCosmetics({ cardBackId, tableclothId }) cleanly', () => {
    const scene = new TarotTableScene();
    expect(() =>
      scene.setCosmetics({
        cardBackId: 'alchemist_sigil',
        tableclothId: 'botanical_ink',
      }),
    ).not.toThrow();
    scene.destroy();
  });
});
