import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useEffect, useRef, useState } from 'react';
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

import { createDefaultProfile, type UserProfileState } from '@domain/persistence/types';
import { PROLOGUE_CHAPTER_ID } from '@domain/story/chapters/prologueClient';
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
import type { Locale } from '@domain/tarot/types';
import type { TarotTableController } from '@game/TarotTableScene';
import { AudioManager } from '@services/audio/AudioManager';
import { InMemoryGuestStore } from '@services/storage/guestStore';
import type { PixiTableCanvasProps } from '@ui/components/PixiTableCanvas';
import { StoryModeView } from '@ui/views/StoryModeView';

interface HarnessControl {
  pickAllCards: () => void;
}

const tableHarness: HarnessControl = {
  pickAllCards: () => {},
};

vi.mock('@ui/components/PixiTableCanvas', () => ({
  PixiTableCanvas: function MockPixiTableCanvas(props: PixiTableCanvasProps) {
    const propsRef = useRef(props);
    propsRef.current = props;

    const stateRef = useRef<RitualState>(
      createRitualState(props.spreadId ?? 'three_card_guidance', {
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
          stateRef.current = startShuffle(stateRef.current, ALL_TAROT_CARDS, () => 0.15);
          propsRef.current.onRitualPhaseChange?.(stateRef.current.phase, stateRef.current);
        },
        proceedToCut: () => {
          stateRef.current = proceedToCut(stateRef.current);
          propsRef.current.onRitualPhaseChange?.(stateRef.current.phase, stateRef.current);
        },
        performCut: (cutRatio = 0.5) => {
          stateRef.current = cutDeck(stateRef.current, cutRatio);
          propsRef.current.onRitualPhaseChange?.(stateRef.current.phase, stateRef.current);
        },
        revealNextCard: () => {
          const nextIdx = stateRef.current.drawnCards.findIndex((c) => !c.isRevealed);
          if (nextIdx < 0) return;
          stateRef.current = revealCard(stateRef.current, nextIdx);
          const flipped = stateRef.current.drawnCards[nextIdx]!;
          propsRef.current.onCardFlipped?.(flipped, nextIdx);
          if (stateRef.current.phase === 'complete') {
            propsRef.current.onRitualPhaseChange?.('complete', stateRef.current);
          }
        },
        revealAllCards: () => {
          stateRef.current = revealAllCards(stateRef.current);
          propsRef.current.onRitualPhaseChange?.('complete', stateRef.current);
        },
        getState: () => stateRef.current,
      };

      tableHarness.pickAllCards = () => {
        while (stateRef.current.phase === 'fanning') {
          stateRef.current = pickCard(stateRef.current, 0);
          const idx = stateRef.current.drawnCards.length - 1;
          const drawn = stateRef.current.drawnCards[idx]!;
          const remaining = Math.max(
            0,
            stateRef.current.spread.cardCount - stateRef.current.drawnCards.length,
          );
          propsRef.current.onCardPicked?.(drawn, idx, remaining);
        }
        propsRef.current.onRitualPhaseChange?.(stateRef.current.phase, stateRef.current);
      };

      propsRef.current.onReady?.(controller);
      propsRef.current.onRitualPhaseChange?.(stateRef.current.phase, stateRef.current);
    }, []);

    return <div data-testid="pixi-table-canvas" />;
  },
}));

describe('StoryModeView', () => {
  let store: InMemoryGuestStore;
  let audio: AudioManager;

  beforeEach(() => {
    vi.clearAllMocks();
    store = new InMemoryGuestStore();
    audio = new AudioManager();
  });

  afterEach(() => {
    cleanup();
  });

  function Harness({
    initialProfile,
    locale = 'en',
  }: {
    initialProfile: UserProfileState;
    locale?: Locale;
  }) {
    const [profile, setProfile] = useState<UserProfileState>(initialProfile);
    return (
      <div>
        <span data-testid="harness-rp">{profile.reputationPoints} RP</span>
        <StoryModeView
          repository={store}
          locale={locale}
          profile={profile}
          audio={audio}
          onProfileUpdate={setProfile}
        />
      </div>
    );
  }

  async function completeThreeCardStoryReading() {
    fireEvent.click(screen.getByTestId('story-shuffle-btn'));
    fireEvent.click(screen.getByRole('button', { name: /proceed to cut/i }));
    fireEvent.click(screen.getByRole('button', { name: /cut the deck/i }));

    act(() => {
      tableHarness.pickAllCards();
    });

    fireEvent.click(screen.getByRole('button', { name: /reveal all/i }));

    await waitFor(() => {
      expect(screen.getByTestId('story-deliver-reading-btn')).not.toBeDisabled();
    });
    fireEvent.click(screen.getByTestId('story-deliver-reading-btn'));
  }

  it('plays through Prologue, persists mode="story" reading + story_progress, awards RP once, and prevents RP farming on replay', async () => {
    const initialProfile = createDefaultProfile('2026-02-01T00:00:00.000Z');
    await store.saveProfile(initialProfile);

    render(<Harness initialProfile={initialProfile} />);

    expect(await screen.findByTestId('story-mode-view')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /the watchmaker's crossroads/i }),
    ).toBeInTheDocument();
    expect(screen.getByTestId('story-trust-score')).toHaveTextContent('50 / 100');

    // Typewriter reveal can be skipped immediately
    fireEvent.click(screen.getByTestId('story-skip-typewriter-btn'));
    expect(screen.getByTestId('story-dialogue-text').textContent).toContain('Brass Quarter');

    // Advance opening dialogue beats -> Tarot Reading node
    fireEvent.click(screen.getByTestId('story-continue-btn'));
    fireEvent.click(screen.getByTestId('story-continue-btn'));

    expect(await screen.findByTestId('story-reading-panel')).toBeInTheDocument();
    expect(screen.getByTestId('pixi-table-canvas')).toBeInTheDocument();

    await completeThreeCardStoryReading();

    // Verify reading persisted with mode: 'story' & compendium unlocked
    const savedReadings = await store.listReadings();
    expect(savedReadings).toHaveLength(1);
    expect(savedReadings[0]?.mode).toBe('story');
    expect(savedReadings[0]?.drawnCards).toHaveLength(3);
    const compendium = await store.listCompendium();
    expect(compendium).toHaveLength(3);

    // Beat 1 choice screen shows drawn card tags & tone options
    expect(screen.getByTestId('story-choice-panel')).toBeInTheDocument();
    expect(screen.getByTestId('story-drawn-card-tags')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('story-choice-choice_1_direct'));
    expect(screen.getByTestId('story-npc-reply-panel')).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('story-continue-btn'));

    // Beat 2 dialogue -> Beat 2 choice -> Clarity ending (+40 RP)
    fireEvent.click(screen.getByTestId('story-continue-btn'));
    fireEvent.click(screen.getByTestId('story-choice-choice_2_direct'));
    fireEvent.click(screen.getByTestId('story-continue-btn'));

    expect(await screen.findByTestId('story-ending-panel')).toBeInTheDocument();
    expect(screen.getByTestId('story-ending-reputation')).toHaveTextContent('+40 RP');

    await waitFor(() => {
      expect(screen.getByTestId('harness-rp')).toHaveTextContent('40 RP');
    });

    const progressRecords = await store.listStoryProgress();
    expect(progressRecords).toHaveLength(1);
    expect(progressRecords[0]?.chapterId).toBe(PROLOGUE_CHAPTER_ID);
    expect(progressRecords[0]?.endingId).toBe('clarity');
    expect(progressRecords[0]?.completedAt).not.toBeNull();

    // Replay for alternate ending -> 0 RP awarded (idempotent)
    fireEvent.click(screen.getByTestId('story-replay-btn'));
    expect(screen.getByTestId('story-previously-completed-badge')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('story-continue-btn'));
    fireEvent.click(screen.getByTestId('story-continue-btn'));
    await completeThreeCardStoryReading();

    fireEvent.click(screen.getByTestId('story-choice-choice_1_encouraging'));
    fireEvent.click(screen.getByTestId('story-continue-btn'));
    fireEvent.click(screen.getByTestId('story-continue-btn'));
    fireEvent.click(screen.getByTestId('story-choice-choice_2_encouraging'));
    fireEvent.click(screen.getByTestId('story-continue-btn'));

    expect(await screen.findByTestId('story-ending-panel')).toBeInTheDocument();
    expect(screen.getByTestId('story-ending-reputation')).toHaveTextContent('+0 RP');
    expect(screen.getByTestId('story-reward-status-note')).toHaveTextContent(
      /first-completion bonus claimed/i,
    );
    expect(screen.getByTestId('harness-rp')).toHaveTextContent('40 RP');
  });

  it('renders localized Vietnamese copy cleanly when locale is "vi"', async () => {
    const initialProfile = createDefaultProfile('2026-02-01T00:00:00.000Z');
    render(<Harness initialProfile={initialProfile} locale="vi" />);

    expect(await screen.findByTestId('story-mode-view')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /ngã rẽ người thợ đồng hồ/i })).toBeInTheDocument();
    expect(screen.getByText(/độ tin cậy khách hàng/i)).toBeInTheDocument();
  });
});
