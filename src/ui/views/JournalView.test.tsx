import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { ReadingRecord } from '@domain/persistence/types';
import { InMemoryGuestStore } from '@services/storage/guestStore';
import { JournalView } from '@ui/views/JournalView';

function makeReading(overrides: Partial<ReadingRecord> & { id: string }): ReadingRecord {
  return {
    mode: 'free',
    spreadId: 'three_card_timeline',
    topic: 'general',
    question: 'What guides this season?',
    drawnCards: [
      { cardId: 'major_00_fool', positionId: '0', isReversed: false },
      { cardId: 'wands_01_ace', positionId: '1', isReversed: true },
    ],
    interpretationSummary: 'Rule summary for testing.',
    aiSynthesis: null,
    userNotes: '',
    createdAt: '2026-02-01T10:00:00.000Z',
    ...overrides,
  };
}

describe('JournalView', () => {
  let store: InMemoryGuestStore;

  beforeEach(async () => {
    store = new InMemoryGuestStore();
    await store.saveReading(
      makeReading({
        id: 'reading-older',
        mode: 'free',
        topic: 'career',
        question: 'Should I switch studios?',
        drawnCards: [{ cardId: 'major_01_magician', positionId: '0', isReversed: false }],
        interpretationSummary: 'Focus your craft with The Magician.',
        userNotes: 'Old note',
        createdAt: '2026-02-01T08:00:00.000Z',
      }),
    );
    await store.saveReading(
      makeReading({
        id: 'reading-newer',
        mode: 'story',
        topic: 'love',
        question: 'Can we rebuild trust <script>alert(1)</script>?',
        drawnCards: [{ cardId: 'cups_02_two', positionId: '0', isReversed: false }],
        interpretationSummary: 'Two of Cups speaks of mutual care.',
        aiSynthesis: 'Oracle emphasizes patient listening.',
        userNotes: 'Initial reflection',
        createdAt: '2026-02-05T12:00:00.000Z',
      }),
    );
  });

  afterEach(() => {
    cleanup();
  });

  it('lists readings chronologically, filters by mode/topic/keyword, and saves plain-text notes', async () => {
    render(<JournalView repository={store} locale="en" />);

    // Wait for list to load; newest reading appears first
    const list = await screen.findByRole('list', { name: /journal/i });
    const items = within(list).getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('Can we rebuild trust <script>alert(1)</script>?');
    expect(items[1]).toHaveTextContent('Should I switch studios?');

    // Detail view renders question, AI synthesis, and user notes safely as plain text
    const detail = screen.getByTestId('journal-reading-detail');
    expect(detail.querySelector('script')).toBeNull();
    expect(detail).toHaveTextContent('Two of Cups');
    expect(detail).toHaveTextContent('Oracle emphasizes patient listening.');

    // Filter by mode = free
    fireEvent.change(screen.getByLabelText(/mode/i), { target: { value: 'free' } });
    expect(within(list).getAllByRole('listitem')).toHaveLength(1);
    expect(within(list).getAllByRole('listitem')[0]).toHaveTextContent('Should I switch studios?');

    // Filter by topic = love (now 0 matches under free mode)
    fireEvent.change(screen.getByLabelText(/topic/i), { target: { value: 'love' } });
    expect(screen.getByText(/no readings match your filters/i)).toBeInTheDocument();

    // Reset filters and search by card name / keyword
    fireEvent.click(screen.getByRole('button', { name: /reset filters/i }));
    fireEvent.change(screen.getByLabelText(/search readings/i), { target: { value: 'Magician' } });
    const filteredList = screen.getByRole('list', { name: /journal/i });
    expect(within(filteredList).getAllByRole('listitem')).toHaveLength(1);
    expect(within(filteredList).getAllByRole('listitem')[0]).toHaveTextContent(
      'Should I switch studios?',
    );

    // Edit userNotes with HTML-like characters and save via PersistenceRepository
    const notesArea = screen.getByLabelText(/personal reflection notes/i);
    fireEvent.change(notesArea, {
      target: { value: 'Practicing daily <img src=x onerror=alert(1)> discipline.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /save notes/i }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /notes saved/i })).toBeInTheDocument();
    });

    const updatedReadings = await store.listReadings();
    const edited = updatedReadings.find((r) => r.id === 'reading-older');
    expect(edited?.userNotes).toBe('Practicing daily <img src=x onerror=alert(1)> discipline.');
    expect(screen.getByTestId('journal-reading-detail').querySelector('img[src="x"]')).toBeNull();
  });

  it('deletes a reading upon confirmation', async () => {
    render(<JournalView repository={store} locale="en" />);

    await screen.findByTestId('journal-reading-detail');
    fireEvent.click(screen.getByRole('button', { name: /delete reading/i }));
    fireEvent.click(screen.getByRole('button', { name: /confirm delete/i }));

    await waitFor(async () => {
      const remaining = await store.listReadings();
      expect(remaining).toHaveLength(1);
    });
  });
});
