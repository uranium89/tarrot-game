export type ArcanaType = 'major' | 'minor';

export type Suit = 'wands' | 'cups' | 'swords' | 'pentacles';

export type Element = 'fire' | 'water' | 'air' | 'earth' | 'spirit';

export type ReadingTopic = 'general' | 'love' | 'career' | 'finance' | 'inner_growth';

export type TopicNuanceKey = Exclude<ReadingTopic, 'general'>;

export type Locale = 'vi' | 'en';

export interface LocalizedText {
  readonly en: string;
  readonly vi: string;
}

export interface TarotCardMeaning {
  readonly keywords: readonly LocalizedText[];
  readonly summary: LocalizedText;
  readonly topics: Readonly<Record<TopicNuanceKey, LocalizedText>>;
  readonly advice: LocalizedText;
  readonly symbolism: LocalizedText;
}

export interface TarotCard {
  readonly id: string;
  readonly number: number;
  readonly arcana: ArcanaType;
  readonly suit?: Suit;
  readonly element: Element;
  readonly name: LocalizedText;
  readonly imageKey: string;
  readonly upright: TarotCardMeaning;
  readonly reversed: TarotCardMeaning;
}

export type SpreadId =
  | 'daily_one'
  | 'three_card_timeline'
  | 'three_card_guidance'
  | 'five_card_decision'
  | 'celtic_cross';

export interface SpreadPosition {
  readonly index: number;
  readonly label: LocalizedText;
  readonly promptHint: LocalizedText;
  readonly x: number;
  readonly y: number;
  readonly rotationDeg: number;
}

export interface SpreadDefinition {
  readonly id: SpreadId;
  readonly name: LocalizedText;
  readonly description: LocalizedText;
  readonly cardCount: number;
  readonly positions: readonly SpreadPosition[];
}
