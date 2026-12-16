import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronRight,
  Compass,
  Eye,
  FastForward,
  HeartHandshake,
  Layers,
  RotateCcw,
  Scissors,
  ScrollText,
  ShieldAlert,
  Shuffle,
  Sparkles,
  Zap,
} from 'lucide-react';
import { t, type TranslationKey } from '@domain/i18n/dictionary';
import {
  createDefaultProfile,
  type PersistenceRepository,
  type StoryProgressRecord,
  type UserProfileState,
} from '@domain/persistence/types';
import { PROLOGUE_CHAPTER } from '@domain/story/chapters/prologueClient';
import {
  advanceDialogue,
  calculateStoryReputationReward,
  chooseInterpretation,
  getCurrentStoryNode,
  isChapterComplete,
  previewChoiceResonance,
  resolveEnergyReaction,
  startChapter,
  submitReadingResult,
  toStoryProgressRecord,
} from '@domain/story/storyEngine';
import type {
  StoryChoiceResolution,
  StoryInterpretationChoice,
  StoryReputationCalculation,
  StorySessionState,
  ToneOption,
} from '@domain/story/types';
import { getElementLabel, interpretReading } from '@domain/tarot/interpreter';
import type { RitualDrawnCard, RitualPhase, RitualState } from '@domain/tarot/ritual';
import { getSpreadById } from '@domain/tarot/spreads';
import type { Locale, Suit } from '@domain/tarot/types';
import type { TarotTableController, TarotTableSfxKey } from '@game/TarotTableScene';
import { audioManager, type AudioManager } from '@services/audio/AudioManager';
import { createReadingId, persistCompletedReading } from '@services/storage/readingPersistence';
import { PixiTableCanvas } from '@ui/components/PixiTableCanvas';

export interface StoryModeViewProps {
  readonly repository: PersistenceRepository;
  readonly locale: Locale;
  readonly profile: UserProfileState | null;
  readonly audio?: AudioManager;
  readonly cardBackId?: string;
  readonly tableclothId?: string;
  readonly onProfileUpdate: (nextProfile: UserProfileState) => void;
  readonly onBackToTable?: () => void;
  readonly onOpenJournal?: () => void;
}

const SUIT_KEY_MAP: Readonly<Record<Suit, TranslationKey>> = {
  wands: 'suit.wands',
  cups: 'suit.cups',
  swords: 'suit.swords',
  pentacles: 'suit.pentacles',
};

function renderToneIcon(tone: ToneOption) {
  const props = { className: 'h-3.5 w-3.5 shrink-0', 'aria-hidden': true as const };
  switch (tone) {
    case 'direct':
      return <Compass {...props} />;
    case 'gentle':
      return <HeartHandshake {...props} />;
    case 'cautionary':
      return <ShieldAlert {...props} />;
    case 'encouraging':
      return <Zap {...props} />;
  }
}

function getToneLabel(tone: ToneOption, locale: Locale): string {
  if (locale === 'vi') {
    switch (tone) {
      case 'direct':
        return 'Thẳng Thắn';
      case 'gentle':
        return 'Nhẹ Nhàng';
      case 'cautionary':
        return 'Cảnh Báo';
      case 'encouraging':
        return 'Khích Lệ';
    }
  }
  switch (tone) {
    case 'direct':
      return 'Direct';
    case 'gentle':
      return 'Gentle';
    case 'cautionary':
      return 'Cautionary';
    case 'encouraging':
      return 'Encouraging';
  }
}

function WatchmakerPortraitSvg({ label }: { readonly label: string }) {
  return (
    <svg
      viewBox="0 0 180 210"
      role="img"
      aria-label={label}
      className="h-44 w-36 shrink-0 border-2 border-[#231b15] bg-[#efe3c6] shadow-[3px_3px_0_#231b15]"
    >
      <defs>
        <pattern id="engraving-hatch" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 6 L6 0 M-1 1 L1 -1 M5 7 L7 5" stroke="#cbb892" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="180" height="210" fill="#f7eed7" />
      <rect
        x="8"
        y="8"
        width="164"
        height="194"
        fill="url(#engraving-hatch)"
        stroke="#231b15"
        strokeWidth="1.5"
      />
      <path
        d="M22 86 A68 68 0 0 1 158 86"
        fill="none"
        stroke="#7c5822"
        strokeWidth="1.5"
        strokeDasharray="3 2"
      />
      <circle cx="90" cy="48" r="26" fill="#faf4e4" stroke="#7c5822" strokeWidth="1.5" />
      <circle
        cx="90"
        cy="48"
        r="18"
        fill="none"
        stroke="#231b15"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      <path
        d="M90 32 L90 48 L101 54"
        fill="none"
        stroke="#231b15"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Interlocking gear motif */}
      <circle cx="42" cy="154" r="16" fill="#efe3c6" stroke="#7c5822" strokeWidth="1.4" />
      <circle cx="42" cy="154" r="6" fill="#faf4e4" stroke="#231b15" strokeWidth="1.2" />
      <circle cx="138" cy="156" r="14" fill="#efe3c6" stroke="#7c5822" strokeWidth="1.4" />
      <circle cx="138" cy="156" r="5" fill="#faf4e4" stroke="#231b15" strokeWidth="1.2" />
      {/* Engraved horologist silhouette */}
      <path
        d="M52 194 C54 152 68 136 90 136 C112 136 126 152 128 194 Z"
        fill="#2e231b"
        stroke="#231b15"
        strokeWidth="1.5"
      />
      <path d="M76 136 L90 162 L104 136" fill="#faf4e4" stroke="#231b15" strokeWidth="1.2" />
      <ellipse cx="90" cy="100" rx="22" ry="26" fill="#f3e5c8" stroke="#231b15" strokeWidth="1.8" />
      {/* Hair & beard lines */}
      <path
        d="M68 92 C69 72 111 72 112 92 C104 82 76 82 68 92 Z"
        fill="#3a2c22"
        stroke="#231b15"
        strokeWidth="1.2"
      />
      <path
        d="M71 108 C75 128 105 128 109 108 C100 118 80 118 71 108 Z"
        fill="#4b3c2d"
        stroke="#231b15"
        strokeWidth="1.1"
      />
      {/* Brass watchmaker loupe */}
      <circle
        cx="101"
        cy="97"
        r="7.5"
        fill="#e6be68"
        fillOpacity="0.45"
        stroke="#7c5822"
        strokeWidth="2"
      />
      <circle cx="79" cy="97" r="2.2" fill="#231b15" />
      <circle cx="101" cy="97" r="2.2" fill="#231b15" />
      <path
        d="M84 111 Q90 114 96 111"
        fill="none"
        stroke="#231b15"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <rect
        x="20"
        y="182"
        width="140"
        height="16"
        fill="#faf4e4"
        stroke="#231b15"
        strokeWidth="1.2"
      />
      <text
        x="90"
        y="193"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="1.6"
        fill="#231b15"
      >
        BRASS QUARTER · CH.0
      </text>
    </svg>
  );
}

export function StoryModeView({
  repository,
  locale,
  profile,
  audio = audioManager,
  cardBackId = 'classic_ivory',
  tableclothId = 'emerald_baize',
  onProfileUpdate,
  onBackToTable,
  onOpenJournal,
}: StoryModeViewProps) {
  const chapter = PROLOGUE_CHAPTER;
  const controllerRef = useRef<TarotTableController | null>(null);
  const persistedReadingIdRef = useRef<string | null>(null);

  const [session, setSession] = useState<StorySessionState>(() => startChapter(chapter));
  const [savedProgress, setSavedProgress] = useState<StoryProgressRecord | null>(null);
  const [pendingReply, setPendingReply] = useState<StoryChoiceResolution | null>(null);
  const [endingReward, setEndingReward] = useState<StoryReputationCalculation | null>(null);
  const [persistError, setPersistError] = useState<string | null>(null);

  // Live PixiJS reading node state
  const [ritualPhase, setRitualPhase] = useState<RitualPhase>('idle');
  const [tableDrawnCards, setTableDrawnCards] = useState<readonly RitualDrawnCard[]>([]);
  const [remainingToPick, setRemainingToPick] = useState<number>(3);
  const [isSavingReading, setIsSavingReading] = useState(false);

  // Skippable typewriter reveal state
  const [revealedChars, setRevealedChars] = useState(0);

  const currentNode = useMemo(() => getCurrentStoryNode(session), [session]);

  const effectiveProfile = useMemo(
    () => profile ?? { ...createDefaultProfile(), preferredLocale: locale },
    [profile, locale],
  );

  const activeDialogueText = useMemo(() => {
    if (pendingReply) {
      const parts = [pendingReply.npcResponse[locale]];
      if (pendingReply.reactionText) {
        parts.push(pendingReply.reactionText[locale]);
      }
      return parts.join(' ');
    }
    if (currentNode.type === 'dialogue') {
      const reaction = resolveEnergyReaction(currentNode.energyReactions, session.drawnCards);
      return reaction
        ? `${currentNode.text[locale]} ${reaction[locale]}`
        : currentNode.text[locale];
    }
    if (currentNode.type === 'interpretation_choice') {
      const reaction = resolveEnergyReaction(currentNode.energyReactions, session.drawnCards);
      return reaction
        ? `${reaction[locale]} ${currentNode.prompt[locale]}`
        : currentNode.prompt[locale];
    }
    if (currentNode.type === 'tarot_reading') {
      return currentNode.prompt[locale];
    }
    return '';
  }, [pendingReply, currentNode, locale, session.drawnCards]);

  useEffect(() => {
    audio.init();
  }, [audio]);

  useEffect(() => {
    let cancelled = false;
    void repository
      .listStoryProgress()
      .then((records) => {
        if (cancelled) {
          return;
        }
        const match = records.find((item) => item.chapterId === chapter.id) ?? null;
        setSavedProgress(match);
      })
      .catch(() => {
        // Non-fatal: Story Mode remains playable offline even if initial load fails.
      });
    return () => {
      cancelled = true;
    };
  }, [repository, chapter.id]);

  // Typewriter reveal effect
  useEffect(() => {
    if (!activeDialogueText) {
      setRevealedChars(0);
      return;
    }
    setRevealedChars(0);
    const intervalId = window.setInterval(() => {
      setRevealedChars((prev) => {
        const next = prev + 3;
        if (next >= activeDialogueText.length) {
          window.clearInterval(intervalId);
          return activeDialogueText.length;
        }
        return next;
      });
    }, 18);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [activeDialogueText]);

  const isTyping = activeDialogueText.length > 0 && revealedChars < activeDialogueText.length;
  const visibleDialogueText = isTyping
    ? activeDialogueText.slice(0, revealedChars)
    : activeDialogueText;

  const playUiClick = useCallback(() => {
    audio.unlock();
    audio.playSfx('sfx_ui_click');
  }, [audio]);

  const handleTableSfx = useCallback(
    (key: TarotTableSfxKey) => {
      audio.unlock();
      audio.playSfx(key);
    },
    [audio],
  );

  const persistProgressSnapshot = useCallback(
    async (nextSession: StorySessionState, previous: StoryProgressRecord | null) => {
      const record = toStoryProgressRecord(nextSession, previous);
      try {
        await repository.saveStoryProgress(record);
        setSavedProgress(record);
      } catch (err) {
        setPersistError(err instanceof Error ? err.message : 'Failed to save story progress.');
      }
    },
    [repository],
  );

  const handleSkipTypewriter = () => {
    if (isTyping) {
      setRevealedChars(activeDialogueText.length);
    }
  };

  const handleAdvanceDialogue = () => {
    playUiClick();
    setPersistError(null);
    const nextSession = advanceDialogue(session);
    setSession(nextSession);
    void persistProgressSnapshot(nextSession, savedProgress);
  };

  const handleContinueAfterReply = () => {
    playUiClick();
    setPendingReply(null);
  };

  // Reading node callbacks
  const readingSpread = useMemo(() => {
    if (currentNode.type !== 'tarot_reading') {
      return getSpreadById('three_card_guidance')!;
    }
    return getSpreadById(currentNode.spreadId) ?? getSpreadById('three_card_guidance')!;
  }, [currentNode]);

  const persistStoryReadingOnComplete = useCallback(
    async (state: RitualState, readingId: string) => {
      if (currentNode.type !== 'tarot_reading') {
        return;
      }
      setIsSavingReading(true);
      setPersistError(null);
      try {
        const questionText = currentNode.question[locale];
        const interp = interpretReading({
          spread: state.spread,
          drawnCards: state.drawnCards,
          topic: currentNode.topic,
          locale,
          question: questionText,
        });
        await persistCompletedReading(repository, {
          readingId,
          mode: 'story',
          spreadId: state.spread.id,
          topic: currentNode.topic,
          question: questionText,
          drawnCards: state.drawnCards,
          interpretationSummary: interp.fullTextSummary,
          userNotes: `${chapter.title[locale]} · ${chapter.npc.name[locale]}`,
        });
      } catch (err) {
        setPersistError(err instanceof Error ? err.message : 'Failed to record story reading.');
      } finally {
        setIsSavingReading(false);
      }
    },
    [currentNode, locale, repository, chapter.title, chapter.npc.name],
  );

  const handleRitualPhaseChange = useCallback(
    (phase: RitualPhase, state: RitualState) => {
      setRitualPhase(phase);
      setTableDrawnCards(state.drawnCards);

      if (phase === 'idle') {
        persistedReadingIdRef.current = null;
        setRemainingToPick(state.spread.cardCount);
        return;
      }

      if (phase === 'fanning') {
        setRemainingToPick(Math.max(0, state.spread.cardCount - state.drawnCards.length));
      }

      if (phase === 'complete' && state.drawnCards.length > 0 && !persistedReadingIdRef.current) {
        const readingId = createReadingId();
        persistedReadingIdRef.current = readingId;
        void persistStoryReadingOnComplete(state, readingId);
      }
    },
    [persistStoryReadingOnComplete],
  );

  const handleCardPicked = useCallback(
    (_drawn: RitualDrawnCard, _index: number, remaining: number) => {
      setRemainingToPick(remaining);
      const latest = controllerRef.current?.getState();
      if (latest) {
        setTableDrawnCards(latest.drawnCards);
      }
    },
    [],
  );

  const handleCardFlipped = useCallback(() => {
    const latest = controllerRef.current?.getState();
    if (latest) {
      setTableDrawnCards(latest.drawnCards);
    }
  }, []);

  const handleSubmitReadingToClient = () => {
    if (tableDrawnCards.length === 0) {
      return;
    }
    playUiClick();
    setPersistError(null);
    const nextSession = submitReadingResult(session, tableDrawnCards);
    setSession(nextSession);
    void persistProgressSnapshot(nextSession, savedProgress);
  };

  const handleChooseInterpretation = async (choice: StoryInterpretationChoice) => {
    playUiClick();
    setPersistError(null);

    const previousProgressSnapshot = savedProgress;
    const nextSession = chooseInterpretation(session, choice.id);
    setSession(nextSession);
    setPendingReply(nextSession.lastResolution);

    const nextProgress = toStoryProgressRecord(nextSession, previousProgressSnapshot);

    if (isChapterComplete(nextSession)) {
      const reward = calculateStoryReputationReward(nextSession, previousProgressSnapshot);
      setEndingReward(reward);

      try {
        await repository.saveStoryProgress(nextProgress);
        setSavedProgress(nextProgress);

        if (reward.pointsAwarded > 0) {
          const nowIso = new Date().toISOString();
          const nextProfile: UserProfileState = {
            ...effectiveProfile,
            reputationPoints: effectiveProfile.reputationPoints + reward.pointsAwarded,
            updatedAt: nowIso,
          };
          await repository.saveProfile(nextProfile);
          onProfileUpdate(nextProfile);
        }
      } catch (err) {
        setPersistError(
          err instanceof Error ? err.message : 'Failed to finalize chapter completion.',
        );
      }
      return;
    }

    await persistProgressSnapshot(nextSession, previousProgressSnapshot);
  };

  const handleReplayChapter = () => {
    playUiClick();
    persistedReadingIdRef.current = null;
    setRitualPhase('idle');
    setTableDrawnCards([]);
    setRemainingToPick(3);
    setPendingReply(null);
    setEndingReward(null);
    setPersistError(null);
    setSession(startChapter(chapter));
  };

  const copy =
    locale === 'vi'
      ? {
          eyebrow: 'Chế Độ Cốt Truyện · Khởi Nguyện',
          trustLabel: 'Độ Tin Cậy Khách Hàng',
          previouslyCompleted: 'Đã hoàn thành chương này (thưởng RP lần đầu đã nhận)',
          continueBtn: 'Tiếp Tục',
          skipText: 'Hiện Hết',
          shuffleBtn: 'Xào Bài Cho Julian',
          proceedCutBtn: 'Chuyển Sang Chẻ Bài',
          cutBtn: 'Chẻ Bộ Bài',
          revealNextBtn: 'Lật Lá Tiếp',
          revealAllBtn: 'Lật Tất Cả',
          deliverReadingBtn: 'Luận Giải Cho Julian',
          cardsLeft: 'Số lá còn lại cần rút',
          readingIdleHint: 'Nhấn Xào Bài để thực hiện trải bài Ba Lá Định Hướng cho Julian.',
          readingCompleteHint: 'Cả 3 lá đã lật mở và được lưu vào Nhật Ký (Chế độ Cốt Truyện).',
          drawnSpreadHeading: 'Bối Cảnh 3 Lá Đã Rút',
          resonanceBonus: 'Cộng hưởng bài',
          trustDeltaLabel: 'Độ tin cậy',
          endingSummaryLabel: 'Tổng Kết Chương',
          reputationAwarded: 'Danh Tiếng Nhận Được',
          firstClearNote: 'Thưởng hoàn thành lần đầu đã cộng vào hồ sơ.',
          replayAlreadyClaimed: 'Chơi lại chương đã hoàn thành: 0 RP (đã nhận thưởng lần đầu).',
          replayBtn: 'Chơi Lại Để Mở Kết Cục Khác',
          openJournalBtn: 'Xem Trong Nhật Ký',
          backToTableBtn: 'Về Bàn Trải Bài',
          clientReflectionLabel: 'Lời Nhắn Của Julian',
          savingReading: 'Đang ghi nhận trải bài…',
        }
      : {
          eyebrow: 'Story Campaign · Prologue',
          trustLabel: 'Client Trust',
          previouslyCompleted: 'Chapter cleared previously (first-completion RP already claimed)',
          continueBtn: 'Continue',
          skipText: 'Reveal All Text',
          shuffleBtn: 'Shuffle for Julian',
          proceedCutBtn: 'Proceed to Cut',
          cutBtn: 'Cut the Deck',
          revealNextBtn: 'Reveal Next',
          revealAllBtn: 'Reveal All',
          deliverReadingBtn: 'Deliver Interpretation',
          cardsLeft: 'Cards left to draw',
          readingIdleHint: 'Shuffle the deck to perform the 3-card Guidance spread for Julian.',
          readingCompleteHint: 'All 3 cards revealed and logged to your Journal (Story Mode).',
          drawnSpreadHeading: 'Drawn Spread Tags',
          resonanceBonus: 'Card resonance',
          trustDeltaLabel: 'Trust',
          endingSummaryLabel: 'Chapter Epilogue',
          reputationAwarded: 'Reputation Earned',
          firstClearNote: 'First-completion bonus added to your profile.',
          replayAlreadyClaimed: 'Replay of cleared chapter: 0 RP (first-completion bonus claimed).',
          replayBtn: 'Replay for Alternate Endings',
          openJournalBtn: 'View in Journal',
          backToTableBtn: 'Return to Reading Table',
          clientReflectionLabel: "Julian's Parting Words",
          savingReading: 'Recording reading…',
        };

  return (
    <section
      aria-label={chapter.title[locale]}
      data-testid="story-mode-view"
      className="mx-auto max-w-[1380px] space-y-4"
    >
      {/* Chapter Header + NPC Portrait Card + Trust Meter */}
      <header className="border-2 border-[#231b15] bg-[#faf4e4] p-4 shadow-[5px_5px_0_#231b15]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <WatchmakerPortraitSvg label={chapter.npc.name[locale]} />
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7c5822] uppercase">
                {copy.eyebrow}
              </p>
              <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-wide text-[#231b15]">
                <ScrollText className="h-5 w-5 text-[#7c5822]" aria-hidden="true" />
                <span>{chapter.title[locale]}</span>
              </h2>
              <p className="text-xs font-medium text-[#4b3c2d]">
                {chapter.npc.name[locale]} · {chapter.npc.role[locale]}
              </p>
              <p className="max-w-2xl text-xs leading-relaxed text-[#5c4a38]">
                {chapter.synopsis[locale]}
              </p>
              {savedProgress?.completedAt && (
                <p
                  data-testid="story-previously-completed-badge"
                  className="inline-flex items-center gap-1.5 border border-[#7c5822] bg-[#efe3c6] px-2.5 py-0.5 text-[11px] font-medium text-[#231b15]"
                >
                  <Award className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
                  <span>{copy.previouslyCompleted}</span>
                </p>
              )}
            </div>
          </div>

          {/* Trust Meter */}
          <div className="w-full shrink-0 border-2 border-[#231b15] bg-[#efe3c6] p-3.5 shadow-[3px_3px_0_#231b15] md:w-72">
            <div className="flex items-center justify-between text-xs font-semibold text-[#231b15]">
              <span className="tracking-wider uppercase">{copy.trustLabel}</span>
              <span data-testid="story-trust-score">
                {session.trustScore} / {chapter.npc.maxTrust}
              </span>
            </div>
            <div
              role="progressbar"
              aria-label={copy.trustLabel}
              aria-valuenow={session.trustScore}
              aria-valuemin={chapter.npc.minTrust}
              aria-valuemax={chapter.npc.maxTrust}
              className="mt-2 h-3 w-full overflow-hidden border border-[#231b15] bg-[#faf4e4]"
            >
              <div
                className="h-full bg-[#1f5c44] transition-all duration-300"
                style={{ width: `${session.trustScore}%` }}
              />
            </div>
            {session.lastResolution && (
              <p
                data-testid="story-last-trust-delta"
                className="mt-2 text-[11px] font-semibold text-[#7c5822]"
              >
                {copy.trustDeltaLabel}:{' '}
                {session.lastResolution.totalTrustDelta >= 0
                  ? `+${session.lastResolution.totalTrustDelta}`
                  : session.lastResolution.totalTrustDelta}
                {session.lastResolution.matchedBonuses.length > 0 && (
                  <span className="ml-1 font-normal text-[#4b3c2d]">
                    ({session.lastResolution.matchedBonuses.map((b) => b.label[locale]).join(', ')})
                  </span>
                )}
              </p>
            )}
          </div>
        </div>
      </header>

      {persistError && (
        <div
          role="alert"
          className="border-2 border-[#7f1d1d] bg-[#fef2f2] px-4 py-2.5 text-xs font-medium text-[#7f1d1d]"
        >
          {persistError}
        </div>
      )}

      {/* Pending NPC Reply Beat after making an interpretation choice */}
      {pendingReply ? (
        <div
          data-testid="story-npc-reply-panel"
          onClick={handleSkipTypewriter}
          className="border-2 border-[#231b15] bg-[#faf4e4] p-5 shadow-[5px_5px_0_#231b15]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#231b15]/20 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="border border-[#231b15] bg-[#231b15] px-2 py-0.5 text-[11px] font-semibold text-[#faf4e4] uppercase">
                {chapter.npc.name[locale]}
              </span>
              <span className="border border-[#7c5822] bg-[#efe3c6] px-2 py-0.5 text-[11px] font-semibold text-[#231b15]">
                {getToneLabel(pendingReply.tone, locale)} ·{' '}
                {pendingReply.totalTrustDelta >= 0
                  ? `+${pendingReply.totalTrustDelta}`
                  : pendingReply.totalTrustDelta}{' '}
                {copy.trustDeltaLabel}
              </span>
            </div>
            {isTyping && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSkipTypewriter();
                }}
                className="inline-flex cursor-pointer items-center gap-1 border border-[#231b15]/60 bg-[#efe3c6] px-2.5 py-1 text-[11px] font-semibold uppercase hover:bg-[#e5d4ad]"
              >
                <FastForward className="h-3 w-3" aria-hidden="true" />
                <span>{copy.skipText}</span>
              </button>
            )}
          </div>

          <p
            data-testid="story-dialogue-text"
            className="mt-4 min-h-[4.5rem] text-base leading-relaxed text-[#231b15]"
          >
            {visibleDialogueText}
          </p>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              data-testid="story-continue-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleContinueAfterReply();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#231b15] px-4 py-2 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23]"
            >
              <span>{copy.continueBtn}</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : currentNode.type === 'dialogue' ? (
        <div
          data-testid="story-dialogue-panel"
          onClick={handleSkipTypewriter}
          className="border-2 border-[#231b15] bg-[#faf4e4] p-5 shadow-[5px_5px_0_#231b15]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#231b15]/20 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="border border-[#231b15] bg-[#231b15] px-2 py-0.5 text-[11px] font-semibold text-[#faf4e4] uppercase">
                {currentNode.speaker[locale]}
              </span>
              {currentNode.speakerRole && (
                <span className="text-xs text-[#6d5943]">{currentNode.speakerRole[locale]}</span>
              )}
            </div>
            {isTyping && (
              <button
                type="button"
                data-testid="story-skip-typewriter-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSkipTypewriter();
                }}
                className="inline-flex cursor-pointer items-center gap-1 border border-[#231b15]/60 bg-[#efe3c6] px-2.5 py-1 text-[11px] font-semibold uppercase hover:bg-[#e5d4ad]"
              >
                <FastForward className="h-3 w-3" aria-hidden="true" />
                <span>{copy.skipText}</span>
              </button>
            )}
          </div>

          <p
            data-testid="story-dialogue-text"
            className="mt-4 min-h-[4.5rem] text-base leading-relaxed text-[#231b15]"
          >
            {visibleDialogueText}
          </p>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              data-testid="story-continue-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleAdvanceDialogue();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#231b15] px-4 py-2 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23]"
            >
              <span>{copy.continueBtn}</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : currentNode.type === 'tarot_reading' ? (
        <div
          data-testid="story-reading-panel"
          className="flex h-[560px] flex-col overflow-hidden border-2 border-[#231b15] bg-[#0a1712] shadow-[6px_6px_0_#231b15]"
        >
          {/* Story Table HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#231b15] bg-[#faf4e4] px-4 py-2.5 text-[#231b15]">
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 border border-[#231b15] bg-[#efe3c6] px-2 py-0.5 text-[11px] font-semibold uppercase">
                  <Layers className="h-3 w-3 text-[#7c5822]" aria-hidden="true" />
                  <span>{readingSpread.name[locale]}</span>
                </span>
                <span className="text-xs font-medium text-[#4b3c2d]">
                  {currentNode.question[locale]}
                </span>
              </div>
              <p className="text-xs text-[#5c4a38]">
                {ritualPhase === 'idle' && copy.readingIdleHint}
                {ritualPhase === 'fanning' &&
                  `${copy.cardsLeft}: ${remainingToPick} (${tableDrawnCards.length}/${readingSpread.cardCount})`}
                {ritualPhase === 'complete' &&
                  (isSavingReading ? copy.savingReading : copy.readingCompleteHint)}
                {ritualPhase !== 'idle' &&
                  ritualPhase !== 'fanning' &&
                  ritualPhase !== 'complete' &&
                  currentNode.prompt[locale]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {ritualPhase === 'idle' && (
                <button
                  type="button"
                  data-testid="story-shuffle-btn"
                  onClick={() => {
                    playUiClick();
                    controllerRef.current?.triggerShuffle();
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#231b15] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase hover:bg-[#3a2d23]"
                >
                  <Shuffle className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
                  <span>{copy.shuffleBtn}</span>
                </button>
              )}

              {ritualPhase === 'shuffling' && (
                <button
                  type="button"
                  onClick={() => {
                    playUiClick();
                    controllerRef.current?.proceedToCut();
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#efe3c6] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase hover:bg-[#e5d4ad]"
                >
                  <Scissors className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
                  <span>{copy.proceedCutBtn}</span>
                </button>
              )}

              {ritualPhase === 'cutting' && (
                <button
                  type="button"
                  onClick={() => {
                    playUiClick();
                    controllerRef.current?.performCut(0.5);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#231b15] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase hover:bg-[#3a2d23]"
                >
                  <Scissors className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
                  <span>{copy.cutBtn}</span>
                </button>
              )}

              {ritualPhase === 'revealing' && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      playUiClick();
                      controllerRef.current?.revealNextCard();
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#efe3c6] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase hover:bg-[#e5d4ad]"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
                    <span>{copy.revealNextBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playUiClick();
                      controllerRef.current?.revealAllCards();
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#231b15] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase hover:bg-[#3a2d23]"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
                    <span>{copy.revealAllBtn}</span>
                  </button>
                </>
              )}

              {ritualPhase === 'complete' && tableDrawnCards.length > 0 && (
                <button
                  type="button"
                  data-testid="story-deliver-reading-btn"
                  disabled={isSavingReading}
                  onClick={handleSubmitReadingToClient}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#1f5c44] px-4 py-1.5 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase hover:bg-[#184936] disabled:opacity-60"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
                  <span>{copy.deliverReadingBtn}</span>
                </button>
              )}
            </div>
          </div>

          <div className="relative flex-1 overflow-hidden">
            <PixiTableCanvas
              spreadId={currentNode.spreadId}
              locale={locale}
              allowReversed={currentNode.allowReversed}
              cardBackId={cardBackId}
              tableclothId={tableclothId}
              onReady={(controller) => {
                controllerRef.current = controller;
              }}
              onRitualPhaseChange={handleRitualPhaseChange}
              onCardPicked={handleCardPicked}
              onCardFlipped={handleCardFlipped}
              onSfx={handleTableSfx}
            />
          </div>
        </div>
      ) : currentNode.type === 'interpretation_choice' ? (
        <div data-testid="story-choice-panel" className="space-y-4">
          {/* Drawn Cards Tag Strip */}
          {session.readingSummary && (
            <div
              data-testid="story-drawn-card-tags"
              className="border-2 border-[#231b15] bg-[#efe3c6] p-4 shadow-[4px_4px_0_#231b15]"
            >
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#6d5943] uppercase">
                {copy.drawnSpreadHeading}
              </p>
              <div className="mt-2.5 grid gap-2.5 md:grid-cols-3">
                {session.readingSummary.cardTags.map((tag, idx) => (
                  <div
                    key={`${tag.cardId}-${idx}`}
                    className="border border-[#231b15] bg-[#faf4e4] p-3 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold tracking-wider text-[#7c5822] uppercase">
                        {tag.positionLabel[locale]}
                      </span>
                      <span className="border border-[#231b15]/50 bg-[#efe3c6] px-1.5 py-0.5 text-[10px] font-semibold uppercase">
                        {tag.isReversed
                          ? t(locale, 'reading.reversed')
                          : t(locale, 'reading.upright')}
                      </span>
                    </div>
                    <p className="mt-1 font-semibold text-[#231b15]">{tag.cardName[locale]}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      <span className="border border-[#7c5822]/60 bg-[#fffaf0] px-1.5 py-0.5 text-[10px] text-[#4b3c2d]">
                        {getElementLabel(tag.element, locale)}
                      </span>
                      <span className="border border-[#231b15]/40 bg-[#fffaf0] px-1.5 py-0.5 text-[10px] text-[#4b3c2d]">
                        {tag.suit ? t(locale, SUIT_KEY_MAP[tag.suit]) : t(locale, 'arcana.major')}
                      </span>
                      {tag.keywords.slice(0, 2).map((kw, kIdx) => (
                        <span
                          key={kIdx}
                          className="border border-[#231b15]/25 bg-[#efe3c6]/60 px-1.5 py-0.5 text-[10px] text-[#5c4a38]"
                        >
                          {kw[locale]}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Prompt & Tone Choice Cards */}
          <div className="border-2 border-[#231b15] bg-[#faf4e4] p-5 shadow-[5px_5px_0_#231b15]">
            <p
              data-testid="story-dialogue-text"
              className="text-sm leading-relaxed font-medium text-[#231b15]"
            >
              {activeDialogueText}
            </p>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {currentNode.choices.map((choice) => {
                const resonance = previewChoiceResonance(choice, session.drawnCards);
                return (
                  <button
                    key={choice.id}
                    type="button"
                    data-testid={`story-choice-${choice.id}`}
                    onClick={() => void handleChooseInterpretation(choice)}
                    className="flex cursor-pointer flex-col justify-between border-2 border-[#231b15] bg-[#fffaf0] p-4 text-left shadow-[3px_3px_0_#231b15] transition hover:bg-[#efe3c6]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 border border-[#231b15] bg-[#231b15] px-2 py-0.5 text-[11px] font-semibold text-[#faf4e4] uppercase">
                          {renderToneIcon(choice.tone)}
                          <span>{choice.label[locale]}</span>
                        </span>
                        {resonance.matchedBonuses.length > 0 && (
                          <span
                            data-testid={`story-resonance-${choice.id}`}
                            className="border border-[#7c5822] bg-[#efe3c6] px-2 py-0.5 text-[10px] font-semibold text-[#7c5822]"
                          >
                            {copy.resonanceBonus}: +{resonance.affinityTrustDelta}
                          </span>
                        )}
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#231b15]">
                        {choice.dialogueLine[locale]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Ending Summary Card */
        <div
          data-testid="story-ending-panel"
          className="border-2 border-[#231b15] bg-[#faf4e4] p-6 shadow-[6px_6px_0_#231b15]"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#231b15]/25 pb-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7c5822] uppercase">
                {copy.endingSummaryLabel} · {currentNode.badge[locale]}
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-[#231b15]">
                {currentNode.title[locale]}
              </h3>
            </div>

            <div
              data-testid="story-ending-reputation"
              className="border-2 border-[#231b15] bg-[#231b15] px-4 py-2 text-[#faf4e4] shadow-[3px_3px_0_#7c5822]"
            >
              <p className="text-[10px] tracking-[0.18em] text-[#e6be68] uppercase">
                {copy.reputationAwarded}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-lg font-semibold">
                <Award className="h-4 w-4 text-[#e6be68]" aria-hidden="true" />
                <span>+{endingReward?.pointsAwarded ?? 0} RP</span>
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#231b15]">
            {currentNode.epilogue[locale]}
          </p>

          <blockquote className="mt-4 border-l-4 border-[#7c5822] bg-[#efe3c6]/70 px-4 py-3 text-sm italic text-[#3a2d23]">
            <span className="mb-1 block text-[10px] font-semibold tracking-wider text-[#6d5943] not-italic uppercase">
              {copy.clientReflectionLabel}
            </span>
            {currentNode.clientReflection[locale]}
          </blockquote>

          <p
            data-testid="story-reward-status-note"
            className="mt-3 text-xs font-medium text-[#5c4a38]"
          >
            {endingReward?.isFirstCompletion ? copy.firstClearNote : copy.replayAlreadyClaimed}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-testid="story-replay-btn"
              onClick={handleReplayChapter}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#231b15] px-4 py-2 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase hover:bg-[#3a2d23]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
              <span>{copy.replayBtn}</span>
            </button>

            {onOpenJournal && (
              <button
                type="button"
                onClick={onOpenJournal}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#efe3c6] px-4 py-2 text-xs font-semibold tracking-wider text-[#231b15] uppercase hover:bg-[#e5d4ad]"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
                <span>{copy.openJournalBtn}</span>
              </button>
            )}

            {onBackToTable && (
              <button
                type="button"
                onClick={onBackToTable}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#faf4e4] px-4 py-2 text-xs font-semibold tracking-wider text-[#231b15] uppercase hover:bg-[#efe3c6]"
              >
                <span>{copy.backToTableBtn}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
