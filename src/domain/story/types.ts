import type { RitualDrawnCard } from '../tarot/ritual';
import type {
  ArcanaType,
  Element,
  LocalizedText,
  ReadingTopic,
  SpreadId,
  Suit,
} from '../tarot/types';

export type StoryNodeType = 'dialogue' | 'tarot_reading' | 'interpretation_choice' | 'ending';

export type ToneOption = 'direct' | 'gentle' | 'cautionary' | 'encouraging';

export type CardPolarity = 'upright' | 'reversed';

export interface CardResonanceCondition {
  readonly elements?: readonly Element[];
  readonly suits?: readonly Suit[];
  readonly arcana?: ArcanaType;
  readonly polarity?: CardPolarity | 'mixed';
  readonly minMajorCount?: number;
  readonly maxMajorCount?: number;
  readonly minReversedCount?: number;
  readonly minUprightCount?: number;
}

export interface CardAffinityBonus {
  readonly id: string;
  readonly condition: CardResonanceCondition;
  readonly trustDelta: number;
  readonly label: LocalizedText;
}

export interface EnergyReaction {
  readonly id: string;
  readonly condition: CardResonanceCondition;
  readonly text: LocalizedText;
}

export interface StoryChoiceTrustBranch {
  readonly minTrust?: number;
  readonly maxTrust?: number;
  readonly nextNodeId: string;
}

export interface StoryDialogueNode {
  readonly id: string;
  readonly type: 'dialogue';
  readonly speaker: LocalizedText;
  readonly speakerRole?: LocalizedText;
  readonly text: LocalizedText;
  readonly energyReactions?: readonly EnergyReaction[];
  readonly nextNodeId: string;
}

export interface StoryTarotReadingNode {
  readonly id: string;
  readonly type: 'tarot_reading';
  readonly speaker: LocalizedText;
  readonly prompt: LocalizedText;
  readonly spreadId: SpreadId;
  readonly topic: ReadingTopic;
  readonly question: LocalizedText;
  readonly allowReversed: boolean;
  readonly nextNodeId: string;
}

export interface StoryInterpretationChoice {
  readonly id: string;
  readonly tone: ToneOption;
  readonly label: LocalizedText;
  readonly dialogueLine: LocalizedText;
  readonly baseTrustDelta: number;
  readonly affinityBonuses: readonly CardAffinityBonus[];
  readonly npcResponse: LocalizedText;
  readonly npcResponseReactions?: readonly EnergyReaction[];
  readonly nextNodeId: string;
  readonly trustBranches?: readonly StoryChoiceTrustBranch[];
}

export interface StoryInterpretationChoiceNode {
  readonly id: string;
  readonly type: 'interpretation_choice';
  readonly speaker: LocalizedText;
  readonly prompt: LocalizedText;
  readonly energyReactions?: readonly EnergyReaction[];
  readonly choices: readonly StoryInterpretationChoice[];
}

export interface StoryEndingNode {
  readonly id: string;
  readonly type: 'ending';
  readonly endingId: string;
  readonly badge: LocalizedText;
  readonly title: LocalizedText;
  readonly epilogue: LocalizedText;
  readonly clientReflection: LocalizedText;
  readonly reputationReward: number;
}

export type StoryNode =
  StoryDialogueNode | StoryTarotReadingNode | StoryInterpretationChoiceNode | StoryEndingNode;

export interface StoryNpcProfile {
  readonly id: string;
  readonly name: LocalizedText;
  readonly role: LocalizedText;
  readonly portraitKey: string;
  readonly initialTrust: number;
  readonly minTrust: number;
  readonly maxTrust: number;
}

export interface StoryChapter {
  readonly id: string;
  readonly chapterNumber: number;
  readonly title: LocalizedText;
  readonly subtitle: LocalizedText;
  readonly synopsis: LocalizedText;
  readonly npc: StoryNpcProfile;
  readonly startNodeId: string;
  readonly nodes: Readonly<Record<string, StoryNode>>;
}

export interface StoryDrawnCardTag {
  readonly cardId: string;
  readonly cardName: LocalizedText;
  readonly positionLabel: LocalizedText;
  readonly arcana: ArcanaType;
  readonly suit?: Suit;
  readonly element: Element;
  readonly isReversed: boolean;
  readonly keywords: readonly LocalizedText[];
}

export interface StoryReadingSummary {
  readonly totalCards: number;
  readonly majorCount: number;
  readonly minorCount: number;
  readonly uprightCount: number;
  readonly reversedCount: number;
  readonly dominantElement: Element | null;
  readonly elements: readonly Element[];
  readonly suits: readonly Suit[];
  readonly cardTags: readonly StoryDrawnCardTag[];
}

export interface StoryChoiceResolution {
  readonly choiceId: string;
  readonly tone: ToneOption;
  readonly baseTrustDelta: number;
  readonly affinityTrustDelta: number;
  readonly totalTrustDelta: number;
  readonly matchedBonuses: readonly CardAffinityBonus[];
  readonly npcResponse: LocalizedText;
  readonly reactionText: LocalizedText | null;
}

export interface StorySessionState {
  readonly chapter: StoryChapter;
  readonly chapterId: string;
  readonly currentNodeId: string;
  readonly trustScore: number;
  readonly drawnCards: readonly RitualDrawnCard[];
  readonly readingSummary: StoryReadingSummary | null;
  readonly choiceHistory: readonly StoryChoiceResolution[];
  readonly lastResolution: StoryChoiceResolution | null;
  readonly endingId: string | null;
  readonly isComplete: boolean;
}

export interface StoryReputationCalculation {
  readonly endingId: string;
  readonly pointsAwarded: number;
  readonly isFirstCompletion: boolean;
}

export interface StoryGraphValidationResult {
  readonly valid: boolean;
  readonly errors: readonly string[];
  readonly reachableNodeIds: readonly string[];
  readonly reachableEndingIds: readonly string[];
}
