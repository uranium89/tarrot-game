import { describe, expect, it } from 'vitest';
import { ALL_TAROT_CARDS, CUPS_CARDS, MAJOR_ARCANA_CARDS, WANDS_CARDS, getCardById } from './cards';
import {
  MAX_NOTE_LENGTH,
  MAX_QUESTION_LENGTH,
  interpretReading,
  sanitizeQuestion,
  sanitizeUserNote,
  type InterpretCardInput,
} from './interpreter';
import { getSpreadById } from './spreads';
import type { SpreadDefinition, TarotCard } from './types';

function requireSpread(id: Parameters<typeof getSpreadById>[0]): SpreadDefinition {
  const spread = getSpreadById(id);
  if (!spread) {
    throw new Error(`Spread not found in test: ${id}`);
  }
  return spread;
}

function requireCard(id: string): TarotCard {
  const card = getCardById(id);
  if (!card) {
    throw new Error(`Card not found in test: ${id}`);
  }
  return card;
}

function buildDrawnForSpread(
  spread: SpreadDefinition,
  cards: readonly TarotCard[],
  reversedFlags?: readonly boolean[],
): InterpretCardInput[] {
  return spread.positions.map((position, idx) => ({
    card: cards[idx] ?? ALL_TAROT_CARDS[idx]!,
    isReversed: reversedFlags?.[idx] ?? false,
    position,
  }));
}

describe('sanitizeQuestion & sanitizeUserNote', () => {
  it('strips control characters, collapses whitespace, and caps questions at 500 chars', () => {
    const raw = '  Will   this\u0000\u0007\npath   flourish?\u001f  ';
    expect(sanitizeQuestion(raw)).toBe('Will this path flourish?');

    const longInput = 'a'.repeat(650);
    const sanitized = sanitizeQuestion(longInput);
    expect(sanitized).toHaveLength(MAX_QUESTION_LENGTH);
  });

  it('preserves newlines in personal notes while stripping unsafe control chars and bounding length', () => {
    const raw = 'First insight.\r\n\u0000Second insight.';
    expect(sanitizeUserNote(raw)).toBe('First insight.\nSecond insight.');
    expect(sanitizeUserNote('x'.repeat(2500))).toHaveLength(MAX_NOTE_LENGTH);
  });
});

describe('interpretReading', () => {
  it('produces identical deterministic output across repeated calls in EN and VI', () => {
    const spread = requireSpread('three_card_timeline');
    const drawnCards = buildDrawnForSpread(
      spread,
      [requireCard('major_00_fool'), requireCard('cups_02_two'), requireCard('wands_06_six')],
      [false, true, false],
    );

    const enA = interpretReading({
      spread,
      drawnCards,
      topic: 'love',
      locale: 'en',
      question: 'How is our connection evolving?',
    });
    const enB = interpretReading({
      spread,
      drawnCards,
      topic: 'love',
      locale: 'en',
      question: 'How is our connection evolving?',
    });

    expect(enA).toEqual(enB);
    expect(enA.positions).toHaveLength(3);
    expect(enA.positions[0]?.positionLabel).toBe('Past');
    expect(enA.positions[1]?.isReversed).toBe(true);
    expect(enA.positions[1]?.orientationLabel).toBe('Reversed');
    expect(enA.positions[1]?.topicMeaning).toBe(requireCard('cups_02_two').reversed.topics.love.en);
    expect(enA.overallSummary).toContain('How is our connection evolving?');

    const viResult = interpretReading({
      spread,
      drawnCards,
      topic: 'love',
      locale: 'vi',
      question: 'Mối quan hệ này sẽ đi về đâu?',
    });

    expect(viResult.positions).toHaveLength(3);
    expect(viResult.positions[0]?.positionLabel).toBe('Quá Khứ');
    expect(viResult.positions[1]?.orientationLabel).toBe('Ngược');
    expect(viResult.positions[1]?.topicMeaning).toBe(
      requireCard('cups_02_two').reversed.topics.love.vi,
    );
    expect(viResult.overallSummary).toContain('Mối quan hệ này sẽ đi về đâu?');
    expect(viResult.actionableAdvice).toContain(requireCard('wands_06_six').upright.advice.vi);
  });

  it('supports 1-card daily_one spread in both EN and VI', () => {
    const spread = requireSpread('daily_one');
    const card = requireCard('major_19_sun');
    const drawnCards = buildDrawnForSpread(spread, [card], [false]);

    const en = interpretReading({
      spread,
      drawnCards,
      topic: 'general',
      locale: 'en',
    });
    const vi = interpretReading({
      spread,
      drawnCards,
      topic: 'general',
      locale: 'vi',
    });

    expect(en.positions).toHaveLength(1);
    expect(en.positions[0]?.topicMeaning).toBe(card.upright.summary.en);
    expect(en.majorArcana.majorCount).toBe(1);
    expect(en.majorArcana.isHighMajor).toBe(true);

    expect(vi.positions).toHaveLength(1);
    expect(vi.positions[0]?.topicMeaning).toBe(card.upright.summary.vi);
    expect(vi.headline).toContain(spread.name.vi);
  });

  it('handles 10-card Celtic Cross spread and computes element dominance accurately', () => {
    const spread = requireSpread('celtic_cross');
    // 6 Fire cards (Wands) + 2 Water cards (Cups) + 2 Major Arcana
    const cards: TarotCard[] = [
      WANDS_CARDS[0]!,
      WANDS_CARDS[1]!,
      WANDS_CARDS[2]!,
      WANDS_CARDS[3]!,
      WANDS_CARDS[4]!,
      WANDS_CARDS[5]!,
      CUPS_CARDS[0]!,
      CUPS_CARDS[1]!,
      MAJOR_ARCANA_CARDS[2]!, // High Priestess (water)
      MAJOR_ARCANA_CARDS[19]!, // Sun (fire)
    ];

    const drawnCards = buildDrawnForSpread(spread, cards, [
      false,
      false,
      true,
      false,
      false,
      false,
      false,
      true,
      false,
      false,
    ]);

    const result = interpretReading({
      spread,
      drawnCards,
      topic: 'career',
      locale: 'en',
    });

    expect(result.positions).toHaveLength(10);
    expect(result.elementDistribution.counts.fire).toBe(7);
    expect(result.elementDistribution.counts.water).toBe(3);
    expect(result.elementDistribution.counts.air).toBe(0);
    expect(result.elementDistribution.counts.earth).toBe(0);
    expect(result.elementDistribution.dominantElement).toBe('fire');
    expect(result.elementDistribution.dominantElements).toEqual(['fire']);
    expect(result.elementDistribution.missingElements).toEqual(['air', 'earth', 'spirit']);
    expect(result.elementDistribution.percentages.fire).toBe(70);
    expect(result.elementDistribution.percentages.water).toBe(30);
    expect(result.majorArcana.majorCount).toBe(2);
    expect(result.majorArcana.minorCount).toBe(8);
    expect(result.majorArcana.isHighMajor).toBe(false);
    expect(result.overallSummary).toContain('Fire dominates the spread');
    expect(result.positions[9]?.positionLabel).toBe('Final Outcome');
  });

  it('handles all-reversed edge case cleanly in both EN and VI', () => {
    const spread = requireSpread('three_card_guidance');
    const cards = [CUPS_CARDS[2]!, CUPS_CARDS[3]!, CUPS_CARDS[4]!];
    const drawnCards = buildDrawnForSpread(spread, cards, [true, true, true]);

    const en = interpretReading({
      spread,
      drawnCards,
      topic: 'inner_growth',
      locale: 'en',
    });
    const vi = interpretReading({
      spread,
      drawnCards,
      topic: 'inner_growth',
      locale: 'vi',
    });

    expect(en.reversedBalance.allReversed).toBe(true);
    expect(en.reversedBalance.reversedCount).toBe(3);
    expect(en.reversedBalance.reversedPercentage).toBe(100);
    expect(en.overallSummary).toContain('All drawn cards appear Reversed');
    expect(en.headline).toContain('All Reversed');

    expect(vi.reversedBalance.allReversed).toBe(true);
    expect(vi.overallSummary).toContain('Tất cả các lá bài đều ở thế Ngược');
    expect(vi.headline).toContain('Toàn Bộ Lá Ngược');
  });

  it('handles empty drawnCards gracefully without NaN', () => {
    const spread = requireSpread('daily_one');
    const result = interpretReading({
      spread,
      drawnCards: [],
      topic: 'finance',
      locale: 'en',
    });

    expect(result.positions).toEqual([]);
    expect(result.elementDistribution.dominantElement).toBeNull();
    expect(result.majorArcana.ratio).toBe(0);
    expect(result.reversedBalance.reversedRatio).toBe(0);
    expect(result.overallSummary.length).toBeGreaterThan(0);
  });
});
