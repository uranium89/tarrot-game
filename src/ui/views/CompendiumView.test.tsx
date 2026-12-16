import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { InMemoryGuestStore } from '@services/storage/guestStore';
import { CompendiumView } from '@ui/views/CompendiumView';

describe('CompendiumView', () => {
  let store: InMemoryGuestStore;

  beforeEach(async () => {
    store = new InMemoryGuestStore();
    await store.upsertCompendiumEntry({
      cardId: 'major_00_fool',
      timesDrawnUpright: 2,
      timesDrawnReversed: 1,
      unlockedAt: '2026-02-01T10:00:00.000Z',
    });
    await store.upsertCompendiumEntry({
      cardId: 'cups_01_ace',
      timesDrawnUpright: 0,
      timesDrawnReversed: 1,
      unlockedAt: '2026-02-02T10:00:00.000Z',
    });
  });

  afterEach(() => {
    cleanup();
  });

  it('renders all 78 cards, keeps undrawn cards veiled, and reveals artwork/symbolism for drawn cards', async () => {
    render(<CompendiumView repository={store} locale="en" />);

    expect(await screen.findByText('2 / 78 cards discovered')).toBeInTheDocument();

    const foolTile = screen.getByTestId('compendium-card-major_00_fool');
    expect(foolTile).toHaveAttribute('data-unlocked', 'true');
    expect(foolTile).toHaveTextContent('The Fool');
    expect(foolTile).toHaveTextContent('↑2 ↓1');

    const magicianTile = screen.getByTestId('compendium-card-major_01_magician');
    expect(magicianTile).toHaveAttribute('data-unlocked', 'false');
    expect(magicianTile).toHaveTextContent('Veiled Arcana Card');
    expect(magicianTile.querySelector('img')).toBeNull();

    // Clicking veiled card opens veiled dialog without leaking RWS artwork or symbolism
    fireEvent.click(magicianTile);
    const veiledModal = screen.getByTestId('compendium-card-modal');
    expect(veiledModal).toHaveTextContent('Draw this card in a reading');
    expect(veiledModal).not.toHaveTextContent('The Magician');
    fireEvent.click(screen.getByRole('button', { name: /close card detail/i }));

    // Clicking unlocked card reveals draw counts, element, and 1909 RWS symbolism
    fireEvent.click(foolTile);
    const unlockedModal = screen.getByTestId('compendium-card-modal');
    expect(unlockedModal).toHaveTextContent('The Fool');
    expect(unlockedModal).toHaveTextContent('Air');
    expect(unlockedModal).toHaveTextContent('1909 RWS Symbolism');
    expect(unlockedModal).toHaveTextContent('Upright Draws: 2');
    expect(unlockedModal).toHaveTextContent('Reversed Draws: 1');
    fireEvent.click(screen.getByRole('button', { name: /close card detail/i }));

    // Filter by suit (Cups) and unlock status (Discovered)
    fireEvent.click(screen.getByRole('button', { name: 'Cups' }));
    fireEvent.change(screen.getByLabelText(/unlock status filter/i), {
      target: { value: 'unlocked' },
    });

    expect(screen.getByTestId('compendium-card-cups_01_ace')).toBeInTheDocument();
    expect(screen.queryByTestId('compendium-card-major_00_fool')).not.toBeInTheDocument();
    expect(screen.queryByTestId('compendium-card-cups_02_two')).not.toBeInTheDocument();
  });
});
