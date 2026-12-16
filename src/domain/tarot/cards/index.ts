import type { TarotCard } from '../types';
import { CUPS_CARDS } from './cups';
import { MAJOR_ARCANA_CARDS } from './majorArcana';
import { PENTACLES_CARDS } from './pentacles';
import { SWORDS_CARDS } from './swords';
import { WANDS_CARDS } from './wands';

export { MAJOR_ARCANA_CARDS } from './majorArcana';
export { WANDS_CARDS } from './wands';
export { CUPS_CARDS } from './cups';
export { SWORDS_CARDS } from './swords';
export { PENTACLES_CARDS } from './pentacles';

export const ALL_TAROT_CARDS: readonly TarotCard[] = [
  ...MAJOR_ARCANA_CARDS,
  ...WANDS_CARDS,
  ...CUPS_CARDS,
  ...SWORDS_CARDS,
  ...PENTACLES_CARDS,
];

const CARD_BY_ID: ReadonlyMap<string, TarotCard> = new Map(
  ALL_TAROT_CARDS.map((card) => [card.id, card]),
);

export function getCardById(id: string): TarotCard | undefined {
  return CARD_BY_ID.get(id);
}
