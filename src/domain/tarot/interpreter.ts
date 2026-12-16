import { t, type TranslationKey } from '../i18n/dictionary';
import type {
  Element,
  Locale,
  LocalizedText,
  ReadingTopic,
  SpreadDefinition,
  SpreadId,
  SpreadPosition,
  TarotCard,
} from './types';

export const MAX_QUESTION_LENGTH = 500;
export const MAX_NOTE_LENGTH = 2000;

export const ALL_ELEMENTS: readonly Element[] = ['fire', 'water', 'air', 'earth', 'spirit'];

export const ALL_READING_TOPICS: readonly ReadingTopic[] = [
  'general',
  'love',
  'career',
  'finance',
  'inner_growth',
];

export interface InterpretCardInput {
  readonly card: TarotCard;
  readonly isReversed: boolean;
  readonly position: SpreadPosition;
}

export interface InterpretReadingInput {
  readonly spread: SpreadDefinition;
  readonly drawnCards: readonly InterpretCardInput[];
  readonly topic: ReadingTopic;
  readonly locale: Locale;
  readonly question?: string;
}

export interface ElementBalanceItem {
  readonly element: Element;
  readonly count: number;
  readonly percentage: number;
  readonly label: string;
}

export interface ElementDistribution {
  readonly counts: Readonly<Record<Element, number>>;
  readonly percentages: Readonly<Record<Element, number>>;
  readonly dominantElement: Element | null;
  readonly dominantElements: readonly Element[];
  readonly missingElements: readonly Element[];
  readonly items: readonly ElementBalanceItem[];
}

export interface MajorArcanaAnalysis {
  readonly majorCount: number;
  readonly minorCount: number;
  readonly totalCards: number;
  readonly ratio: number;
  readonly percentage: number;
  readonly isHighMajor: boolean;
}

export interface ReversedBalance {
  readonly reversedCount: number;
  readonly uprightCount: number;
  readonly totalCards: number;
  readonly reversedRatio: number;
  readonly reversedPercentage: number;
  readonly allReversed: boolean;
  readonly allUpright: boolean;
}

export interface PositionInterpretation {
  readonly positionIndex: number;
  readonly positionLabel: string;
  readonly promptHint: string;
  readonly cardId: string;
  readonly cardName: string;
  readonly isReversed: boolean;
  readonly orientationLabel: string;
  readonly element: Element;
  readonly elementLabel: string;
  readonly keywords: readonly string[];
  readonly summary: string;
  readonly topicMeaning: string;
  readonly advice: string;
  readonly symbolism: string;
  readonly narrative: string;
}

export interface ReadingInterpretation {
  readonly locale: Locale;
  readonly spreadId: SpreadId;
  readonly spreadName: string;
  readonly topic: ReadingTopic;
  readonly topicLabel: string;
  readonly question: string;
  readonly elementDistribution: ElementDistribution;
  readonly majorArcana: MajorArcanaAnalysis;
  readonly reversedBalance: ReversedBalance;
  readonly positions: readonly PositionInterpretation[];
  readonly headline: string;
  readonly overallSummary: string;
  readonly actionableAdvice: string;
  readonly fullTextSummary: string;
}

const ELEMENT_KEY_MAP: Readonly<Record<Element, TranslationKey>> = {
  fire: 'element.fire',
  water: 'element.water',
  air: 'element.air',
  earth: 'element.earth',
  spirit: 'element.spirit',
};

const TOPIC_KEY_MAP: Readonly<Record<ReadingTopic, TranslationKey>> = {
  general: 'topic.general',
  love: 'topic.love',
  career: 'topic.career',
  finance: 'topic.finance',
  inner_growth: 'topic.inner_growth',
};

const DOMINANT_ELEMENT_COMMENTARY: Readonly<Record<Element, LocalizedText>> = {
  fire: {
    en: 'Fire dominates the spread, fueling initiative, creative courage, and decisive momentum—watch only that urgency does not outpace discernment.',
    vi: 'Nguyên tố Lửa chiếm ưu thế, khơi dậy sự chủ động, lòng can đảm sáng tạo và đà tiến quyết liệt—chỉ cần lưu tâm đừng để sự vội vàng lấn át tỉnh táo.',
  },
  water: {
    en: 'Water flows strongest across these cards, heightening emotional sensitivity, intuition, and relational undercurrents that ask to be felt honestly.',
    vi: 'Nguyên tố Nước chảy mạnh mẽ nhất trong trải bài, làm nổi bật trực giác, chiều sâu cảm xúc và những dòng chảy tâm tình cần được lắng nghe chân thành.',
  },
  air: {
    en: 'Air leads this spread, placing clarity of thought, candid dialogue, and discerning boundaries at the center of your path forward.',
    vi: 'Nguyên tố Khí dẫn dắt trải bài, đặt sự minh triết trong tư duy, đối thoại thẳng thắn và ranh giới rõ ràng làm trọng tâm cho bước tiến sắp tới.',
  },
  earth: {
    en: 'Earth anchors the reading, favoring steady craftsmanship, tangible stewardship, patience, and choices that hold up in daily reality.',
    vi: 'Nguyên tố Đất neo giữ trải bài, ủng hộ sự bền bỉ, chăm chút thực tế, kiên nhẫn và những lựa chọn vững vàng trong đời sống thường nhật.',
  },
  spirit: {
    en: 'Spirit shines prominently here, pointing toward threshold awareness, inner alignment, and themes larger than surface circumstance.',
    vi: 'Nguyên tố Tinh Thần hiện diện đậm nét, hướng tới sự tỉnh thức trước ngưỡng chuyển hóa, hòa hợp nội tâm và những chủ đề vượt lên hoàn cảnh bề mặt.',
  },
};

const BALANCED_ELEMENTS_COMMENTARY: LocalizedText = {
  en: 'Elemental forces sit in poised equilibrium across the table, giving you equal access to will, heart, mind, and grounded execution.',
  vi: 'Các nguyên tố giữ thế cân bằng hài hòa trên bàn trải bài, giúp bạn tiếp cận đồng đều cả ý chí, cảm xúc, lý trí và hành động thực tiễn.',
};

// Strips ASCII control characters while preserving printable plain text.
// eslint-disable-next-line no-control-regex
const CONTROL_CHARS_SINGLE_LINE_RE = /[\u0000-\u001F\u007F]/g;
// eslint-disable-next-line no-control-regex
const CONTROL_CHARS_MULTILINE_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/**
 * Sanitize and bound a user's question to safe plain text (max 500 characters).
 */
export function sanitizeQuestion(raw: string): string {
  const cleaned = raw.replace(CONTROL_CHARS_SINGLE_LINE_RE, ' ').replace(/\s+/g, ' ').trim();
  return cleaned.slice(0, MAX_QUESTION_LENGTH);
}

/**
 * Sanitize and bound a user's personal reflection note (max 2000 characters).
 */
export function sanitizeUserNote(raw: string): string {
  const cleaned = raw.replace(/\r\n/g, '\n').replace(CONTROL_CHARS_MULTILINE_RE, '').trim();
  return cleaned.slice(0, MAX_NOTE_LENGTH);
}

export function getElementLabel(element: Element, locale: Locale): string {
  return t(locale, ELEMENT_KEY_MAP[element]);
}

export function getTopicLabel(topic: ReadingTopic, locale: Locale): string {
  return t(locale, TOPIC_KEY_MAP[topic]);
}

export function computeElementDistribution(
  drawnCards: readonly InterpretCardInput[],
  locale: Locale,
): ElementDistribution {
  const counts: Record<Element, number> = {
    fire: 0,
    water: 0,
    air: 0,
    earth: 0,
    spirit: 0,
  };

  for (const entry of drawnCards) {
    counts[entry.card.element] += 1;
  }

  const total = drawnCards.length;
  const percentages: Record<Element, number> = {
    fire: total > 0 ? Math.round((counts.fire / total) * 100) : 0,
    water: total > 0 ? Math.round((counts.water / total) * 100) : 0,
    air: total > 0 ? Math.round((counts.air / total) * 100) : 0,
    earth: total > 0 ? Math.round((counts.earth / total) * 100) : 0,
    spirit: total > 0 ? Math.round((counts.spirit / total) * 100) : 0,
  };

  let maxCount = 0;
  for (const element of ALL_ELEMENTS) {
    if (counts[element] > maxCount) {
      maxCount = counts[element];
    }
  }

  const dominantElements =
    maxCount > 0 ? ALL_ELEMENTS.filter((element) => counts[element] === maxCount) : [];
  const dominantElement = dominantElements[0] ?? null;
  const missingElements = ALL_ELEMENTS.filter((element) => counts[element] === 0);

  const items: ElementBalanceItem[] = ALL_ELEMENTS.map((element) => ({
    element,
    count: counts[element],
    percentage: percentages[element],
    label: getElementLabel(element, locale),
  }));

  return {
    counts,
    percentages,
    dominantElement,
    dominantElements,
    missingElements,
    items,
  };
}

export function computeMajorArcanaAnalysis(
  drawnCards: readonly InterpretCardInput[],
): MajorArcanaAnalysis {
  const totalCards = drawnCards.length;
  const majorCount = drawnCards.filter((entry) => entry.card.arcana === 'major').length;
  const minorCount = totalCards - majorCount;
  const ratio = totalCards > 0 ? majorCount / totalCards : 0;
  const percentage = Math.round(ratio * 100);
  const isHighMajor = totalCards > 0 && ratio >= 0.4;

  return {
    majorCount,
    minorCount,
    totalCards,
    ratio,
    percentage,
    isHighMajor,
  };
}

export function computeReversedBalance(drawnCards: readonly InterpretCardInput[]): ReversedBalance {
  const totalCards = drawnCards.length;
  const reversedCount = drawnCards.filter((entry) => entry.isReversed).length;
  const uprightCount = totalCards - reversedCount;
  const reversedRatio = totalCards > 0 ? reversedCount / totalCards : 0;
  const reversedPercentage = Math.round(reversedRatio * 100);

  return {
    reversedCount,
    uprightCount,
    totalCards,
    reversedRatio,
    reversedPercentage,
    allReversed: totalCards > 0 && reversedCount === totalCards,
    allUpright: totalCards > 0 && reversedCount === 0,
  };
}

export function interpretSingleCard(
  entry: InterpretCardInput,
  topic: ReadingTopic,
  locale: Locale,
): PositionInterpretation {
  const { card, isReversed, position } = entry;
  const meaning = isReversed ? card.reversed : card.upright;
  const orientationLabel = isReversed
    ? t(locale, 'reading.reversed')
    : t(locale, 'reading.upright');
  const cardName = card.name[locale];
  const positionLabel = position.label[locale];
  const promptHint = position.promptHint[locale];
  const elementLabel = getElementLabel(card.element, locale);
  const keywords = meaning.keywords.map((kw) => kw[locale]);
  const summary = meaning.summary[locale];
  const topicMeaning =
    topic === 'general' ? meaning.summary[locale] : meaning.topics[topic][locale];
  const advice = meaning.advice[locale];
  const symbolism = meaning.symbolism[locale];

  const narrative =
    locale === 'vi'
      ? `Tại vị trí ${positionLabel} ("${promptHint}"), lá ${cardName} (${orientationLabel}) xuất hiện với nguồn năng lượng ${elementLabel}. ${topicMeaning} Lời khuyên: ${advice}`
      : `In ${positionLabel} ("${promptHint}"), ${cardName} (${orientationLabel}) brings ${elementLabel} energy. ${topicMeaning} Counsel: ${advice}`;

  return {
    positionIndex: position.index,
    positionLabel,
    promptHint,
    cardId: card.id,
    cardName,
    isReversed,
    orientationLabel,
    element: card.element,
    elementLabel,
    keywords,
    summary,
    topicMeaning,
    advice,
    symbolism,
    narrative,
  };
}

function buildElementNarrative(distribution: ElementDistribution, locale: Locale): string {
  if (distribution.dominantElements.length === 0) {
    return '';
  }
  if (distribution.dominantElements.length === 1) {
    const dominant = distribution.dominantElements[0];
    if (dominant) {
      return DOMINANT_ELEMENT_COMMENTARY[dominant][locale];
    }
  }
  return BALANCED_ELEMENTS_COMMENTARY[locale];
}

function buildMajorArcanaNarrative(major: MajorArcanaAnalysis, locale: Locale): string {
  if (major.totalCards === 0) {
    return '';
  }
  if (major.isHighMajor) {
    return locale === 'vi'
      ? `Với ${major.majorCount}/${major.totalCards} lá thuộc Bộ Ẩn Chính (${major.percentage}%), trải bài cho thấy một giai đoạn bản lề mang tính bước ngoặt sâu sắc chứ không chỉ là việc thường nhật.`
      : `With ${major.majorCount} of ${major.totalCards} cards from the Major Arcana (${major.percentage}%), this spread marks a pivotal chapter of deep lessons rather than passing routine.`;
  }
  if (major.majorCount === 0) {
    return locale === 'vi'
      ? 'Toàn bộ các lá thuộc Bộ Ẩn Phụ, nhấn mạnh rằng kết quả nằm trong quyền chủ động và những lựa chọn thực tế hằng ngày của bạn.'
      : 'Every card belongs to the Minor Arcana, emphasizing practical day-to-day agency where small deliberate choices shape the outcome.';
  }
  return locale === 'vi'
    ? `Sự kết hợp giữa ${major.majorCount} lá Ẩn Chính và ${major.minorCount} lá Ẩn Phụ nối kết bài học lớn với hành động đời thường.`
    : `A blend of ${major.majorCount} Major and ${major.minorCount} Minor Arcana bridges overarching life themes with grounded daily action.`;
}

function buildReversedNarrative(reversed: ReversedBalance, locale: Locale): string {
  if (reversed.totalCards === 0) {
    return '';
  }
  if (reversed.allReversed) {
    return locale === 'vi'
      ? 'Tất cả các lá bài đều ở thế Ngược: nguồn lực đang quay vào bên trong hoặc gặp lực cản âm thầm, đòi hỏi bạn chậm lại để tháo gỡ điểm nghẽn nội tâm trước khi thúc đẩy bên ngoài.'
      : 'All drawn cards appear Reversed: energy is turned strongly inward or meeting quiet friction, asking you to clear inner resistance and unexamined blocks before forcing external movement.';
  }
  if (reversed.reversedRatio > 0.5) {
    return locale === 'vi'
      ? `Có ${reversed.reversedCount}/${reversed.totalCards} lá Ngược (${reversed.reversedPercentage}%), báo hiệu nhiều tiến trình cần điều chỉnh nhịp độ và xem lại kỳ vọng ẩn giấu.`
      : `${reversed.reversedCount} of ${reversed.totalCards} cards are Reversed (${reversed.reversedPercentage}%), signaling a call to recalibrate pace and examine hidden assumptions.`;
  }
  if (reversed.allUpright) {
    return locale === 'vi'
      ? 'Tất cả các lá đều ở thế Xuôi, mở ra dòng chảy trực tiếp, thông suốt và dễ nắm bắt.'
      : 'All cards stand Upright, indicating a direct, unobstructed current of energy ready for clear engagement.';
  }
  return locale === 'vi'
    ? `Tỷ lệ ${reversed.uprightCount} lá Xuôi và ${reversed.reversedCount} lá Ngược tạo nên nhịp cân bằng giữa bước tiến ra ngoài và sự soi chiếu bên trong.`
    : `${reversed.uprightCount} Upright and ${reversed.reversedCount} Reversed cards balance outward momentum with moments for quiet course-correction.`;
}

function buildOutcomeAdvice(
  positions: readonly PositionInterpretation[],
  reversed: ReversedBalance,
  elementDistribution: ElementDistribution,
  locale: Locale,
): string {
  const finalCard = positions[positions.length - 1];
  if (!finalCard) {
    return locale === 'vi'
      ? 'Hãy rút bài để nhận thông điệp và lời khuyên tổng hợp.'
      : 'Draw cards from the deck to receive a complete reading synthesis.';
  }

  const missingList = elementDistribution.missingElements
    .filter((el) => el !== 'spirit')
    .slice(0, 2)
    .map((el) => getElementLabel(el, locale));

  const missingNote =
    missingList.length > 0 && positions.length >= 3
      ? locale === 'vi'
        ? ` Để giữ cân bằng, hãy chủ động bồi đắp thêm phẩm chất của ${missingList.join(' và ')}.`
        : ` To stay balanced, consciously invite more ${missingList.join(' and ')} energy into your approach.`
      : '';

  const anchorSentence =
    locale === 'vi'
      ? `Hướng hội tụ qua lá cuối ${finalCard.cardName} (${finalCard.orientationLabel}) ở vị trí ${finalCard.positionLabel}: ${finalCard.advice}`
      : `Converging through ${finalCard.cardName} (${finalCard.orientationLabel}) in ${finalCard.positionLabel}: ${finalCard.advice}`;

  const pacingNote = reversed.allReversed
    ? locale === 'vi'
      ? ' Ưu tiên sự lắng đọng, rà soát ranh giới và hành động từng bước nhỏ có chủ đích.'
      : ' Prioritize reflection, boundary checks, and one deliberate step at a time.'
    : '';

  return `${anchorSentence}${missingNote}${pacingNote}`.trim();
}

function buildHeadline(
  spread: SpreadDefinition,
  topicLabel: string,
  elementDistribution: ElementDistribution,
  reversed: ReversedBalance,
  locale: Locale,
): string {
  const spreadName = spread.name[locale];
  const dominant = elementDistribution.dominantElement;
  const dominantLabel = dominant ? getElementLabel(dominant, locale) : null;

  if (reversed.allReversed) {
    return locale === 'vi'
      ? `${spreadName} · ${topicLabel} — Chiêm Nghiệm Nội Tâm (Toàn Bộ Lá Ngược)`
      : `${spreadName} · ${topicLabel} — Inward Recalibration (All Reversed)`;
  }

  if (dominantLabel && elementDistribution.dominantElements.length === 1) {
    return locale === 'vi'
      ? `${spreadName} · ${topicLabel} — Dòng Chảy ${dominantLabel}`
      : `${spreadName} · ${topicLabel} — ${dominantLabel} Current`;
  }

  return `${spreadName} · ${topicLabel}`;
}

/**
 * Pure deterministic offline Tarot interpretation engine.
 * Combines card identity, upright/reversed state, spread position prompt,
 * active topic, elemental distribution, and Major Arcana ratio in EN or VI.
 */
export function interpretReading(input: InterpretReadingInput): ReadingInterpretation {
  const { spread, drawnCards, topic, locale } = input;
  const question = sanitizeQuestion(input.question ?? '');
  const spreadName = spread.name[locale];
  const topicLabel = getTopicLabel(topic, locale);

  const elementDistribution = computeElementDistribution(drawnCards, locale);
  const majorArcana = computeMajorArcanaAnalysis(drawnCards);
  const reversedBalance = computeReversedBalance(drawnCards);

  const positions = drawnCards.map((entry) => interpretSingleCard(entry, topic, locale));
  const headline = buildHeadline(spread, topicLabel, elementDistribution, reversedBalance, locale);

  if (positions.length === 0) {
    const emptySummary =
      locale === 'vi'
        ? 'Chưa có lá bài nào được rút cho trải bài này.'
        : 'No cards have been drawn for this reading yet.';
    const emptyAdvice = buildOutcomeAdvice(positions, reversedBalance, elementDistribution, locale);
    return {
      locale,
      spreadId: spread.id,
      spreadName,
      topic,
      topicLabel,
      question,
      elementDistribution,
      majorArcana,
      reversedBalance,
      positions,
      headline,
      overallSummary: emptySummary,
      actionableAdvice: emptyAdvice,
      fullTextSummary: emptySummary,
    };
  }

  const questionLead = question
    ? locale === 'vi'
      ? `Đối với câu hỏi "${question}" trong chủ đề ${topicLabel}: `
      : `Regarding "${question}" (${topicLabel}): `
    : locale === 'vi'
      ? `Với trọng tâm ${topicLabel} trong trải bài ${spreadName}: `
      : `Focused on ${topicLabel} within ${spreadName}: `;

  const elementSentence = buildElementNarrative(elementDistribution, locale);
  const majorSentence = buildMajorArcanaNarrative(majorArcana, locale);
  const reversedSentence = buildReversedNarrative(reversedBalance, locale);

  const overallSummary = [
    `${questionLead}${elementSentence}`.trim(),
    majorSentence,
    reversedSentence,
  ]
    .filter((segment) => segment.length > 0)
    .join(' ');

  const actionableAdvice = buildOutcomeAdvice(
    positions,
    reversedBalance,
    elementDistribution,
    locale,
  );

  const fullTextSummary = [
    headline,
    overallSummary,
    actionableAdvice,
    ...positions.map((pos) => pos.narrative),
  ].join('\n\n');

  return {
    locale,
    spreadId: spread.id,
    spreadName,
    topic,
    topicLabel,
    question,
    elementDistribution,
    majorArcana,
    reversedBalance,
    positions,
    headline,
    overallSummary,
    actionableAdvice,
    fullTextSummary,
  };
}
