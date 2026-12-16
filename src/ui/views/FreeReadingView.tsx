import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Eye,
  Layers,
  RotateCcw,
  Scissors,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { t } from '@domain/i18n/dictionary';
import type { PersistenceRepository, ReadingRecord } from '@domain/persistence/types';
import {
  ALL_READING_TOPICS,
  MAX_QUESTION_LENGTH,
  getTopicLabel,
  interpretReading,
  sanitizeQuestion,
  sanitizeUserNote,
  type ReadingInterpretation,
} from '@domain/tarot/interpreter';
import type { RitualDrawnCard, RitualPhase, RitualState } from '@domain/tarot/ritual';
import { SPREADS, getSpreadById } from '@domain/tarot/spreads';
import type { Locale, ReadingTopic, SpreadId } from '@domain/tarot/types';
import type { TarotTableController, TarotTableSfxKey } from '@game/TarotTableScene';
import {
  DEFAULT_AI_DAILY_LIMIT,
  getDailyAiQuotaStatus,
  requestAiSynthesis,
} from '@services/ai/aiSynthesisService';
import { audioManager, type AudioManager } from '@services/audio/AudioManager';
import {
  buildReadingRecord,
  createReadingId,
  persistCompletedReading,
} from '@services/storage/readingPersistence';
import {
  getCurrentSession,
  isSupabaseConfigured,
  onAuthStateChange,
} from '@services/supabase/client';
import { PixiTableCanvas } from '@ui/components/PixiTableCanvas';
import { ReadingResultDrawer } from '@ui/components/ReadingResultDrawer';

export interface FreeReadingViewProps {
  readonly repository: PersistenceRepository;
  readonly locale: Locale;
  readonly audio?: AudioManager;
  readonly defaultAllowReversed?: boolean;
  readonly cardBackId?: string;
  readonly tableclothId?: string;
  readonly aiSynthesisSlot?: ReactNode;
  readonly onReadingSaved?: (reading: ReadingRecord) => void;
}

// eslint-disable-next-line no-control-regex
const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/g;

function clampLiveQuestion(raw: string): string {
  return raw.replace(CONTROL_CHARS_RE, ' ').slice(0, MAX_QUESTION_LENGTH);
}

export function FreeReadingView({
  repository,
  locale,
  audio = audioManager,
  defaultAllowReversed = true,
  cardBackId = 'classic_ivory',
  tableclothId = 'emerald_baize',
  aiSynthesisSlot,
  onReadingSaved,
}: FreeReadingViewProps) {
  const controllerRef = useRef<TarotTableController | null>(null);
  const persistedReadingIdRef = useRef<string | null>(null);
  const completedStateRef = useRef<RitualState | null>(null);

  const [spreadId, setSpreadId] = useState<SpreadId>('three_card_timeline');
  const [topic, setTopic] = useState<ReadingTopic>('general');
  const [question, setQuestion] = useState('');
  const [allowReversed, setAllowReversed] = useState(defaultAllowReversed);
  const [isSetupOpen, setIsSetupOpen] = useState(true);

  const [ritualPhase, setRitualPhase] = useState<RitualPhase>('idle');
  const [drawnCards, setDrawnCards] = useState<readonly RitualDrawnCard[]>([]);
  const [remainingToPick, setRemainingToPick] = useState<number>(3);

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null);
  const [notes, setNotes] = useState('');
  const [savedRecord, setSavedRecord] = useState<ReadingRecord | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [remainingAiQuota, setRemainingAiQuota] = useState<number | null>(null);
  const [aiSynthesis, setAiSynthesis] = useState<string | null>(null);
  const [aiProvider, setAiProvider] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiFallbackNotice, setAiFallbackNotice] = useState<string | null>(null);

  useEffect(() => {
    setAllowReversed(defaultAllowReversed);
  }, [defaultAllowReversed]);

  useEffect(() => {
    audio.init();
  }, [audio]);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setIsAuthenticated(false);
      setRemainingAiQuota(null);
      return;
    }

    let cancelled = false;

    const refreshAuthAndQuota = async (hasSession: boolean) => {
      if (cancelled) {
        return;
      }
      setIsAuthenticated(hasSession);
      if (!hasSession) {
        setRemainingAiQuota(null);
        return;
      }
      const quota = await getDailyAiQuotaStatus();
      if (!cancelled && quota) {
        setRemainingAiQuota(quota.remaining);
      }
    };

    void getCurrentSession()
      .then((session) => refreshAuthAndQuota(Boolean(session?.user?.id)))
      .catch(() => {
        if (!cancelled) {
          setIsAuthenticated(false);
          setRemainingAiQuota(null);
        }
      });

    const unsubscribe = onAuthStateChange((_event, session) => {
      void refreshAuthAndQuota(Boolean(session?.user?.id));
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  const activeSpread = useMemo(
    () => getSpreadById(spreadId) ?? SPREADS[1] ?? SPREADS[0]!,
    [spreadId],
  );

  // Recompute deterministic interpretation whenever completed cards, topic, locale, or question update.
  const interpretation: ReadingInterpretation | null = useMemo(() => {
    if (ritualPhase !== 'complete' || drawnCards.length === 0) {
      return null;
    }
    const sourceSpread = completedStateRef.current?.spread ?? activeSpread;
    return interpretReading({
      spread: sourceSpread,
      drawnCards,
      topic,
      locale,
      question,
    });
  }, [ritualPhase, drawnCards, activeSpread, topic, locale, question]);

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

  const persistReadingOnComplete = useCallback(
    async (state: RitualState, readingId: string) => {
      const interp = interpretReading({
        spread: state.spread,
        drawnCards: state.drawnCards,
        topic,
        locale,
        question,
      });

      setIsSaving(true);
      setSaveError(null);
      try {
        const record = await persistCompletedReading(repository, {
          readingId,
          mode: 'free',
          spreadId: state.spread.id,
          topic,
          question,
          drawnCards: state.drawnCards,
          interpretationSummary: interp.fullTextSummary,
          userNotes: notes,
        });
        setSavedRecord(record);
        onReadingSaved?.(record);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to save reading.';
        setSaveError(message);
      } finally {
        setIsSaving(false);
      }
    },
    [repository, topic, locale, question, notes, onReadingSaved],
  );

  const handleRitualPhaseChange = useCallback(
    (phase: RitualPhase, state: RitualState) => {
      setRitualPhase(phase);
      setDrawnCards(state.drawnCards);

      if (phase === 'idle') {
        completedStateRef.current = null;
        persistedReadingIdRef.current = null;
        setRemainingToPick(state.spread.cardCount);
        setSelectedCardIndex(null);
        setSavedRecord(null);
        setIsSaved(false);
        setSaveError(null);
        setNotes('');
        setAiSynthesis(null);
        setAiProvider(null);
        setIsAiLoading(false);
        setAiFallbackNotice(null);
        return;
      }

      setIsSetupOpen(false);

      if (phase === 'fanning') {
        setRemainingToPick(Math.max(0, state.spread.cardCount - state.drawnCards.length));
      }

      if (phase === 'complete' && state.drawnCards.length > 0) {
        completedStateRef.current = state;
        setSelectedCardIndex((prev) => (prev === null ? 0 : prev));
        if (!persistedReadingIdRef.current) {
          const readingId = createReadingId();
          persistedReadingIdRef.current = readingId;
          void persistReadingOnComplete(state, readingId);
        }
      }
    },
    [persistReadingOnComplete],
  );

  const handleCardPicked = useCallback(
    (_drawn: RitualDrawnCard, _index: number, remaining: number) => {
      setRemainingToPick(remaining);
      const latestState = controllerRef.current?.getState();
      if (latestState) {
        setDrawnCards(latestState.drawnCards);
      }
    },
    [],
  );

  const handleCardFlipped = useCallback((_drawn: RitualDrawnCard, index: number) => {
    const latestState = controllerRef.current?.getState();
    if (latestState) {
      setDrawnCards(latestState.drawnCards);
      if (latestState.phase === 'complete') {
        setSelectedCardIndex((prev) => (prev === null ? index : prev));
        setIsDrawerOpen(true);
      }
    }
  }, []);

  const handleCardInspected = useCallback((_drawn: RitualDrawnCard, index: number) => {
    setSelectedCardIndex(index);
    setIsDrawerOpen(true);
  }, []);

  const handleSpreadChange = (nextSpreadId: SpreadId) => {
    playUiClick();
    setSpreadId(nextSpreadId);
    const nextSpread = getSpreadById(nextSpreadId);
    if (nextSpread) {
      setRemainingToPick(nextSpread.cardCount);
    }
    persistedReadingIdRef.current = null;
    completedStateRef.current = null;
    controllerRef.current?.setSpread(nextSpreadId);
  };

  const handleAllowReversedToggle = () => {
    playUiClick();
    setAllowReversed((prev) => !prev);
  };

  const handleStartShuffle = () => {
    audio.unlock();
    playUiClick();
    persistedReadingIdRef.current = null;
    completedStateRef.current = null;
    setSavedRecord(null);
    setIsSaved(false);
    setSaveError(null);
    setAiSynthesis(null);
    setAiProvider(null);
    setIsAiLoading(false);
    setAiFallbackNotice(null);
    setIsSetupOpen(false);
    controllerRef.current?.triggerShuffle();
  };

  const handleNewReading = () => {
    playUiClick();
    setIsDrawerOpen(false);
    setSelectedCardIndex(null);
    setNotes('');
    setSavedRecord(null);
    setIsSaved(false);
    setSaveError(null);
    setAiSynthesis(null);
    setAiProvider(null);
    setIsAiLoading(false);
    setAiFallbackNotice(null);
    persistedReadingIdRef.current = null;
    completedStateRef.current = null;
    setIsSetupOpen(true);
    controllerRef.current?.startNewReading({ spreadId, allowReversed });
  };

  const handleSaveToJournal = async (nextNotes: string) => {
    if (!interpretation) {
      return;
    }
    playUiClick();
    setIsSaving(true);
    setSaveError(null);

    const cleanedNotes = sanitizeUserNote(nextNotes);
    try {
      if (savedRecord) {
        const updatedRecord: ReadingRecord = {
          ...savedRecord,
          question: sanitizeQuestion(question),
          interpretationSummary: interpretation.fullTextSummary,
          userNotes: cleanedNotes,
        };
        await repository.saveReading(updatedRecord);
        setSavedRecord(updatedRecord);
        setIsSaved(true);
        onReadingSaved?.(updatedRecord);
      } else {
        const readingId = persistedReadingIdRef.current ?? createReadingId();
        persistedReadingIdRef.current = readingId;
        const state = completedStateRef.current;
        const record = state
          ? await persistCompletedReading(repository, {
              readingId,
              mode: 'free',
              spreadId: state.spread.id,
              topic,
              question,
              drawnCards: state.drawnCards,
              interpretationSummary: interpretation.fullTextSummary,
              userNotes: cleanedNotes,
            })
          : buildReadingRecord({
              readingId,
              mode: 'free',
              spreadId: activeSpread.id,
              topic,
              question,
              drawnCards,
              interpretationSummary: interpretation.fullTextSummary,
              userNotes: cleanedNotes,
            });
        if (!state) {
          await repository.saveReading(record);
        }
        setSavedRecord(record);
        setIsSaved(true);
        onReadingSaved?.(record);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save reading.';
      setSaveError(message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleRequestAiSynthesis = async () => {
    if (!interpretation || isAiLoading) {
      return;
    }
    playUiClick();
    setIsAiLoading(true);
    setAiFallbackNotice(null);

    try {
      const sourceSpread = completedStateRef.current?.spread ?? activeSpread;
      const result = await requestAiSynthesis({
        readingId: savedRecord?.id ?? persistedReadingIdRef.current ?? undefined,
        spreadId: sourceSpread.id,
        spreadName: sourceSpread.name[locale],
        topic,
        locale,
        question,
        drawnCards,
      });

      if (result.status === 'success' && result.synthesis) {
        setAiSynthesis(result.synthesis);
        setAiProvider(result.provider);
        if (result.remainingQuota !== null) {
          setRemainingAiQuota(result.remainingQuota);
        }
        if (savedRecord) {
          const updatedRecord: ReadingRecord = {
            ...savedRecord,
            aiSynthesis: result.synthesis,
          };
          setSavedRecord(updatedRecord);
          await repository.saveReading(updatedRecord).catch(() => {});
          onReadingSaved?.(updatedRecord);
        }
        return;
      }

      if (result.status === 'unauthenticated') {
        setIsAuthenticated(false);
        setRemainingAiQuota(null);
        setAiFallbackNotice(
          locale === 'vi'
            ? 'Phiên đăng nhập chưa sẵn sàng. Bản luận giải ngoại tuyến hoàn chỉnh ở trên vẫn khả dụng.'
            : 'Sign in to unlock AI synthesis. Your complete offline rule-based interpretation above remains available.',
        );
        return;
      }

      if (result.status === 'quota_exceeded') {
        setRemainingAiQuota(0);
        setAiFallbackNotice(
          locale === 'vi'
            ? 'Đã đạt giới hạn lượt AI trong ngày (0 lượt còn lại). Tiếp tục dùng bản luận giải ngoại tuyến đầy đủ ở trên.'
            : 'Daily AI quota reached (0 remaining). Falling back seamlessly to your complete offline rule-based reading above.',
        );
        return;
      }

      if (result.status === 'offline') {
        setAiFallbackNotice(
          locale === 'vi'
            ? 'Không có kết nối mạng tới Oracle AI. Bản luận giải ngoại tuyến đầy đủ ở trên vẫn đang hoạt động.'
            : 'Offline or network unreachable. Your complete offline rule-based reading above remains available.',
        );
        return;
      }

      setAiFallbackNotice(
        locale === 'vi'
          ? 'Oracle AI tạm thời gián đoạn. Bản luận giải ngoại tuyến đầy đủ ở trên vẫn đang hoạt động.'
          : 'AI Oracle is temporarily unavailable. Your complete offline rule-based reading above remains available.',
      );
    } finally {
      setIsAiLoading(false);
    }
  };

  const phasePromptCopy = useMemo(() => {
    const isVi = locale === 'vi';
    switch (ritualPhase) {
      case 'idle':
        return isVi
          ? 'Chọn trải bài, chủ đề và nhấn Xào Bài để bắt đầu nghi thức.'
          : 'Configure your spread, focus topic, and shuffle the deck to begin.';
      case 'shuffling':
        return isVi
          ? 'Đang xào bộ bài 78 lá… giữ ý niệm của bạn thật rõ ràng.'
          : 'Shuffling the 78-card deck… hold your intention steadily.';
      case 'cutting':
        return isVi
          ? 'Chạm vào bộ bài trên bàn hoặc nhấn Chẻ Bộ Bài để định hình dòng chảy.'
          : 'Click across the deck or press Cut the Deck to split and recombine.';
      case 'fanning':
        return `${t(locale, 'reading.cardsRemaining')}: ${remainingToPick} (${drawnCards.length}/${activeSpread.cardCount})`;
      case 'revealing':
        return isVi
          ? 'Nhấn từng lá bài úp trên bàn để lật mở thông điệp.'
          : 'Click each face-down card on the table to reveal its message.';
      case 'complete':
        return isVi
          ? 'Trải bài đã hoàn tất. Nhấn vào từng lá hoặc mở Bảng Luận Giải.'
          : 'Reading complete. Click any card to inspect or open the Synthesis Drawer.';
    }
  }, [locale, ritualPhase, remainingToPick, drawnCards.length, activeSpread.cardCount]);

  const uiCopy =
    locale === 'vi'
      ? {
          setupTitle: 'Thiết Lập Trải Bài',
          setupToggle: 'Tùy Chỉnh',
          reversedLabel: 'Cho phép lá bài Ngược (Reversed)',
          reversedHint: 'Bao gồm thông điệp đảo ngược để phản chiếu nội tâm sâu hơn.',
          cardsUnit: 'lá',
          proceedCut: 'Chuyển Sang Chẻ Bài',
          revealNext: 'Lật Lá Tiếp',
          viewReading: 'Xem Luận Giải',
          autoSaved: 'Đã tự động ghi vào sổ & mở khóa Từ Điển',
          revealedStripLabel: 'Các lá đã rút',
        }
      : {
          setupTitle: 'Ritual Setup',
          setupToggle: 'Setup',
          reversedLabel: 'Include Reversed Cards',
          reversedHint: 'Allows inverted cards highlighting inner blocks or recalibration.',
          cardsUnit: 'cards',
          proceedCut: 'Proceed to Cut',
          revealNext: 'Reveal Next',
          viewReading: 'View Reading',
          autoSaved: 'Recorded to Journal & Compendium unlocked',
          revealedStripLabel: 'Drawn cards',
        };

  return (
    <section
      aria-label={t(locale, 'nav.table')}
      className="relative flex h-[calc(100vh-5.5rem)] min-h-[600px] w-full flex-col overflow-hidden border-2 border-[#231b15] bg-[#0a1712] shadow-[6px_6px_0_#231b15]"
    >
      {/* Top Ritual HUD Bar */}
      <div className="z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#231b15] bg-[#faf4e4]/95 px-4 py-2.5 text-[#231b15] backdrop-blur-xs">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <span className="inline-flex shrink-0 items-center gap-1.5 border border-[#231b15] bg-[#efe3c6] px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase">
            <Layers className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
            <span>{activeSpread.name[locale]}</span>
          </span>
          <span className="hidden shrink-0 border border-[#7c5822]/60 bg-[#faf4e4] px-2 py-0.5 text-[11px] text-[#4b3c2d] sm:inline-block">
            {getTopicLabel(topic, locale)}
          </span>
          <p
            data-testid="ritual-phase-prompt"
            className="truncate text-xs font-medium text-[#4b3c2d]"
          >
            {phasePromptCopy}
          </p>
        </div>

        {/* Phase-synchronized Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {ritualPhase === 'idle' && (
            <>
              <button
                type="button"
                onClick={() => {
                  playUiClick();
                  setIsSetupOpen((prev) => !prev);
                }}
                aria-expanded={isSetupOpen}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#efe3c6] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase transition hover:bg-[#e5d4ad]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
                <span>{uiCopy.setupToggle}</span>
                {isSetupOpen ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={handleStartShuffle}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#231b15] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23]"
              >
                <Shuffle className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
                <span>{t(locale, 'reading.shuffle')}</span>
              </button>
            </>
          )}

          {ritualPhase === 'shuffling' && (
            <button
              type="button"
              onClick={() => {
                playUiClick();
                controllerRef.current?.proceedToCut();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#efe3c6] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase transition hover:bg-[#e5d4ad]"
            >
              <Scissors className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
              <span>{uiCopy.proceedCut}</span>
            </button>
          )}

          {ritualPhase === 'cutting' && (
            <button
              type="button"
              onClick={() => {
                playUiClick();
                controllerRef.current?.performCut(0.5);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#231b15] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23]"
            >
              <Scissors className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
              <span>{t(locale, 'reading.cutDeck')}</span>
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
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#efe3c6] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase transition hover:bg-[#e5d4ad]"
              >
                <Eye className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
                <span>{uiCopy.revealNext}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playUiClick();
                  controllerRef.current?.revealAllCards();
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#231b15] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
                <span>{t(locale, 'reading.revealAll')}</span>
              </button>
            </>
          )}

          {ritualPhase === 'complete' && (
            <>
              <button
                type="button"
                onClick={() => {
                  playUiClick();
                  setIsDrawerOpen(true);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#231b15] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
                <span>{uiCopy.viewReading}</span>
              </button>
              <button
                type="button"
                onClick={handleNewReading}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#efe3c6] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase transition hover:bg-[#e5d4ad]"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
                <span>{t(locale, 'reading.newReading')}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Interactive PixiJS Reading Table */}
      <div className="relative flex-1 overflow-hidden">
        <PixiTableCanvas
          spreadId={spreadId}
          locale={locale}
          allowReversed={allowReversed}
          cardBackId={cardBackId}
          tableclothId={tableclothId}
          onReady={(controller) => {
            controllerRef.current = controller;
          }}
          onRitualPhaseChange={handleRitualPhaseChange}
          onCardPicked={handleCardPicked}
          onCardFlipped={handleCardFlipped}
          onCardInspected={handleCardInspected}
          onSfx={handleTableSfx}
        />

        {/* Pre-Ritual Setup Drawer */}
        {ritualPhase === 'idle' && isSetupOpen && (
          <aside
            aria-label={uiCopy.setupTitle}
            data-testid="reading-setup-drawer"
            className="absolute top-4 left-4 z-20 max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto border-2 border-[#231b15] bg-[#faf4e4]/95 p-5 text-[#231b15] shadow-[6px_6px_0_#231b15] backdrop-blur-xs"
          >
            <div className="flex items-center justify-between border-b border-[#231b15]/25 pb-3">
              <div>
                <p className="text-[10px] tracking-[0.24em] text-[#6d5943] uppercase">
                  {t(locale, 'app.title')}
                </p>
                <h2 className="text-lg font-semibold tracking-wide">{uiCopy.setupTitle}</h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  playUiClick();
                  setIsSetupOpen(false);
                }}
                aria-label={t(locale, 'common.close')}
                className="cursor-pointer border border-[#231b15]/60 bg-[#efe3c6] px-2 py-1 text-[11px] font-semibold uppercase hover:bg-[#e5d4ad]"
              >
                {t(locale, 'common.close')}
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {/* Spread Selector (1, 3, 5, 10 cards) */}
              <fieldset className="space-y-2">
                <legend className="text-xs font-semibold tracking-wider text-[#4b3c2d] uppercase">
                  {t(locale, 'reading.selectSpread')}
                </legend>
                <div className="grid grid-cols-1 gap-2">
                  {SPREADS.map((spread) => {
                    const selected = spread.id === spreadId;
                    return (
                      <button
                        key={spread.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => handleSpreadChange(spread.id)}
                        className={`flex cursor-pointer items-start justify-between gap-2 border px-3 py-2 text-left transition ${
                          selected
                            ? 'border-[#231b15] bg-[#231b15] text-[#faf4e4]'
                            : 'border-[#231b15]/60 bg-[#efe3c6] text-[#231b15] hover:bg-[#e5d4ad]'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold">{spread.name[locale]}</p>
                          <p
                            className={`mt-0.5 text-[11px] leading-snug ${
                              selected ? 'text-[#efe3c6]/85' : 'text-[#4b3c2d]'
                            }`}
                          >
                            {spread.description[locale]}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 border px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                            selected
                              ? 'border-[#e6be68] text-[#e6be68]'
                              : 'border-[#231b15]/40 bg-[#faf4e4] text-[#4b3c2d]'
                          }`}
                        >
                          {spread.cardCount} {uiCopy.cardsUnit}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Topic Selector */}
              <fieldset className="space-y-2">
                <legend className="text-xs font-semibold tracking-wider text-[#4b3c2d] uppercase">
                  {t(locale, 'reading.selectTopic')}
                </legend>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_READING_TOPICS.map((item) => {
                    const selected = item === topic;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          playUiClick();
                          setTopic(item);
                        }}
                        className={`cursor-pointer border px-2.5 py-1 text-xs font-medium transition ${
                          selected
                            ? 'border-[#231b15] bg-[#231b15] text-[#faf4e4]'
                            : 'border-[#231b15]/60 bg-[#efe3c6] text-[#231b15] hover:bg-[#e5d4ad]'
                        }`}
                      >
                        {getTopicLabel(item, locale)}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Question Input */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="reading-question-input"
                    className="text-xs font-semibold tracking-wider text-[#4b3c2d] uppercase"
                  >
                    {t(locale, 'reading.questionLabel')}
                  </label>
                  <span className="text-[11px] text-[#6d5943] tabular-nums">
                    {question.length}/{MAX_QUESTION_LENGTH}
                  </span>
                </div>
                <textarea
                  id="reading-question-input"
                  rows={2}
                  maxLength={MAX_QUESTION_LENGTH}
                  value={question}
                  onChange={(e) => setQuestion(clampLiveQuestion(e.target.value))}
                  placeholder={t(locale, 'reading.questionPlaceholder')}
                  className="w-full border border-[#231b15] bg-[#f4ecd8] px-3 py-2 text-sm text-[#231b15] placeholder:text-[#6d5943]/60 focus:outline-2 focus:outline-[#7c5822]"
                />
              </div>

              {/* Reversed Toggle */}
              <label className="flex cursor-pointer items-start gap-3 border border-[#231b15]/40 bg-[#efe3c6] p-3">
                <input
                  type="checkbox"
                  checked={allowReversed}
                  onChange={handleAllowReversedToggle}
                  className="mt-0.5 h-4 w-4 accent-[#231b15]"
                />
                <div className="text-xs">
                  <span className="block font-semibold text-[#231b15]">{uiCopy.reversedLabel}</span>
                  <span className="mt-0.5 block text-[11px] text-[#4b3c2d]">
                    {uiCopy.reversedHint}
                  </span>
                </div>
              </label>

              <button
                type="button"
                onClick={handleStartShuffle}
                className="flex w-full cursor-pointer items-center justify-center gap-2 border border-[#231b15] bg-[#231b15] px-4 py-2.5 text-sm font-semibold tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23]"
              >
                <Shuffle className="h-4 w-4 text-[#e6be68]" aria-hidden="true" />
                <span>{t(locale, 'reading.shuffle')}</span>
              </button>
            </div>
          </aside>
        )}

        {/* Revealed Cards Quick-Inspect Bar & Auto-Save Status */}
        {(ritualPhase === 'revealing' || ritualPhase === 'complete') &&
          drawnCards.some((entry) => entry.isRevealed) && (
            <div className="pointer-events-none absolute right-4 bottom-4 left-4 z-10 flex flex-wrap items-center justify-between gap-2">
              <div
                className="pointer-events-auto flex flex-wrap items-center gap-1.5 border border-[#231b15] bg-[#faf4e4]/92 px-3 py-1.5 shadow-[3px_3px_0_#231b15]"
                aria-label={uiCopy.revealedStripLabel}
              >
                {drawnCards.map((entry, idx) =>
                  entry.isRevealed ? (
                    <button
                      key={`${entry.card.id}-${entry.position.index}`}
                      type="button"
                      onClick={() => {
                        playUiClick();
                        setSelectedCardIndex(idx);
                        setIsDrawerOpen(true);
                      }}
                      className="cursor-pointer border border-[#231b15]/60 bg-[#efe3c6] px-2 py-0.5 text-[11px] font-medium text-[#231b15] transition hover:bg-[#e5d4ad]"
                    >
                      {idx + 1}. {entry.card.name[locale]}
                    </button>
                  ) : null,
                )}
              </div>

              {ritualPhase === 'complete' && savedRecord && (
                <span className="pointer-events-auto border border-[#231b15] bg-[#efe3c6]/95 px-2.5 py-1 text-[11px] font-medium text-[#231b15] shadow-[2px_2px_0_#231b15]">
                  {uiCopy.autoSaved}
                </span>
              )}
            </div>
          )}
      </div>

      {/* Card Inspection & Holistic Reading Summary Drawer */}
      <ReadingResultDrawer
        isOpen={isDrawerOpen}
        locale={locale}
        topic={topic}
        drawnCards={drawnCards}
        interpretation={interpretation}
        selectedCardIndex={selectedCardIndex}
        onSelectCard={(idx) => {
          playUiClick();
          setSelectedCardIndex(idx);
        }}
        onClose={() => {
          playUiClick();
          setIsDrawerOpen(false);
        }}
        notes={notes}
        onNotesChange={(nextNotes) => {
          setNotes(nextNotes);
          setIsSaved(false);
        }}
        onSaveToJournal={handleSaveToJournal}
        onNewReading={handleNewReading}
        isSaving={isSaving}
        isSaved={isSaved}
        saveError={saveError}
        aiSynthesis={aiSynthesis ?? savedRecord?.aiSynthesis ?? null}
        aiSynthesisSlot={aiSynthesisSlot}
        isAuthenticated={isAuthenticated}
        remainingAiQuota={remainingAiQuota}
        aiDailyLimit={DEFAULT_AI_DAILY_LIMIT}
        isAiLoading={isAiLoading}
        aiFallbackNotice={aiFallbackNotice}
        aiProvider={aiProvider}
        onRequestAiSynthesis={handleRequestAiSynthesis}
      />
    </section>
  );
}
