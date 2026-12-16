import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { useEffect, useRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { mockSound } = vi.hoisted(() => {
  const sfxChan = { volume: 1 };
  const bgmChan = { volume: 1 };
  return {
    mockSound: {
      add: vi.fn(),
      exists: vi.fn(() => false),
      play: vi.fn(),
      stop: vi.fn(),
      muteAll: vi.fn(),
      unmuteAll: vi.fn(),
      pauseAll: vi.fn(),
      resumeAll: vi.fn(),
      channel: vi.fn((name: string) => (name === 'bgm' ? bgmChan : sfxChan)),
      context: {
        audioContext: {
          state: 'running',
          resume: vi.fn().mockResolvedValue(undefined),
        },
      },
    },
  };
});

vi.mock('@pixi/sound', () => ({
  sound: mockSound,
}));

import { ALL_TAROT_CARDS } from '@domain/tarot/cards';
import {
  createRitualState,
  cutDeck,
  pickCard,
  proceedToCut,
  resetRitual,
  revealAllCards,
  revealCard,
  startShuffle,
  type RitualState,
} from '@domain/tarot/ritual';
import { getSpreadById } from '@domain/tarot/spreads';
import type { TarotTableController } from '@game/TarotTableScene';
import { AudioManager } from '@services/audio/AudioManager';
import { InMemoryGuestStore } from '@services/storage/guestStore';
import type { PixiTableCanvasProps } from '@ui/components/PixiTableCanvas';

interface HarnessControl {
  pickAllCards: () => void;
  getController: () => TarotTableController | null;
}

const tableHarness: HarnessControl = {
  pickAllCards: () => {},
  getController: () => null,
};

vi.mock('@ui/components/PixiTableCanvas', () => ({
  PixiTableCanvas: function MockPixiTableCanvas(props: PixiTableCanvasProps) {
    const propsRef = useRef(props);
    propsRef.current = props;

    const stateRef = useRef<RitualState>(
      createRitualState(props.spreadId ?? 'three_card_timeline', {
        allowReversed: props.allowReversed ?? true,
      }),
    );

    useEffect(() => {
      const controller: TarotTableController = {
        mount: async () => {},
        destroy: () => {},
        startNewReading: (options) => {
          stateRef.current = resetRitual(
            stateRef.current,
            options?.spreadId ?? propsRef.current.spreadId,
            options?.allowReversed ?? propsRef.current.allowReversed,
          );
          propsRef.current.onRitualPhaseChange?.(stateRef.current.phase, stateRef.current);
        },
        setSpread: (spreadId) => {
          const spread = getSpreadById(spreadId);
          if (!spread) return;
          stateRef.current = resetRitual(stateRef.current, spread, stateRef.current.allowReversed);
          propsRef.current.onRitualPhaseChange?.(stateRef.current.phase, stateRef.current);
        },
        setLocale: () => {},
        setAllowReversed: (allowReversed) => {
          stateRef.current = { ...stateRef.current, allowReversed };
        },
        setCardBack: () => {},
        setTablecloth: () => {},
        setCosmetics: () => {},
        setCallbacks: () => {},
        triggerShuffle: () => {
          stateRef.current = startShuffle(stateRef.current, ALL_TAROT_CARDS, () => 0.25);
          propsRef.current.onSfx?.('sfx_shuffle');
          propsRef.current.onRitualPhaseChange?.(stateRef.current.phase, stateRef.current);
        },
        proceedToCut: () => {
          stateRef.current = proceedToCut(stateRef.current);
          propsRef.current.onRitualPhaseChange?.(stateRef.current.phase, stateRef.current);
        },
        performCut: (cutRatio = 0.5) => {
          propsRef.current.onSfx?.('sfx_cut');
          stateRef.current = cutDeck(stateRef.current, cutRatio);
          propsRef.current.onRitualPhaseChange?.(stateRef.current.phase, stateRef.current);
        },
        revealNextCard: () => {
          const nextIdx = stateRef.current.drawnCards.findIndex((c) => !c.isRevealed);
          if (nextIdx < 0) return;
          stateRef.current = revealCard(stateRef.current, nextIdx);
          propsRef.current.onSfx?.('sfx_card_flip');
          const flipped = stateRef.current.drawnCards[nextIdx]!;
          propsRef.current.onCardFlipped?.(flipped, nextIdx);
          if (stateRef.current.phase === 'complete') {
            propsRef.current.onSfx?.('sfx_reading_complete');
            propsRef.current.onRitualPhaseChange?.('complete', stateRef.current);
          }
        },
        revealAllCards: () => {
          stateRef.current = revealAllCards(stateRef.current);
          propsRef.current.onSfx?.('sfx_card_flip');
          propsRef.current.onRitualPhaseChange?.('complete', stateRef.current);
          stateRef.current.drawnCards.forEach((entry, idx) => {
            propsRef.current.onCardFlipped?.(entry, idx);
          });
          propsRef.current.onSfx?.('sfx_reading_complete');
        },
        getState: () => stateRef.current,
      };

      tableHarness.getController = () => controller;
      tableHarness.pickAllCards = () => {
        while (stateRef.current.phase === 'fanning') {
          stateRef.current = pickCard(stateRef.current, 0);
          const idx = stateRef.current.drawnCards.length - 1;
          const drawn = stateRef.current.drawnCards[idx]!;
          const remaining = Math.max(
            0,
            stateRef.current.spread.cardCount - stateRef.current.drawnCards.length,
          );
          propsRef.current.onSfx?.('sfx_card_pick');
          propsRef.current.onCardPicked?.(drawn, idx, remaining);
        }
        propsRef.current.onRitualPhaseChange?.(stateRef.current.phase, stateRef.current);
      };

      propsRef.current.onReady?.(controller);
      propsRef.current.onRitualPhaseChange?.(stateRef.current.phase, stateRef.current);
    }, []);

    useEffect(() => {
      if (props.spreadId && stateRef.current.phase === 'idle') {
        const spread = getSpreadById(props.spreadId);
        if (spread && spread.id !== stateRef.current.spread.id) {
          stateRef.current = resetRitual(
            stateRef.current,
            spread,
            props.allowReversed ?? stateRef.current.allowReversed,
          );
        }
      }
    }, [props.spreadId, props.allowReversed]);

    return <div data-testid="pixi-table-canvas" />;
  },
}));

import { FreeReadingView } from '@ui/views/FreeReadingView';

describe('FreeReadingView', () => {
  let store: InMemoryGuestStore;
  let audio: AudioManager;

  beforeEach(() => {
    vi.clearAllMocks();
    store = new InMemoryGuestStore();
    audio = new AudioManager({ storage: null });
  });

  afterEach(() => {
    audio.dispose();
  });

  it('orchestrates setup -> ritual -> completion, persists reading, unlocks compendium, and updates notes', async () => {
    const playSfxSpy = vi.spyOn(audio, 'playSfx');

    render(<FreeReadingView repository={store} locale="en" audio={audio} />);

    // 1. Setup drawer is visible in idle phase
    expect(screen.getByTestId('reading-setup-drawer')).toBeInTheDocument();

    // Select 3-card Guidance spread and Career topic
    fireEvent.click(screen.getByRole('button', { name: /three-card guidance/i }));
    fireEvent.click(screen.getByRole('button', { name: /career & craft/i }));

    // Enter a question with HTML-like characters to confirm plain-text safety
    const questionInput = screen.getByLabelText(/your question or intention/i);
    fireEvent.change(questionInput, {
      target: { value: 'Should I launch <script>alert(1)</script> this craft?' },
    });

    // Toggle Reversed off then back on (to verify toggle works)
    const reversedToggle = screen.getByRole('checkbox', { name: /include reversed cards/i });
    expect(reversedToggle).toBeChecked();
    fireEvent.click(reversedToggle);
    expect(reversedToggle).not.toBeChecked();
    fireEvent.click(reversedToggle);
    expect(reversedToggle).toBeChecked();

    // 2. Begin ritual: Shuffle -> Cut -> Fan/Pick -> Reveal All
    fireEvent.click(screen.getAllByRole('button', { name: /shuffle deck/i })[0]!);
    expect(screen.getByTestId('ritual-phase-prompt')).toHaveTextContent(/shuffling/i);
    expect(playSfxSpy).toHaveBeenCalledWith('sfx_shuffle');

    fireEvent.click(screen.getByRole('button', { name: /proceed to cut/i }));
    expect(screen.getByTestId('ritual-phase-prompt')).toHaveTextContent(/cut/i);

    fireEvent.click(screen.getByRole('button', { name: /cut the deck/i }));
    expect(playSfxSpy).toHaveBeenCalledWith('sfx_cut');
    expect(screen.getByTestId('ritual-phase-prompt')).toHaveTextContent(/cards left to draw: 3/i);

    // Pick all 3 cards from the fan
    act(() => {
      tableHarness.pickAllCards();
    });
    expect(playSfxSpy).toHaveBeenCalledWith('sfx_card_pick');
    expect(screen.getByTestId('ritual-phase-prompt')).toHaveTextContent(/face-down card/i);

    // Reveal all cards -> completes reading and triggers auto-save + compendium unlock
    fireEvent.click(screen.getByRole('button', { name: /reveal all/i }));
    expect(playSfxSpy).toHaveBeenCalledWith('sfx_card_flip');
    expect(playSfxSpy).toHaveBeenCalledWith('sfx_reading_complete');

    await waitFor(async () => {
      const readings = await store.listReadings();
      expect(readings).toHaveLength(1);
    });

    const savedReadings = await store.listReadings();
    expect(savedReadings).toHaveLength(1);
    const saved = savedReadings[0]!;
    expect(saved.spreadId).toBe('three_card_guidance');
    expect(saved.topic).toBe('career');
    expect(saved.drawnCards).toHaveLength(3);
    expect(saved.interpretationSummary.length).toBeGreaterThan(20);

    // Compendium entries unlocked and draw counts incremented
    const compendium = await store.listCompendium();
    expect(compendium).toHaveLength(3);
    for (const drawn of saved.drawnCards) {
      const entry = compendium.find((item) => item.cardId === drawn.cardId);
      expect(entry).toBeDefined();
      if (drawn.isReversed) {
        expect(entry?.timesDrawnReversed).toBe(1);
        expect(entry?.timesDrawnUpright).toBe(0);
      } else {
        expect(entry?.timesDrawnUpright).toBe(1);
        expect(entry?.timesDrawnReversed).toBe(0);
      }
    }

    // 3. Result Drawer opens with plain-text question, elemental bars, and personal notes
    const drawer = await screen.findByTestId('reading-result-drawer');
    expect(drawer).toBeInTheDocument();
    expect(drawer).toHaveTextContent('Should I launch <script>alert(1)</script> this craft?');
    expect(drawer.querySelector('script')).toBeNull();
    expect(screen.getByText(/elemental balance/i)).toBeInTheDocument();
    expect(screen.getByTestId('ai-synthesis-section')).toBeInTheDocument();

    // Edit personal notes and Save to Journal -> updates existing record without duplicating
    const notesBox = screen.getByLabelText(/personal reflection notes/i);
    fireEvent.change(notesBox, { target: { value: 'Strong confirmation to pace the launch.' } });
    fireEvent.click(screen.getByRole('button', { name: /save to journal/i }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /saved to journal/i })).toBeInTheDocument();
    });

    const updatedReadings = await store.listReadings();
    expect(updatedReadings).toHaveLength(1);
    expect(updatedReadings[0]?.id).toBe(saved.id);
    expect(updatedReadings[0]?.userNotes).toBe('Strong confirmation to pace the launch.');

    // Compendium counts were NOT double-incremented
    const compendiumAfterSave = await store.listCompendium();
    const totalDraws = compendiumAfterSave.reduce(
      (sum, item) => sum + item.timesDrawnUpright + item.timesDrawnReversed,
      0,
    );
    expect(totalDraws).toBe(3);

    // 4. New Reading resets back to idle and re-opens setup
    fireEvent.click(within(drawer).getByRole('button', { name: /new reading/i }));
    expect(screen.queryByTestId('reading-result-drawer')).not.toBeInTheDocument();
    expect(screen.getByTestId('reading-setup-drawer')).toBeInTheDocument();
  });
});
