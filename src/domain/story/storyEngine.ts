import type { StoryProgressRecord } from '../persistence/types';
import type { RitualDrawnCard } from '../tarot/ritual';
import type { Element, LocalizedText, Suit } from '../tarot/types';
import type {
  CardAffinityBonus,
  CardResonanceCondition,
  EnergyReaction,
  StoryChapter,
  StoryChoiceResolution,
  StoryChoiceTrustBranch,
  StoryDrawnCardTag,
  StoryEndingNode,
  StoryGraphValidationResult,
  StoryInterpretationChoice,
  StoryNode,
  StoryReadingSummary,
  StoryReputationCalculation,
  StorySessionState,
} from './types';

export class InvalidStoryTransitionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidStoryTransitionError';
  }
}

function clampTrust(value: number, chapter: StoryChapter): number {
  return Math.max(chapter.npc.minTrust, Math.min(chapter.npc.maxTrust, Math.round(value)));
}

function resolveNodeOrThrow(chapter: StoryChapter, nodeId: string): StoryNode {
  const node = chapter.nodes[nodeId];
  if (!node) {
    throw new InvalidStoryTransitionError(
      `Unknown story node "${nodeId}" in chapter "${chapter.id}".`,
    );
  }
  return node;
}

export function getCurrentStoryNode(state: StorySessionState): StoryNode {
  return resolveNodeOrThrow(state.chapter, state.currentNodeId);
}

/**
 * Computes structural summary tags (Major vs Minor, upright vs reversed, dominant element,
 * suits, and card keywords) from drawn cards so choices and dialogue can react dynamically.
 */
export function buildStoryReadingSummary(
  drawnCards: readonly RitualDrawnCard[],
): StoryReadingSummary {
  const totalCards = drawnCards.length;
  let majorCount = 0;
  let reversedCount = 0;

  const elementCounts = new Map<Element, number>();
  const elementsSet = new Set<Element>();
  const suitsSet = new Set<Suit>();

  const cardTags: StoryDrawnCardTag[] = drawnCards.map((entry) => {
    const { card, isReversed, position } = entry;
    if (card.arcana === 'major') {
      majorCount += 1;
    }
    if (isReversed) {
      reversedCount += 1;
    }
    elementCounts.set(card.element, (elementCounts.get(card.element) ?? 0) + 1);
    elementsSet.add(card.element);
    if (card.suit) {
      suitsSet.add(card.suit);
    }

    const meaning = isReversed ? card.reversed : card.upright;
    return {
      cardId: card.id,
      cardName: card.name,
      positionLabel: position.label,
      arcana: card.arcana,
      suit: card.suit,
      element: card.element,
      isReversed,
      keywords: meaning.keywords.slice(0, 3),
    };
  });

  let dominantElement: Element | null = null;
  let highestElementCount = 0;
  for (const [element, count] of elementCounts.entries()) {
    if (count > highestElementCount) {
      highestElementCount = count;
      dominantElement = element;
    }
  }

  return {
    totalCards,
    majorCount,
    minorCount: totalCards - majorCount,
    uprightCount: totalCards - reversedCount,
    reversedCount,
    dominantElement,
    elements: Array.from(elementsSet),
    suits: Array.from(suitsSet),
    cardTags,
  };
}

/**
 * Evaluates whether a set of drawn cards satisfies a card-energy resonance condition.
 */
export function evaluateCardResonance(
  condition: CardResonanceCondition,
  drawnCards: readonly RitualDrawnCard[],
): boolean {
  if (drawnCards.length === 0) {
    return false;
  }

  const summary = buildStoryReadingSummary(drawnCards);

  if (condition.elements && condition.elements.length > 0) {
    const matchesElement = drawnCards.some((entry) =>
      condition.elements?.includes(entry.card.element),
    );
    if (!matchesElement) {
      return false;
    }
  }

  if (condition.suits && condition.suits.length > 0) {
    const matchesSuit = drawnCards.some(
      (entry) => entry.card.suit !== undefined && condition.suits?.includes(entry.card.suit),
    );
    if (!matchesSuit) {
      return false;
    }
  }

  if (condition.arcana === 'major' && summary.majorCount === 0) {
    return false;
  }
  if (condition.arcana === 'minor' && summary.minorCount === 0) {
    return false;
  }

  if (condition.polarity === 'upright' && summary.uprightCount <= summary.reversedCount) {
    return false;
  }
  if (condition.polarity === 'reversed' && summary.reversedCount <= summary.uprightCount) {
    return false;
  }
  if (
    condition.polarity === 'mixed' &&
    (summary.uprightCount === 0 || summary.reversedCount === 0)
  ) {
    return false;
  }

  if (condition.minMajorCount !== undefined && summary.majorCount < condition.minMajorCount) {
    return false;
  }
  if (condition.maxMajorCount !== undefined && summary.majorCount > condition.maxMajorCount) {
    return false;
  }
  if (
    condition.minReversedCount !== undefined &&
    summary.reversedCount < condition.minReversedCount
  ) {
    return false;
  }
  if (condition.minUprightCount !== undefined && summary.uprightCount < condition.minUprightCount) {
    return false;
  }

  return true;
}

/**
 * Resolves the first matching dynamic energy reaction line for the drawn spread, if any.
 */
export function resolveEnergyReaction(
  reactions: readonly EnergyReaction[] | undefined,
  drawnCards: readonly RitualDrawnCard[],
): LocalizedText | null {
  if (!reactions || reactions.length === 0 || drawnCards.length === 0) {
    return null;
  }
  const matched = reactions.find((reaction) =>
    evaluateCardResonance(reaction.condition, drawnCards),
  );
  return matched ? matched.text : null;
}

/**
 * Computes matched affinity bonuses and resulting Trust delta for a tone interpretation choice.
 */
export function previewChoiceResonance(
  choice: StoryInterpretationChoice,
  drawnCards: readonly RitualDrawnCard[],
): {
  readonly matchedBonuses: readonly CardAffinityBonus[];
  readonly affinityTrustDelta: number;
  readonly totalTrustDelta: number;
} {
  const matchedBonuses = choice.affinityBonuses.filter((bonus) =>
    evaluateCardResonance(bonus.condition, drawnCards),
  );
  const affinityTrustDelta = matchedBonuses.reduce((sum, bonus) => sum + bonus.trustDelta, 0);
  return {
    matchedBonuses,
    affinityTrustDelta,
    totalTrustDelta: choice.baseTrustDelta + affinityTrustDelta,
  };
}

function resolveNextNodeIdFromChoice(choice: StoryInterpretationChoice, nextTrust: number): string {
  if (choice.trustBranches && choice.trustBranches.length > 0) {
    const matchedBranch = choice.trustBranches.find((branch: StoryChoiceTrustBranch) => {
      const meetsMin = branch.minTrust === undefined || nextTrust >= branch.minTrust;
      const meetsMax = branch.maxTrust === undefined || nextTrust <= branch.maxTrust;
      return meetsMin && meetsMax;
    });
    if (matchedBranch) {
      return matchedBranch.nextNodeId;
    }
  }
  return choice.nextNodeId;
}

/**
 * Starts a fresh Story Mode chapter session from its `startNodeId`.
 */
export function startChapter(chapter: StoryChapter): StorySessionState {
  const startNode = resolveNodeOrThrow(chapter, chapter.startNodeId);
  const endingId = startNode.type === 'ending' ? startNode.endingId : null;

  return {
    chapter,
    chapterId: chapter.id,
    currentNodeId: startNode.id,
    trustScore: clampTrust(chapter.npc.initialTrust, chapter),
    drawnCards: [],
    readingSummary: null,
    choiceHistory: [],
    lastResolution: null,
    endingId,
    isComplete: startNode.type === 'ending',
  };
}

/**
 * Advances past a `'dialogue'` node into its configured `nextNodeId`.
 */
export function advanceDialogue(state: StorySessionState): StorySessionState {
  const currentNode = getCurrentStoryNode(state);
  if (currentNode.type !== 'dialogue') {
    throw new InvalidStoryTransitionError(
      `advanceDialogue requires a "dialogue" node, received "${currentNode.type}" (${currentNode.id}).`,
    );
  }

  const nextNode = resolveNodeOrThrow(state.chapter, currentNode.nextNodeId);
  const endingId = nextNode.type === 'ending' ? nextNode.endingId : null;

  return {
    ...state,
    currentNodeId: nextNode.id,
    endingId,
    isComplete: nextNode.type === 'ending',
  };
}

/**
 * Submits the cards drawn from the PixiJS Tarot reading node and advances to `nextNodeId`.
 */
export function submitReadingResult(
  state: StorySessionState,
  drawnCards: readonly RitualDrawnCard[],
): StorySessionState {
  const currentNode = getCurrentStoryNode(state);
  if (currentNode.type !== 'tarot_reading') {
    throw new InvalidStoryTransitionError(
      `submitReadingResult requires a "tarot_reading" node, received "${currentNode.type}" (${currentNode.id}).`,
    );
  }
  if (drawnCards.length === 0) {
    throw new InvalidStoryTransitionError(
      'submitReadingResult requires at least one drawn Tarot card.',
    );
  }

  const nextNode = resolveNodeOrThrow(state.chapter, currentNode.nextNodeId);
  const readingSummary = buildStoryReadingSummary(drawnCards);
  const endingId = nextNode.type === 'ending' ? nextNode.endingId : null;

  return {
    ...state,
    currentNodeId: nextNode.id,
    drawnCards: [...drawnCards],
    readingSummary,
    endingId,
    isComplete: nextNode.type === 'ending',
  };
}

/**
 * Applies a player's tone-based interpretation choice, calculating Trust delta from
 * base tone shift + card-energy resonance bonuses, and routes to the next node.
 */
export function chooseInterpretation(
  state: StorySessionState,
  choiceId: string,
): StorySessionState {
  const currentNode = getCurrentStoryNode(state);
  if (currentNode.type !== 'interpretation_choice') {
    throw new InvalidStoryTransitionError(
      `chooseInterpretation requires an "interpretation_choice" node, received "${currentNode.type}" (${currentNode.id}).`,
    );
  }

  const choice = currentNode.choices.find((item) => item.id === choiceId);
  if (!choice) {
    throw new InvalidStoryTransitionError(
      `Choice "${choiceId}" does not exist on node "${currentNode.id}".`,
    );
  }

  const resonance = previewChoiceResonance(choice, state.drawnCards);
  const nextTrust = clampTrust(state.trustScore + resonance.totalTrustDelta, state.chapter);
  const nextNodeId = resolveNextNodeIdFromChoice(choice, nextTrust);
  const nextNode = resolveNodeOrThrow(state.chapter, nextNodeId);
  const reactionText = resolveEnergyReaction(choice.npcResponseReactions, state.drawnCards);

  const resolution: StoryChoiceResolution = {
    choiceId: choice.id,
    tone: choice.tone,
    baseTrustDelta: choice.baseTrustDelta,
    affinityTrustDelta: resonance.affinityTrustDelta,
    totalTrustDelta: nextTrust - state.trustScore,
    matchedBonuses: resonance.matchedBonuses,
    npcResponse: choice.npcResponse,
    reactionText,
  };

  const endingId = nextNode.type === 'ending' ? nextNode.endingId : null;

  return {
    ...state,
    currentNodeId: nextNode.id,
    trustScore: nextTrust,
    choiceHistory: [...state.choiceHistory, resolution],
    lastResolution: resolution,
    endingId,
    isComplete: nextNode.type === 'ending',
  };
}

export function isChapterComplete(state: StorySessionState): boolean {
  const currentNode = state.chapter.nodes[state.currentNodeId];
  return Boolean(state.isComplete && currentNode?.type === 'ending');
}

/**
 * Calculates Reputation points idempotently when an ending is reached.
 * First completion of a chapter grants the ending's full `reputationReward`;
 * replaying an already-completed chapter grants 0 so completion bonuses cannot be farmed.
 */
export function calculateStoryReputationReward(
  state: StorySessionState,
  previousProgress?: StoryProgressRecord | null,
): StoryReputationCalculation {
  const currentNode = getCurrentStoryNode(state);
  if (currentNode.type !== 'ending') {
    throw new InvalidStoryTransitionError(
      `Cannot calculate completion Reputation before reaching an ending (current node "${currentNode.id}").`,
    );
  }

  const endingNode: StoryEndingNode = currentNode;
  const alreadyCompleted = Boolean(
    previousProgress &&
    previousProgress.chapterId === state.chapterId &&
    previousProgress.completedAt !== null,
  );

  return {
    endingId: endingNode.endingId,
    pointsAwarded: alreadyCompleted ? 0 : Math.max(0, endingNode.reputationReward),
    isFirstCompletion: !alreadyCompleted,
  };
}

/**
 * Serializes current Story Mode state into a `StoryProgressRecord` suitable for
 * Guest IndexedDB or Supabase `story_progress` persistence.
 * Preserves the original `completedAt` timestamp once a chapter has been completed.
 */
export function toStoryProgressRecord(
  state: StorySessionState,
  previousProgress?: StoryProgressRecord | null,
  nowIso: string = new Date().toISOString(),
): StoryProgressRecord {
  const currentNode = getCurrentStoryNode(state);
  const completedNow = currentNode.type === 'ending' ? nowIso : null;
  const preservedCompletedAt =
    previousProgress && previousProgress.chapterId === state.chapterId
      ? previousProgress.completedAt
      : null;

  return {
    chapterId: state.chapterId,
    currentNodeId: state.currentNodeId,
    trustScore: state.trustScore,
    endingId:
      currentNode.type === 'ending' ? currentNode.endingId : (previousProgress?.endingId ?? null),
    completedAt: preservedCompletedAt ?? completedNow,
  };
}

function getOutgoingNodeIds(node: StoryNode): string[] {
  switch (node.type) {
    case 'dialogue':
    case 'tarot_reading':
      return [node.nextNodeId];
    case 'interpretation_choice': {
      const targets: string[] = [];
      for (const choice of node.choices) {
        targets.push(choice.nextNodeId);
        if (choice.trustBranches) {
          for (const branch of choice.trustBranches) {
            targets.push(branch.nextNodeId);
          }
        }
      }
      return targets;
    }
    case 'ending':
      return [];
  }
}

function assertLocalizedPair(text: LocalizedText, path: string, errors: string[]): void {
  if (!text.en.trim()) {
    errors.push(`Missing English text at ${path}.en`);
  }
  if (!text.vi.trim()) {
    errors.push(`Missing Vietnamese text at ${path}.vi`);
  }
}

/**
 * Validates chapter graph integrity at test/build time:
 * - All referenced `nextNodeId` and `trustBranches` exist
 * - No dead ends on non-ending nodes
 * - Every reachable node can reach at least one ending
 * - Bilingual `en` and `vi` copy is populated
 */
export function validateStoryChapterGraph(chapter: StoryChapter): StoryGraphValidationResult {
  const errors: string[] = [];

  assertLocalizedPair(chapter.title, `chapter(${chapter.id}).title`, errors);
  assertLocalizedPair(chapter.subtitle, `chapter(${chapter.id}).subtitle`, errors);
  assertLocalizedPair(chapter.synopsis, `chapter(${chapter.id}).synopsis`, errors);
  assertLocalizedPair(chapter.npc.name, `chapter(${chapter.id}).npc.name`, errors);
  assertLocalizedPair(chapter.npc.role, `chapter(${chapter.id}).npc.role`, errors);

  if (!chapter.nodes[chapter.startNodeId]) {
    errors.push(`startNodeId "${chapter.startNodeId}" does not exist in chapter.nodes.`);
  }

  for (const [key, node] of Object.entries(chapter.nodes)) {
    if (key !== node.id) {
      errors.push(`Node key "${key}" does not match node.id "${node.id}".`);
    }

    if (node.type === 'dialogue') {
      assertLocalizedPair(node.speaker, `node(${node.id}).speaker`, errors);
      assertLocalizedPair(node.text, `node(${node.id}).text`, errors);
      node.energyReactions?.forEach((reaction, idx) => {
        assertLocalizedPair(reaction.text, `node(${node.id}).energyReactions[${idx}]`, errors);
      });
    } else if (node.type === 'tarot_reading') {
      assertLocalizedPair(node.speaker, `node(${node.id}).speaker`, errors);
      assertLocalizedPair(node.prompt, `node(${node.id}).prompt`, errors);
      assertLocalizedPair(node.question, `node(${node.id}).question`, errors);
    } else if (node.type === 'interpretation_choice') {
      assertLocalizedPair(node.speaker, `node(${node.id}).speaker`, errors);
      assertLocalizedPair(node.prompt, `node(${node.id}).prompt`, errors);
      if (node.choices.length === 0) {
        errors.push(`Choice node "${node.id}" has zero choices (dead end).`);
      }
      node.energyReactions?.forEach((reaction, idx) => {
        assertLocalizedPair(reaction.text, `node(${node.id}).energyReactions[${idx}]`, errors);
      });
      for (const choice of node.choices) {
        assertLocalizedPair(choice.label, `choice(${choice.id}).label`, errors);
        assertLocalizedPair(choice.dialogueLine, `choice(${choice.id}).dialogueLine`, errors);
        assertLocalizedPair(choice.npcResponse, `choice(${choice.id}).npcResponse`, errors);
        choice.affinityBonuses.forEach((bonus, idx) => {
          assertLocalizedPair(bonus.label, `choice(${choice.id}).affinityBonuses[${idx}]`, errors);
        });
        choice.npcResponseReactions?.forEach((reaction, idx) => {
          assertLocalizedPair(
            reaction.text,
            `choice(${choice.id}).npcResponseReactions[${idx}]`,
            errors,
          );
        });
      }
    } else if (node.type === 'ending') {
      assertLocalizedPair(node.badge, `ending(${node.id}).badge`, errors);
      assertLocalizedPair(node.title, `ending(${node.id}).title`, errors);
      assertLocalizedPair(node.epilogue, `ending(${node.id}).epilogue`, errors);
      assertLocalizedPair(node.clientReflection, `ending(${node.id}).clientReflection`, errors);
      if (node.reputationReward < 0) {
        errors.push(`Ending "${node.id}" has negative reputationReward.`);
      }
    }

    const targets = getOutgoingNodeIds(node);
    if (node.type !== 'ending' && targets.length === 0) {
      errors.push(`Non-ending node "${node.id}" has no outgoing transitions (dead end).`);
    }
    for (const targetId of targets) {
      if (!chapter.nodes[targetId]) {
        errors.push(`Node "${node.id}" references missing target node "${targetId}".`);
      }
    }
  }

  // BFS from startNodeId to collect reachable nodes and endings
  const visited = new Set<string>();
  const queue: string[] = chapter.nodes[chapter.startNodeId] ? [chapter.startNodeId] : [];
  const reachableEndingIds = new Set<string>();

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    if (visited.has(currentId)) {
      continue;
    }
    visited.add(currentId);
    const node = chapter.nodes[currentId];
    if (!node) {
      continue;
    }
    if (node.type === 'ending') {
      reachableEndingIds.add(node.endingId);
      continue;
    }
    for (const nextId of getOutgoingNodeIds(node)) {
      if (!visited.has(nextId)) {
        queue.push(nextId);
      }
    }
  }

  // Verify no cycles/subgraphs without an ending
  const canReachEnding = new Set<string>();
  for (const node of Object.values(chapter.nodes)) {
    if (node.type === 'ending') {
      canReachEnding.add(node.id);
    }
  }
  let changed = true;
  while (changed) {
    changed = false;
    for (const node of Object.values(chapter.nodes)) {
      if (canReachEnding.has(node.id)) {
        continue;
      }
      const targets = getOutgoingNodeIds(node);
      if (targets.some((id) => canReachEnding.has(id))) {
        canReachEnding.add(node.id);
        changed = true;
      }
    }
  }

  for (const nodeId of visited) {
    if (!canReachEnding.has(nodeId)) {
      errors.push(`Reachable node "${nodeId}" cannot reach any ending (trap/dead end).`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    reachableNodeIds: Array.from(visited),
    reachableEndingIds: Array.from(reachableEndingIds),
  };
}
