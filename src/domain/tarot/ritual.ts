import { ALL_TAROT_CARDS } from './cards';
import { getSpreadById } from './spreads';
import type { SpreadDefinition, SpreadId, SpreadPosition, TarotCard } from './types';

export type RitualPhase = 'idle' | 'shuffling' | 'cutting' | 'fanning' | 'revealing' | 'complete';

export interface ShuffledCard {
  readonly card: TarotCard;
  readonly isReversed: boolean;
}

export interface RitualDrawnCard {
  readonly card: TarotCard;
  readonly isReversed: boolean;
  readonly position: SpreadPosition;
  readonly isRevealed: boolean;
}

export interface RitualState {
  readonly phase: RitualPhase;
  readonly spread: SpreadDefinition;
  readonly allowReversed: boolean;
  readonly deck: readonly ShuffledCard[];
  readonly cutIndex: number | null;
  readonly drawnCards: readonly RitualDrawnCard[];
  readonly shuffleCount: number;
}

export type RandomFloatFn = () => number;

export interface CreateRitualOptions {
  readonly allowReversed?: boolean;
  readonly cards?: readonly TarotCard[];
}

export const VALID_RITUAL_TRANSITIONS: Readonly<Record<RitualPhase, readonly RitualPhase[]>> = {
  idle: ['idle', 'shuffling'],
  shuffling: ['idle', 'shuffling', 'cutting'],
  cutting: ['idle', 'shuffling', 'fanning'],
  fanning: ['idle', 'revealing'],
  revealing: ['idle', 'complete'],
  complete: ['idle', 'shuffling'],
};

export class InvalidRitualTransitionError extends Error {
  readonly from: RitualPhase;
  readonly to: RitualPhase;

  constructor(from: RitualPhase, to: RitualPhase, detail?: string) {
    const suffix = detail ? `: ${detail}` : '';
    super(`Invalid ritual phase transition from "${from}" to "${to}"${suffix}`);
    this.name = 'InvalidRitualTransitionError';
    this.from = from;
    this.to = to;
  }
}

function getCryptoApi(): Crypto {
  const cryptoApi = globalThis.crypto;
  if (!cryptoApi || typeof cryptoApi.getRandomValues !== 'function') {
    throw new Error(
      'Secure RNG unavailable: crypto.getRandomValues is required for deck shuffling.',
    );
  }
  return cryptoApi;
}

function cryptoRandomUint32(): number {
  const buffer = new Uint32Array(1);
  getCryptoApi().getRandomValues(buffer);
  return buffer[0] ?? 0;
}

function cryptoRandomInt(maxExclusive: number): number {
  if (maxExclusive <= 1) {
    return 0;
  }
  const uint32Range = 0x1_0000_0000;
  const maxValid = Math.floor(uint32Range / maxExclusive) * maxExclusive;

  let value = cryptoRandomUint32();
  while (value >= maxValid) {
    value = cryptoRandomUint32();
  }
  return value % maxExclusive;
}

function resolveRandomInt(maxExclusive: number, rng?: RandomFloatFn): number {
  if (maxExclusive <= 1) {
    return 0;
  }
  if (!rng) {
    return cryptoRandomInt(maxExclusive);
  }
  const sample = rng();
  if (!Number.isFinite(sample)) {
    return 0;
  }
  const clamped = Math.min(0.999999999999, Math.max(0, sample));
  return Math.floor(clamped * maxExclusive);
}

function resolveRandomReversed(allowReversed: boolean, rng?: RandomFloatFn): boolean {
  if (!allowReversed) {
    return false;
  }
  if (!rng) {
    return (cryptoRandomUint32() & 1) === 1;
  }
  return rng() < 0.5;
}

/**
 * Shuffle a tarot deck using Fisher-Yates backed by `crypto.getRandomValues`
 * (or an injected deterministic float RNG in tests).
 */
export function shuffleDeck(
  cards: readonly TarotCard[] = ALL_TAROT_CARDS,
  allowReversed = true,
  rng?: RandomFloatFn,
): ShuffledCard[] {
  const pool = [...cards];

  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = resolveRandomInt(i + 1, rng);
    const current = pool[i];
    const target = pool[j];
    if (current && target) {
      pool[i] = target;
      pool[j] = current;
    }
  }

  return pool.map((card) => ({
    card,
    isReversed: resolveRandomReversed(allowReversed, rng),
  }));
}

export function isValidRitualTransition(from: RitualPhase, to: RitualPhase): boolean {
  return VALID_RITUAL_TRANSITIONS[from].includes(to);
}

function assertTransition(from: RitualPhase, to: RitualPhase, detail?: string): void {
  if (!isValidRitualTransition(from, to)) {
    throw new InvalidRitualTransitionError(from, to, detail);
  }
}

export function resolveSpreadOrThrow(spreadOrId: SpreadDefinition | SpreadId): SpreadDefinition {
  if (typeof spreadOrId !== 'string') {
    return spreadOrId;
  }
  const found = getSpreadById(spreadOrId);
  if (!found) {
    throw new Error(`Unknown spread id: "${spreadOrId}"`);
  }
  return found;
}

export function createRitualState(
  spreadOrId: SpreadDefinition | SpreadId,
  options: CreateRitualOptions = {},
): RitualState {
  const spread = resolveSpreadOrThrow(spreadOrId);
  const allowReversed = options.allowReversed ?? true;
  const sourceCards = options.cards ?? ALL_TAROT_CARDS;

  return {
    phase: 'idle',
    spread,
    allowReversed,
    deck: sourceCards.map((card) => ({ card, isReversed: false })),
    cutIndex: null,
    drawnCards: [],
    shuffleCount: 0,
  };
}

export function transitionRitualPhase(state: RitualState, nextPhase: RitualPhase): RitualState {
  assertTransition(state.phase, nextPhase);
  if (nextPhase === 'idle') {
    return resetRitual(state);
  }
  return {
    ...state,
    phase: nextPhase,
  };
}

export function startShuffle(
  state: RitualState,
  cards: readonly TarotCard[] = ALL_TAROT_CARDS,
  rng?: RandomFloatFn,
): RitualState {
  assertTransition(state.phase, 'shuffling');
  const shuffled = shuffleDeck(cards, state.allowReversed, rng);
  return {
    ...state,
    phase: 'shuffling',
    deck: shuffled,
    cutIndex: null,
    drawnCards: [],
    shuffleCount: state.phase === 'complete' ? 1 : state.shuffleCount + 1,
  };
}

export function proceedToCut(state: RitualState): RitualState {
  assertTransition(state.phase, 'cutting');
  return {
    ...state,
    phase: 'cutting',
  };
}

/**
 * Split the deck at a ratio in (0, 1) (default 0.5) and recombine top and bottom halves,
 * advancing from `'cutting'` to `'fanning'`.
 */
export function cutDeck(state: RitualState, cutRatio = 0.5): RitualState {
  assertTransition(state.phase, 'fanning', 'cutDeck requires phase "cutting"');

  const length = state.deck.length;
  if (length < 2) {
    return {
      ...state,
      phase: 'fanning',
      cutIndex: 0,
    };
  }

  const normalizedRatio = Number.isFinite(cutRatio)
    ? Math.min(0.85, Math.max(0.15, cutRatio))
    : 0.5;
  const rawIndex = Math.round(length * normalizedRatio);
  const cutIndex = Math.min(length - 1, Math.max(1, rawIndex));
  const rotatedDeck = [...state.deck.slice(cutIndex), ...state.deck.slice(0, cutIndex)];

  return {
    ...state,
    phase: 'fanning',
    deck: rotatedDeck,
    cutIndex,
  };
}

/**
 * Pick a card from the fanned deck into the next open spread slot.
 * Automatically transitions to `'revealing'` when all spread positions are filled.
 */
export function pickCard(state: RitualState, deckIndex: number): RitualState {
  if (state.phase !== 'fanning') {
    throw new InvalidRitualTransitionError(
      state.phase,
      'revealing',
      'pickCard is only allowed during phase "fanning"',
    );
  }
  if (state.drawnCards.length >= state.spread.cardCount) {
    throw new Error('All spread slots are already filled.');
  }
  if (!Number.isInteger(deckIndex) || deckIndex < 0 || deckIndex >= state.deck.length) {
    throw new RangeError(`Deck index ${deckIndex} is out of bounds (0..${state.deck.length - 1}).`);
  }

  const chosen = state.deck[deckIndex];
  const nextPosition = state.spread.positions[state.drawnCards.length];
  if (!chosen || !nextPosition) {
    throw new Error('Invalid deck entry or spread position during pickCard.');
  }

  const nextDeck = [...state.deck.slice(0, deckIndex), ...state.deck.slice(deckIndex + 1)];
  const nextDrawn: RitualDrawnCard[] = [
    ...state.drawnCards,
    {
      card: chosen.card,
      isReversed: state.allowReversed ? chosen.isReversed : false,
      position: nextPosition,
      isRevealed: false,
    },
  ];

  const allPicked = nextDrawn.length >= state.spread.cardCount;
  return {
    ...state,
    phase: allPicked ? 'revealing' : 'fanning',
    deck: nextDeck,
    drawnCards: nextDrawn,
  };
}

/**
 * Reveal a placed card in the spread. Automatically transitions to `'complete'`
 * once every drawn card has been revealed.
 */
export function revealCard(state: RitualState, slotIndex: number): RitualState {
  if (state.phase !== 'revealing' && state.phase !== 'complete') {
    throw new InvalidRitualTransitionError(
      state.phase,
      'complete',
      'revealCard requires phase "revealing"',
    );
  }
  if (!Number.isInteger(slotIndex) || slotIndex < 0 || slotIndex >= state.drawnCards.length) {
    throw new RangeError(
      `Slot index ${slotIndex} is out of bounds (0..${state.drawnCards.length - 1}).`,
    );
  }

  const target = state.drawnCards[slotIndex];
  if (!target) {
    throw new Error(`Missing drawn card at slot index ${slotIndex}.`);
  }
  if (target.isRevealed) {
    return state;
  }

  const nextDrawn = state.drawnCards.map((entry, idx) =>
    idx === slotIndex ? { ...entry, isRevealed: true } : entry,
  );
  const allRevealed = nextDrawn.every((entry) => entry.isRevealed);

  return {
    ...state,
    phase: allRevealed ? 'complete' : 'revealing',
    drawnCards: nextDrawn,
  };
}

export function revealAllCards(state: RitualState): RitualState {
  if (state.phase !== 'revealing' && state.phase !== 'complete') {
    throw new InvalidRitualTransitionError(
      state.phase,
      'complete',
      'revealAllCards requires phase "revealing"',
    );
  }

  const nextDrawn = state.drawnCards.map((entry) =>
    entry.isRevealed ? entry : { ...entry, isRevealed: true },
  );

  return {
    ...state,
    phase: 'complete',
    drawnCards: nextDrawn,
  };
}

export function resetRitual(
  state: RitualState,
  nextSpread?: SpreadDefinition | SpreadId,
  nextAllowReversed?: boolean,
): RitualState {
  const spread = nextSpread ? resolveSpreadOrThrow(nextSpread) : state.spread;
  const allowReversed = nextAllowReversed ?? state.allowReversed;

  return {
    phase: 'idle',
    spread,
    allowReversed,
    deck: ALL_TAROT_CARDS.map((card) => ({ card, isReversed: false })),
    cutIndex: null,
    drawnCards: [],
    shuffleCount: 0,
  };
}
