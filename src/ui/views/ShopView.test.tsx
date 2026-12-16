import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createDefaultProfile, type UserProfileState } from '@domain/persistence/types';
import { InMemoryGuestStore } from '@services/storage/guestStore';
import { ShopView } from '@ui/views/ShopView';

describe('ShopView', () => {
  let store: InMemoryGuestStore;

  beforeEach(async () => {
    store = new InMemoryGuestStore();
  });

  afterEach(() => {
    cleanup();
  });

  function Harness({ initialProfile }: { initialProfile: UserProfileState }) {
    const [profile, setProfile] = useState<UserProfileState>(initialProfile);
    return (
      <ShopView repository={store} locale="en" profile={profile} onProfileUpdate={setProfile} />
    );
  }

  it('displays reputation balance, prevents unaffordable unlocks, purchases with confirmation, and equips items', async () => {
    const initialProfile: UserProfileState = {
      ...createDefaultProfile('2026-02-01T00:00:00.000Z'),
      reputationPoints: 45,
    };
    await store.saveProfile(initialProfile);

    render(<Harness initialProfile={initialProfile} />);

    expect(await screen.findByTestId('shop-reputation-balance')).toHaveTextContent('45 RP');

    // Alchemist Sigil costs 80 RP -> Unlock button must be disabled
    const expensiveCard = screen.getByTestId('shop-item-alchemist_sigil');
    expect(within(expensiveCard).getByText(/insufficient reputation/i)).toBeInTheDocument();
    expect(within(expensiveCard).getByRole('button', { name: /unlock/i })).toBeDisabled();

    // Astral Woodcut costs 30 RP -> Unlock opens confirmation modal
    const affordableCard = screen.getByTestId('shop-item-astral_woodcut');
    fireEvent.click(within(affordableCard).getByRole('button', { name: /unlock/i }));

    const confirmModal = screen.getByTestId('shop-purchase-confirm-modal');
    expect(confirmModal).toHaveTextContent('Spend 30 RP to unlock "Astral Woodcut"?');
    expect(confirmModal).toHaveTextContent('15 RP');

    fireEvent.click(within(confirmModal).getByRole('button', { name: /confirm purchase/i }));

    await waitFor(() => {
      expect(screen.getByTestId('shop-reputation-balance')).toHaveTextContent('15 RP');
    });

    // Verify persisted unlock record and profile balance
    const unlocks = await store.listCosmeticUnlocks();
    expect(unlocks.some((u) => u.cosmeticId === 'astral_woodcut')).toBe(true);

    // Equip newly unlocked Astral Woodcut card back
    fireEvent.click(
      within(screen.getByTestId('shop-item-astral_woodcut')).getByRole('button', {
        name: /^equip$/i,
      }),
    );

    await waitFor(async () => {
      const persisted = await store.getProfile();
      expect(persisted?.equippedCardBack).toBe('astral_woodcut');
    });

    expect(
      within(screen.getByTestId('shop-item-astral_woodcut')).getByRole('button', {
        name: /equipped/i,
      }),
    ).toBeDisabled();
  });

  it('blocks equipping if validation detects unowned state', async () => {
    const onProfileUpdate = vi.fn();
    const initialProfile = createDefaultProfile('2026-02-01T00:00:00.000Z');
    render(
      <ShopView
        repository={store}
        locale="en"
        profile={initialProfile}
        onProfileUpdate={onProfileUpdate}
      />,
    );

    const lockedCloth = await screen.findByTestId('shop-item-midnight_velvet');
    expect(within(lockedCloth).queryByRole('button', { name: /^equip$/i })).not.toBeInTheDocument();
    expect(onProfileUpdate).not.toHaveBeenCalled();
  });
});
