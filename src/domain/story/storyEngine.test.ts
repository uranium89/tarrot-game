import { describe, expect, it } from 'vitest';
import { getCardById } from '../tarot/cards';
import type { RitualDrawnCard } from '../tarot/ritual';
import { getSpreadById } from '../tarot/spreads';
import { PROLOGUE_CHAPTER, PROLOGUE_CHAPTER_ID } from './chapters/prologueClient';
import {
  InvalidStoryTransitionError,
  advanceDialogue,
  buildStoryReadingSummary,
  calculateStoryReputationReward,
  chooseInterpretation,
  getCurrentStoryNode,
  isChapterComplete,
  previewChoiceResonance,
  resolveEnergyReaction,
  startChapter,
  submitReadingResult,
  toStoryProgressRecord,
  validateStoryChapterGraph,
} from './storyEngine';

function makeThreeCardDraw(
  cardSpecs: readonly { readonly id: string; readonly isReversed: boolean }[],
): RitualDrawnCard[] {
  const spread = getSpreadById('three_card_guidance')!;
  return cardSpecs.map((spec, index) => {
    const card = getCardById(spec.id);
    if (!card) {
      throw new Error(`Missing test card "${spec.id}"`);
    }
    const position = spread.positions[index];
    if (!position) {
      throw new Error(`Missing spread position ${index}`);
    }
    return {
      card,
      isReversed: spec.isReversed,
      position,
      isRevealed: true,
    };
  });
}

describe('storyEngine & prologueClient', () => {
  it('validates PROLOGUE_CHAPTER graph integrity with zero broken links or dead ends and all 3 endings reachable', () => {
    const validation = validateStoryChapterGraph(PROLOGUE_CHAPTER);
    expect(validation.errors).toEqual([]);
    expect(validation.valid).toBe(true);
    expect([...validation.reachableEndingIds].sort()).toEqual([
      'bold_leap',
      'clarity',
      'hesitation',
    ]);
    expect(validation.reachableNodeIds.length).toBe(Object.keys(PROLOGUE_CHAPTER.nodes).length);
  });

  it('applies card-energy resonance bonuses accurately to Trust score', () => {
    // Spread 1: Upright Air/Swords + Major Arcana -> strong resonance with Direct
    const airUprightSpread = makeThreeCardDraw([
      { id: 'swords_01_ace', isReversed: false },
      { id: 'major_01_magician', isReversed: false },
      { id: 'pentacles_03_three', isReversed: false },
    ]);

    // Spread 2: Reversed Water/Cups -> no Air/Swords and not >=2 upright
    const waterReversedSpread = makeThreeCardDraw([
      { id: 'cups_02_two', isReversed: true },
      { id: 'cups_05_five', isReversed: true },
      { id: 'cups_13_queen', isReversed: false },
    ]);

    const choiceNode = PROLOGUE_CHAPTER.nodes.first_interpretation;
    if (!choiceNode || choiceNode.type !== 'interpretation_choice') {
      throw new Error('Expected first_interpretation choice node');
    }
    const directChoice = choiceNode.choices.find((c) => c.id === 'choice_1_direct')!;

    const airResonance = previewChoiceResonance(directChoice, airUprightSpread);
    expect(airResonance.affinityTrustDelta).toBe(13); // +8 Air/Swords +5 Upright (>=2)
    expect(airResonance.totalTrustDelta).toBe(19); // +6 base + 13 affinity

    const waterResonance = previewChoiceResonance(directChoice, waterReversedSpread);
    expect(waterResonance.affinityTrustDelta).toBe(0);
    expect(waterResonance.totalTrustDelta).toBe(6);

    // Run through state machine and verify Trust score matches
    let stateA = startChapter(PROLOGUE_CHAPTER);
    stateA = advanceDialogue(stateA);
    stateA = advanceDialogue(stateA);
    stateA = submitReadingResult(stateA, airUprightSpread);
    stateA = chooseInterpretation(stateA, 'choice_1_direct');
    expect(stateA.trustScore).toBe(50 + 19);

    let stateB = startChapter(PROLOGUE_CHAPTER);
    stateB = advanceDialogue(stateB);
    stateB = advanceDialogue(stateB);
    stateB = submitReadingResult(stateB, waterReversedSpread);
    stateB = chooseInterpretation(stateB, 'choice_1_direct');
    expect(stateB.trustScore).toBe(50 + 6);
  });

  it('reacts dynamically to Major Arcana vs Minor suit energy and upright/reversed balance', () => {
    const highMajorReversed = makeThreeCardDraw([
      { id: 'major_00_fool', isReversed: true },
      { id: 'major_12_hanged_man', isReversed: true },
      { id: 'swords_03_three', isReversed: false },
    ]);
    const minorUpright = makeThreeCardDraw([
      { id: 'wands_03_three', isReversed: false },
      { id: 'pentacles_08_eight', isReversed: false },
      { id: 'cups_06_six', isReversed: false },
    ]);

    const choiceNode = PROLOGUE_CHAPTER.nodes.first_interpretation;
    if (!choiceNode || choiceNode.type !== 'interpretation_choice') {
      throw new Error('Expected first_interpretation');
    }

    const majorReaction = resolveEnergyReaction(choiceNode.energyReactions, highMajorReversed);
    const minorReaction = resolveEnergyReaction(choiceNode.energyReactions, minorUpright);

    expect(majorReaction?.en).toContain('Major Arcana');
    expect(minorReaction?.en).toContain('Practical suits standing upright');

    const summary = buildStoryReadingSummary(highMajorReversed);
    expect(summary.majorCount).toBe(2);
    expect(summary.minorCount).toBe(1);
    expect(summary.reversedCount).toBe(2);
    expect(summary.uprightCount).toBe(1);
  });

  it('reaches all 3 endings (Clarity, Hesitation, Bold Leap) through valid playthroughs', () => {
    const spread = makeThreeCardDraw([
      { id: 'wands_01_ace', isReversed: false },
      { id: 'major_19_sun', isReversed: false },
      { id: 'swords_14_king', isReversed: false },
    ]);

    const playToEnding = (firstChoiceId: string, secondChoiceId: string) => {
      let state = startChapter(PROLOGUE_CHAPTER);
      expect(getCurrentStoryNode(state).id).toBe('opening_arrival');
      state = advanceDialogue(state);
      expect(getCurrentStoryNode(state).id).toBe('opening_consultation');
      state = advanceDialogue(state);
      expect(getCurrentStoryNode(state).type).toBe('tarot_reading');
      state = submitReadingResult(state, spread);
      expect(getCurrentStoryNode(state).id).toBe('first_interpretation');
      state = chooseInterpretation(state, firstChoiceId);
      expect(getCurrentStoryNode(state).id).toBe('beat_two_follow_up');
      state = advanceDialogue(state);
      expect(getCurrentStoryNode(state).id).toBe('second_interpretation');
      state = chooseInterpretation(state, secondChoiceId);
      expect(isChapterComplete(state)).toBe(true);
      return state;
    };

    const clarityState = playToEnding('choice_1_direct', 'choice_2_direct');
    expect(clarityState.endingId).toBe('clarity');

    const hesitationState = playToEnding('choice_1_cautionary', 'choice_2_cautionary');
    expect(hesitationState.endingId).toBe('hesitation');

    const boldLeapState = playToEnding('choice_1_encouraging', 'choice_2_encouraging');
    expect(boldLeapState.endingId).toBe('bold_leap');
  });

  it('awards Reputation reward idempotently on first completion only', () => {
    const spread = makeThreeCardDraw([
      { id: 'swords_01_ace', isReversed: false },
      { id: 'pentacles_03_three', isReversed: false },
      { id: 'major_08_strength', isReversed: false },
    ]);

    const completeRun = (choice2: string) => {
      let s = startChapter(PROLOGUE_CHAPTER);
      s = advanceDialogue(s);
      s = advanceDialogue(s);
      s = submitReadingResult(s, spread);
      s = chooseInterpretation(s, 'choice_1_direct');
      s = advanceDialogue(s);
      return chooseInterpretation(s, choice2);
    };

    const firstFinish = completeRun('choice_2_direct');
    const firstReward = calculateStoryReputationReward(firstFinish, null);
    expect(firstReward).toEqual({
      endingId: 'clarity',
      pointsAwarded: 40,
      isFirstCompletion: true,
    });

    const savedProgress = toStoryProgressRecord(firstFinish, null, '2026-03-01T10:00:00.000Z');
    expect(savedProgress).toEqual({
      chapterId: PROLOGUE_CHAPTER_ID,
      currentNodeId: 'ending_clarity',
      trustScore: firstFinish.trustScore,
      endingId: 'clarity',
      completedAt: '2026-03-01T10:00:00.000Z',
    });

    // Replaying the same or an alternate ending does not re-award the first-completion bonus
    const replayFinish = completeRun('choice_2_encouraging');
    const replayReward = calculateStoryReputationReward(replayFinish, savedProgress);
    expect(replayReward).toEqual({
      endingId: 'bold_leap',
      pointsAwarded: 0,
      isFirstCompletion: false,
    });

    const replayProgress = toStoryProgressRecord(
      replayFinish,
      savedProgress,
      '2026-03-02T12:00:00.000Z',
    );
    expect(replayProgress.completedAt).toBe('2026-03-01T10:00:00.000Z');
    expect(replayProgress.endingId).toBe('bold_leap');
  });

  it('throws InvalidStoryTransitionError on invalid state transitions', () => {
    const state = startChapter(PROLOGUE_CHAPTER);
    expect(() => submitReadingResult(state, [])).toThrow(InvalidStoryTransitionError);
    expect(() => chooseInterpretation(state, 'choice_1_direct')).toThrow(
      InvalidStoryTransitionError,
    );
    expect(() => calculateStoryReputationReward(state, null)).toThrow(InvalidStoryTransitionError);
  });
});
