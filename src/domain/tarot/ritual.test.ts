import { describe, expect, it, vi } from 'vitest';
import { ALL_TAROT_CARDS } from './cards';
import {
  InvalidRitualTransitionError,
  createRitualState,
  cutDeck,
  isValidRitualTransition,
  pickCard,
  proceedToCut,
  resetRitual,
  revealAllCards,
  revealCard,
  shuffleDeck,
  startShuffle,
  transitionRitualPhase,
  type RitualPhase,
} from './ritual';
import type { SpreadId } from './types';

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x1_0000_0000;
  };
}

describe('shuffleDeck', () => {
  it('preserves all 78 unique cards without duplication or loss', () => {
    const originalIds = ALL_TAROT_CARDS.map((card) => card.id);
    const shuffled = shuffleDeck(ALL_TAROT_CARDS, true);

    expect(shuffled).toHaveLength(78);
    const shuffledIds = shuffled.map((entry) => entry.card.id);
    expect(new Set(shuffledIds).size).toBe(78);
    expect([...shuffledIds].sort()).toEqual([...originalIds].sort());

    // Original input array remains unmutated
    expect(ALL_TAROT_CARDS.map((card) => card.id)).toEqual(originalIds);
  });

  it('uses crypto.getRandomValues when no custom rng is passed', () => {
    const spy = vi.spyOn(globalThis.crypto, 'getRandomValues');
    const shuffled = shuffleDeck(ALL_TAROT_CARDS, true);

    expect(shuffled).toHaveLength(78);
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });

  it('never marks any card reversed when allowReversed is false', () => {
    const alwaysLow = () => 0;
    const alwaysHigh = () => 0.99;

    const fromCrypto = shuffleDeck(ALL_TAROT_CARDS, false);
    const fromLow = shuffleDeck(ALL_TAROT_CARDS, false, alwaysLow);
    const fromHigh = shuffleDeck(ALL_TAROT_CARDS, false, alwaysHigh);

    for (const deck of [fromCrypto, fromLow, fromHigh]) {
      expect(deck).toHaveLength(78);
      expect(deck.every((entry) => entry.isReversed === false)).toBe(true);
    }
  });

  it('produces both upright and reversed cards when allowReversed is true', () => {
    const shuffled = shuffleDeck(ALL_TAROT_CARDS, true, createSeededRng(42));
    const reversedCount = shuffled.filter((entry) => entry.isReversed).length;
    const uprightCount = shuffled.filter((entry) => !entry.isReversed).length;

    expect(reversedCount).toBeGreaterThan(0);
    expect(uprightCount).toBeGreaterThan(0);
    expect(reversedCount + uprightCount).toBe(78);
  });
});

describe('ritual state machine', () => {
  it('starts in idle with 78 cards and zero drawn cards', () => {
    const state = createRitualState('three_card_timeline');
    expect(state.phase).toBe('idle');
    expect(state.deck).toHaveLength(78);
    expect(state.drawnCards).toHaveLength(0);
    expect(state.cutIndex).toBeNull();
    expect(state.shuffleCount).toBe(0);
  });

  it.each<[SpreadId, number]>([
    ['daily_one', 1],
    ['three_card_timeline', 3],
    ['five_card_decision', 5],
    ['celtic_cross', 10],
  ])('completes full ritual lifecycle for %s (%i cards)', (spreadId, expectedCount) => {
    const rng = createSeededRng(1337);
    let state = createRitualState(spreadId, { allowReversed: true });

    state = startShuffle(state, ALL_TAROT_CARDS, rng);
    expect(state.phase).toBe('shuffling');
    expect(state.shuffleCount).toBe(1);

    state = proceedToCut(state);
    expect(state.phase).toBe('cutting');

    const preCutIds = state.deck.map((entry) => entry.card.id);
    state = cutDeck(state, 0.4);
    expect(state.phase).toBe('fanning');
    expect(state.cutIndex).toBe(Math.round(78 * 0.4));
    expect(state.deck).toHaveLength(78);
    expect(new Set(state.deck.map((e) => e.card.id)).size).toBe(78);
    expect(state.deck[0]?.card.id).toBe(preCutIds[state.cutIndex ?? 0]);

    for (let i = 0; i < expectedCount; i += 1) {
      expect(state.phase).toBe('fanning');
      state = pickCard(state, i * 2);
      expect(state.drawnCards).toHaveLength(i + 1);
      expect(state.drawnCards[i]?.position.index).toBe(i);
      expect(state.drawnCards[i]?.isRevealed).toBe(false);
      expect(state.deck).toHaveLength(78 - (i + 1));
    }

    expect(state.phase).toBe('revealing');
    const drawnIds = state.drawnCards.map((entry) => entry.card.id);
    expect(new Set(drawnIds).size).toBe(expectedCount);

    for (let i = 0; i < expectedCount - 1; i += 1) {
      state = revealCard(state, i);
      expect(state.drawnCards[i]?.isRevealed).toBe(true);
      expect(state.phase).toBe('revealing');
    }

    state = revealCard(state, expectedCount - 1);
    expect(state.phase).toBe('complete');
    expect(state.drawnCards.every((entry) => entry.isRevealed)).toBe(true);
  });

  it('supports revealAllCards during revealing phase', () => {
    const rng = createSeededRng(99);
    let state = createRitualState('three_card_guidance', { allowReversed: false });
    state = startShuffle(state, ALL_TAROT_CARDS, rng);
    state = proceedToCut(state);
    state = cutDeck(state, 0.5);
    state = pickCard(state, 0);
    state = pickCard(state, 0);
    state = pickCard(state, 0);

    expect(state.phase).toBe('revealing');
    state = revealAllCards(state);
    expect(state.phase).toBe('complete');
    expect(state.drawnCards.every((c) => c.isRevealed && !c.isReversed)).toBe(true);
  });

  it('enforces valid phase transitions and rejects invalid ones', () => {
    const invalidPairs: Array<[RitualPhase, RitualPhase]> = [
      ['idle', 'cutting'],
      ['idle', 'fanning'],
      ['idle', 'revealing'],
      ['idle', 'complete'],
      ['shuffling', 'fanning'],
      ['shuffling', 'complete'],
      ['cutting', 'revealing'],
      ['cutting', 'complete'],
      ['fanning', 'complete'],
      ['revealing', 'fanning'],
      ['complete', 'fanning'],
    ];

    for (const [from, to] of invalidPairs) {
      expect(isValidRitualTransition(from, to)).toBe(false);
    }

    const idle = createRitualState('daily_one');
    expect(() => proceedToCut(idle)).toThrow(InvalidRitualTransitionError);
    expect(() => cutDeck(idle, 0.5)).toThrow(InvalidRitualTransitionError);
    expect(() => pickCard(idle, 0)).toThrow(InvalidRitualTransitionError);
    expect(() => revealCard(idle, 0)).toThrow(InvalidRitualTransitionError);
    expect(() => revealAllCards(idle)).toThrow(InvalidRitualTransitionError);
    expect(() => transitionRitualPhase(idle, 'complete')).toThrow(InvalidRitualTransitionError);
  });

  it('rejects out-of-bounds deck and slot indices', () => {
    let state = createRitualState('daily_one');
    state = startShuffle(state, ALL_TAROT_CARDS, createSeededRng(7));
    state = proceedToCut(state);
    state = cutDeck(state, 0.5);

    expect(() => pickCard(state, -1)).toThrow(RangeError);
    expect(() => pickCard(state, 78)).toThrow(RangeError);

    state = pickCard(state, 10);
    expect(state.phase).toBe('revealing');
    expect(() => revealCard(state, -1)).toThrow(RangeError);
    expect(() => revealCard(state, 1)).toThrow(RangeError);
  });

  it('resets cleanly back to idle', () => {
    let state = createRitualState('five_card_decision', { allowReversed: true });
    state = startShuffle(state, ALL_TAROT_CARDS, createSeededRng(12));
    state = proceedToCut(state);
    state = cutDeck(state, 0.35);
    state = pickCard(state, 0);

    const reset = resetRitual(state, 'daily_one', false);
    expect(reset.phase).toBe('idle');
    expect(reset.spread.id).toBe('daily_one');
    expect(reset.allowReversed).toBe(false);
    expect(reset.deck).toHaveLength(78);
    expect(reset.drawnCards).toHaveLength(0);
    expect(reset.cutIndex).toBeNull();
    expect(reset.shuffleCount).toBe(0);
  });
});
