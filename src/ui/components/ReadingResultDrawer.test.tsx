import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ALL_TAROT_CARDS } from '@domain/tarot/cards';
import { interpretReading } from '@domain/tarot/interpreter';
import type { RitualDrawnCard } from '@domain/tarot/ritual';
import { getSpreadById } from '@domain/tarot/spreads';
import { ReadingResultDrawer } from '@ui/components/ReadingResultDrawer';

function buildFixture() {
  const spread = getSpreadById('daily_one')!;
  const drawnCards: RitualDrawnCard[] = [
    {
      card: ALL_TAROT_CARDS[0]!,
      position: spread.positions[0]!,
      isReversed: false,
      isRevealed: true,
    },
  ];
  const interpretation = interpretReading({
    spread,
    drawnCards,
    topic: 'general',
    locale: 'en',
    question: 'What is my next step?',
  });
  return { drawnCards, interpretation };
}

describe('ReadingResultDrawer AI Deep Synthesis UI', () => {
  it('renders Guest prompt when unauthenticated while keeping rule-based reading visible', () => {
    const { drawnCards, interpretation } = buildFixture();

    render(
      <ReadingResultDrawer
        isOpen
        locale="en"
        topic="general"
        drawnCards={drawnCards}
        interpretation={interpretation}
        selectedCardIndex={0}
        onSelectCard={vi.fn()}
        onClose={vi.fn()}
        notes=""
        onNotesChange={vi.fn()}
        onSaveToJournal={vi.fn()}
        onNewReading={vi.fn()}
        isAuthenticated={false}
      />,
    );

    expect(screen.getByText(interpretation.overallSummary)).toBeInTheDocument();
    expect(screen.getByTestId('ai-guest-prompt')).toHaveTextContent(/sign in via account/i);
    expect(screen.queryByTestId('ai-synthesis-trigger')).not.toBeInTheDocument();
  });

  it('renders quota badge, loading state, synthesis text, and fallback notice for authenticated users', () => {
    const { drawnCards, interpretation } = buildFixture();
    const onRequestAiSynthesis = vi.fn();

    const { rerender } = render(
      <ReadingResultDrawer
        isOpen
        locale="en"
        topic="general"
        drawnCards={drawnCards}
        interpretation={interpretation}
        selectedCardIndex={0}
        onSelectCard={vi.fn()}
        onClose={vi.fn()}
        notes=""
        onNotesChange={vi.fn()}
        onSaveToJournal={vi.fn()}
        onNewReading={vi.fn()}
        isAuthenticated
        remainingAiQuota={4}
        aiDailyLimit={5}
        isAiLoading={false}
        onRequestAiSynthesis={onRequestAiSynthesis}
      />,
    );

    expect(screen.getByTestId('ai-quota-badge')).toHaveTextContent('4/5');
    fireEvent.click(screen.getByTestId('ai-synthesis-trigger'));
    expect(onRequestAiSynthesis).toHaveBeenCalledTimes(1);

    rerender(
      <ReadingResultDrawer
        isOpen
        locale="en"
        topic="general"
        drawnCards={drawnCards}
        interpretation={interpretation}
        selectedCardIndex={0}
        onSelectCard={vi.fn()}
        onClose={vi.fn()}
        notes=""
        onNotesChange={vi.fn()}
        onSaveToJournal={vi.fn()}
        onNewReading={vi.fn()}
        isAuthenticated
        remainingAiQuota={4}
        aiDailyLimit={5}
        isAiLoading
        onRequestAiSynthesis={onRequestAiSynthesis}
      />,
    );
    expect(screen.getByTestId('ai-synthesis-trigger')).toBeDisabled();
    expect(screen.getByTestId('ai-synthesis-trigger')).toHaveTextContent(/synthesizing/i);

    rerender(
      <ReadingResultDrawer
        isOpen
        locale="en"
        topic="general"
        drawnCards={drawnCards}
        interpretation={interpretation}
        selectedCardIndex={0}
        onSelectCard={vi.fn()}
        onClose={vi.fn()}
        notes=""
        onNotesChange={vi.fn()}
        onSaveToJournal={vi.fn()}
        onNewReading={vi.fn()}
        isAuthenticated
        remainingAiQuota={0}
        aiDailyLimit={5}
        isAiLoading={false}
        aiFallbackNotice="Daily AI quota reached (0 remaining)."
        onRequestAiSynthesis={onRequestAiSynthesis}
      />,
    );
    expect(screen.getByTestId('ai-fallback-notice')).toHaveTextContent(/daily ai quota reached/i);
    expect(screen.getByTestId('ai-synthesis-trigger')).toBeDisabled();

    rerender(
      <ReadingResultDrawer
        isOpen
        locale="en"
        topic="general"
        drawnCards={drawnCards}
        interpretation={interpretation}
        selectedCardIndex={0}
        onSelectCard={vi.fn()}
        onClose={vi.fn()}
        notes=""
        onNotesChange={vi.fn()}
        onSaveToJournal={vi.fn()}
        onNewReading={vi.fn()}
        isAuthenticated
        remainingAiQuota={3}
        aiDailyLimit={5}
        aiProvider="gemini"
        aiSynthesis={'<script>alert(1)</script> Plain text AI synthesis.'}
        onRequestAiSynthesis={onRequestAiSynthesis}
      />,
    );
    const synthesisEl = screen.getByTestId('ai-synthesis-text');
    expect(synthesisEl).toHaveTextContent('<script>alert(1)</script> Plain text AI synthesis.');
    expect(synthesisEl.querySelector('script')).toBeNull();
  });
});
