import { useEffect, useState, type ReactNode } from 'react';
import {
  BookOpen,
  Check,
  Compass,
  Flame,
  Loader2,
  Lock,
  RotateCcw,
  Save,
  Sparkles,
  WifiOff,
  Wind,
  Droplets,
  Mountain,
  X,
} from 'lucide-react';
import { t } from '@domain/i18n/dictionary';
import {
  MAX_NOTE_LENGTH,
  getElementLabel,
  interpretSingleCard,
  type ReadingInterpretation,
} from '@domain/tarot/interpreter';
import type { RitualDrawnCard } from '@domain/tarot/ritual';
import type { Element, Locale, ReadingTopic } from '@domain/tarot/types';
import { resolveRwsAssetUrl } from '@game/cards/CardView';

export interface ReadingResultDrawerProps {
  readonly isOpen: boolean;
  readonly locale: Locale;
  readonly topic: ReadingTopic;
  readonly drawnCards: readonly RitualDrawnCard[];
  readonly interpretation: ReadingInterpretation | null;
  readonly selectedCardIndex: number | null;
  readonly onSelectCard: (index: number) => void;
  readonly onClose: () => void;
  readonly notes: string;
  readonly onNotesChange: (notes: string) => void;
  readonly onSaveToJournal: (notes: string) => Promise<void> | void;
  readonly onNewReading: () => void;
  readonly isSaving?: boolean;
  readonly isSaved?: boolean;
  readonly saveError?: string | null;
  readonly aiSynthesis?: string | null;
  readonly aiSynthesisSlot?: ReactNode;
  readonly isAuthenticated?: boolean;
  readonly remainingAiQuota?: number | null;
  readonly aiDailyLimit?: number;
  readonly isAiLoading?: boolean;
  readonly aiFallbackNotice?: string | null;
  readonly aiProvider?: string | null;
  readonly onRequestAiSynthesis?: () => Promise<void> | void;
}

const ELEMENT_BAR_COLORS: Readonly<Record<Element, string>> = {
  fire: 'bg-[#9b3d26]',
  water: 'bg-[#2e5a73]',
  air: 'bg-[#6b705c]',
  earth: 'bg-[#5c4d2e]',
  spirit: 'bg-[#7c5822]',
};

function renderElementIcon(element: Element) {
  const props = { className: 'h-3.5 w-3.5 shrink-0', 'aria-hidden': true as const };
  switch (element) {
    case 'fire':
      return <Flame {...props} />;
    case 'water':
      return <Droplets {...props} />;
    case 'air':
      return <Wind {...props} />;
    case 'earth':
      return <Mountain {...props} />;
    case 'spirit':
      return <Sparkles {...props} />;
  }
}

function getSafeCardImageUrl(imageKey: string): string | null {
  try {
    return resolveRwsAssetUrl(imageKey);
  } catch {
    return null;
  }
}

export function ReadingResultDrawer({
  isOpen,
  locale,
  topic,
  drawnCards,
  interpretation,
  selectedCardIndex,
  onSelectCard,
  onClose,
  notes,
  onNotesChange,
  onSaveToJournal,
  onNewReading,
  isSaving = false,
  isSaved = false,
  saveError = null,
  aiSynthesis = null,
  aiSynthesisSlot,
  isAuthenticated = false,
  remainingAiQuota = null,
  aiDailyLimit = 5,
  isAiLoading = false,
  aiFallbackNotice = null,
  aiProvider = null,
  onRequestAiSynthesis,
}: ReadingResultDrawerProps) {
  const [failedImages, setFailedImages] = useState<Readonly<Record<string, boolean>>>({});

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const resolvedIndex =
    selectedCardIndex !== null && drawnCards[selectedCardIndex]?.isRevealed
      ? selectedCardIndex
      : drawnCards.findIndex((entry) => entry.isRevealed);

  const selectedDrawn = resolvedIndex >= 0 ? drawnCards[resolvedIndex] : undefined;
  const selectedInterpretation =
    selectedDrawn && selectedDrawn.isRevealed
      ? (interpretation?.positions[resolvedIndex] ??
        interpretSingleCard(selectedDrawn, topic, locale))
      : null;

  const selectedImageUrl = selectedDrawn ? getSafeCardImageUrl(selectedDrawn.card.imageKey) : null;
  const showArtwork =
    Boolean(selectedImageUrl) &&
    Boolean(selectedDrawn) &&
    !failedImages[selectedDrawn!.card.imageKey];

  const copy =
    locale === 'vi'
      ? {
          drawerEyebrow: 'Sổ Luận Giải Trải Bài',
          overviewTitle: 'Tổng Hòa Trải Bài',
          questionLabel: 'Câu Hỏi Đã Gửi',
          elementalBalance: 'Cân Bằng Ngũ Hành & Tinh Thần',
          majorRatio: 'Ẩn Chính',
          reversedRatio: 'Lá Ngược',
          cardInspectTitle: 'Soi Chi Tiết Lá Bài',
          positionContext: 'Vị Trí Trải Bài',
          oracleSlotTitle: 'Tổng Hợp Chuyên Sâu AI (Oracle)',
          oracleAction: 'Tổng Hợp AI Chuyên Sâu',
          oracleLoading: 'Đang kết nối Oracle để tổng hợp…',
          oracleGuestHint:
            'Đăng nhập ở mục Tài Khoản để mở khóa Tổng Hợp AI Chuyên Sâu. Bản luận giải ngoại tuyến hoàn chỉnh ở trên luôn sẵn sàng cho Chế Độ Khách.',
          oracleQuotaLabel: 'Lượt AI còn lại hôm nay',
          oracleQuotaExhausted:
            'Bạn đã dùng hết lượt AI trong ngày. Bản luận giải ngoại tuyến đầy đủ ở trên vẫn hiển thị trọn vẹn.',
          oracleProviderLabel: 'Nguồn Oracle',
          notesLabel: 'Ghi Chú Cá Nhân',
          notesPlaceholder: 'Ghi lại cảm nhận, trực giác hoặc dấu ấn từ trải bài này…',
          saveToJournal: 'Lưu Vào Nhật Ký',
          savedToJournal: 'Đã Lưu Nhật Ký',
          saving: 'Đang lưu…',
          revealMoreHint:
            'Lật mở toàn bộ các lá bài trên bàn để xem bản tổng hợp toàn diện và lưu vào nhật ký.',
          closeLabel: 'Đóng bảng luận giải',
        }
      : {
          drawerEyebrow: 'Reading Ledger & Synthesis',
          overviewTitle: 'Holistic Synthesis',
          questionLabel: 'Your Intention',
          elementalBalance: 'Elemental Balance',
          majorRatio: 'Major Arcana',
          reversedRatio: 'Reversed',
          cardInspectTitle: 'Card Inspection',
          positionContext: 'Spread Position',
          oracleSlotTitle: 'AI Deep Synthesis',
          oracleAction: 'AI Deep Synthesis',
          oracleLoading: 'Synthesizing spread with Oracle…',
          oracleGuestHint:
            'Sign in via Account to unlock optional AI Deep Synthesis. Your complete offline rule-based interpretation above remains 100% available in Guest mode.',
          oracleQuotaLabel: 'Daily AI quota remaining',
          oracleQuotaExhausted:
            'Daily AI synthesis quota reached. Your complete offline rule-based interpretation above remains active.',
          oracleProviderLabel: 'Oracle adapter',
          notesLabel: 'Personal Reflection Notes',
          notesPlaceholder: 'Record your impressions, synchronicities, or next steps…',
          saveToJournal: 'Save to Journal',
          savedToJournal: 'Saved to Journal',
          saving: 'Saving…',
          revealMoreHint:
            'Reveal every placed card on the table to unlock the full holistic synthesis and journal entry.',
          closeLabel: 'Close reading drawer',
        };

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-[#231b15]/55 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reading-drawer-title"
      data-testid="reading-result-drawer"
    >
      <div className="flex h-full w-full max-w-2xl flex-col border-l-2 border-[#231b15] bg-[#faf4e4] text-[#231b15] shadow-[-6px_0_0_#231b15]">
        {/* Header */}
        <header className="flex items-start justify-between gap-4 border-b border-[#231b15]/30 bg-[#efe3c6] px-6 py-4">
          <div className="min-w-0">
            <p className="text-[11px] tracking-[0.22em] text-[#6d5943] uppercase">
              {copy.drawerEyebrow}
            </p>
            <h2
              id="reading-drawer-title"
              className="mt-0.5 truncate text-xl font-semibold tracking-wide text-[#231b15]"
            >
              {interpretation
                ? interpretation.headline
                : (selectedInterpretation?.cardName ?? copy.cardInspectTitle)}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeLabel}
            className="shrink-0 cursor-pointer border border-[#231b15] bg-[#faf4e4] p-1.5 text-[#231b15] transition hover:bg-[#e5d4ad]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          {/* Card selector strip */}
          {drawnCards.length > 0 && (
            <nav aria-label={copy.cardInspectTitle} className="flex flex-wrap gap-2">
              {drawnCards.map((entry, idx) => {
                const isSelected = idx === resolvedIndex;
                return (
                  <button
                    key={`${entry.card.id}-${entry.position.index}`}
                    type="button"
                    disabled={!entry.isRevealed}
                    onClick={() => onSelectCard(idx)}
                    className={`cursor-pointer border px-2.5 py-1 text-xs transition disabled:cursor-not-allowed disabled:opacity-45 ${
                      isSelected
                        ? 'border-[#231b15] bg-[#231b15] font-semibold text-[#faf4e4]'
                        : 'border-[#231b15]/60 bg-[#efe3c6] text-[#231b15] hover:bg-[#e5d4ad]'
                    }`}
                  >
                    <span>
                      {idx + 1}. {entry.position.label[locale]}
                    </span>
                    {entry.isRevealed ? (
                      <span className="ml-1.5 opacity-80">
                        · {entry.card.name[locale]}
                        {entry.isReversed ? (locale === 'vi' ? ' (Ngược)' : ' (Rev)') : ''}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Selected Card Inspection */}
          {selectedDrawn && selectedInterpretation && (
            <section
              aria-label={copy.cardInspectTitle}
              className="border-2 border-[#231b15] bg-[#f4ecd8] p-4 shadow-[3px_3px_0_#231b15]"
            >
              <div className="flex flex-col gap-5 sm:flex-row">
                {/* Zoomed RWS Artwork */}
                <div className="mx-auto flex w-36 shrink-0 flex-col items-center sm:mx-0">
                  <div className="relative flex h-60 w-36 items-center justify-center overflow-hidden border-2 border-[#231b15] bg-[#efe3c6] p-1.5 shadow-[2px_2px_0_#231b15]">
                    {showArtwork && selectedImageUrl ? (
                      <img
                        src={selectedImageUrl}
                        alt={selectedInterpretation.cardName}
                        className={`h-full w-full object-contain transition-transform ${
                          selectedDrawn.isReversed ? 'rotate-180' : ''
                        }`}
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [selectedDrawn.card.imageKey]: true,
                          }))
                        }
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center px-2 text-center text-[#6d5943]">
                        <Sparkles className="mb-2 h-6 w-6 text-[#7c5822]" aria-hidden="true" />
                        <span className="text-xs font-semibold">
                          {selectedInterpretation.cardName}
                        </span>
                      </div>
                    )}
                  </div>
                  <span className="mt-2 text-[11px] tracking-wider text-[#6d5943] uppercase">
                    {selectedDrawn.card.arcana === 'major'
                      ? t(locale, 'arcana.major')
                      : t(locale, 'arcana.minor')}
                  </span>
                </div>

                {/* Card Details */}
                <div className="min-w-0 flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold text-[#231b15]">
                      {selectedInterpretation.cardName}
                    </h3>
                    <span
                      className={`border px-2 py-0.5 text-[11px] font-semibold tracking-wider uppercase ${
                        selectedDrawn.isReversed
                          ? 'border-[#7f1d1d] bg-[#fef2f2] text-[#7f1d1d]'
                          : 'border-[#231b15] bg-[#efe3c6] text-[#231b15]'
                      }`}
                    >
                      {selectedInterpretation.orientationLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 border border-[#231b15]/50 bg-[#faf4e4] px-2 py-0.5 text-[11px] text-[#4b3c2d]">
                      {renderElementIcon(selectedInterpretation.element)}
                      {selectedInterpretation.elementLabel}
                    </span>
                  </div>

                  {/* Keywords */}
                  <div
                    className="flex flex-wrap gap-1.5"
                    aria-label={t(locale, 'reading.keywords')}
                  >
                    {selectedInterpretation.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="border border-[#7c5822]/40 bg-[#faf4e4] px-2 py-0.5 text-[11px] text-[#4b3c2d]"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>

                  {/* Position Context */}
                  <div className="border-l-2 border-[#7c5822] pl-3">
                    <p className="text-[11px] font-semibold tracking-wider text-[#6d5943] uppercase">
                      {copy.positionContext}: {selectedInterpretation.positionLabel}
                    </p>
                    <p className="mt-0.5 text-xs italic text-[#4b3c2d]">
                      {selectedInterpretation.promptHint}
                    </p>
                  </div>

                  {/* Meaning & Advice */}
                  <div className="space-y-2 text-sm leading-relaxed text-[#231b15]">
                    <p>
                      <strong className="font-semibold text-[#4b3c2d]">
                        {t(locale, 'reading.meaning')}:{' '}
                      </strong>
                      {selectedInterpretation.topicMeaning}
                    </p>
                    <p>
                      <strong className="font-semibold text-[#4b3c2d]">
                        {t(locale, 'reading.advice')}:{' '}
                      </strong>
                      {selectedInterpretation.advice}
                    </p>
                    <p className="text-xs leading-relaxed text-[#4b3c2d]">
                      <strong className="font-semibold">{t(locale, 'reading.symbolism')}: </strong>
                      {selectedInterpretation.symbolism}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Holistic Summary (only once all cards are revealed & interpreted) */}
          {interpretation ? (
            <>
              <section
                aria-label={copy.overviewTitle}
                className="space-y-4 border border-[#231b15] bg-[#faf4e4] p-4 shadow-[3px_3px_0_#231b15]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#231b15]/20 pb-2">
                  <div className="flex items-center gap-2">
                    <Compass className="h-4 w-4 text-[#7c5822]" aria-hidden="true" />
                    <h3 className="text-base font-semibold tracking-wide">{copy.overviewTitle}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px] text-[#4b3c2d]">
                    <span className="border border-[#231b15]/40 bg-[#efe3c6] px-2 py-0.5">
                      {copy.majorRatio}: {interpretation.majorArcana.majorCount}/
                      {interpretation.majorArcana.totalCards} (
                      {interpretation.majorArcana.percentage}%)
                    </span>
                    <span className="border border-[#231b15]/40 bg-[#efe3c6] px-2 py-0.5">
                      {copy.reversedRatio}: {interpretation.reversedBalance.reversedCount}/
                      {interpretation.reversedBalance.totalCards} (
                      {interpretation.reversedBalance.reversedPercentage}%)
                    </span>
                  </div>
                </div>

                {interpretation.question && (
                  <div className="border border-[#231b15]/30 bg-[#efe3c6]/60 px-3 py-2">
                    <p className="text-[11px] tracking-wider text-[#6d5943] uppercase">
                      {copy.questionLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#231b15]">
                      {interpretation.question}
                    </p>
                  </div>
                )}

                <p className="text-sm leading-relaxed text-[#231b15]">
                  {interpretation.overallSummary}
                </p>

                <div className="border-l-2 border-[#7c5822] bg-[#f4ecd8] px-3 py-2 text-sm leading-relaxed text-[#231b15]">
                  <strong className="font-semibold text-[#4b3c2d]">
                    {t(locale, 'reading.advice')}:{' '}
                  </strong>
                  {interpretation.actionableAdvice}
                </div>
              </section>

              {/* Elemental Balance Bars */}
              <section
                aria-label={copy.elementalBalance}
                className="space-y-3 border border-[#231b15] bg-[#f4ecd8] p-4"
              >
                <h3 className="text-xs font-semibold tracking-[0.18em] text-[#4b3c2d] uppercase">
                  {copy.elementalBalance}
                </h3>
                <div className="space-y-2">
                  {interpretation.elementDistribution.items.map((item) => (
                    <div key={item.element} className="flex items-center gap-3 text-xs">
                      <span className="inline-flex w-24 shrink-0 items-center gap-1.5 font-medium text-[#231b15]">
                        {renderElementIcon(item.element)}
                        {getElementLabel(item.element, locale)}
                      </span>
                      <div className="h-2.5 flex-1 overflow-hidden border border-[#231b15]/50 bg-[#faf4e4]">
                        <div
                          className={`h-full transition-all duration-300 ${ELEMENT_BAR_COLORS[item.element]}`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                      <span className="w-16 shrink-0 text-right text-[#4b3c2d] tabular-nums">
                        {item.count} ({item.percentage}%)
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Extensible AI Oracle Synthesis Section (Issue #8) */}
              <section
                aria-label={copy.oracleSlotTitle}
                data-testid="ai-synthesis-section"
                className="space-y-3 border border-dashed border-[#7c5822] bg-[#faf4e4] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#7c5822] uppercase">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.oracleSlotTitle}</span>
                  </div>
                  {isAuthenticated && remainingAiQuota !== null && (
                    <span
                      data-testid="ai-quota-badge"
                      className="border border-[#7c5822]/40 bg-[#efe3c6] px-2 py-0.5 text-[11px] font-medium text-[#4b3c2d] tabular-nums"
                    >
                      {copy.oracleQuotaLabel}: {remainingAiQuota}/{aiDailyLimit}
                    </span>
                  )}
                </div>

                {aiSynthesisSlot ? (
                  aiSynthesisSlot
                ) : aiSynthesis ? (
                  <div className="space-y-2">
                    <p
                      data-testid="ai-synthesis-text"
                      className="text-sm leading-relaxed whitespace-pre-line text-[#231b15]"
                    >
                      {aiSynthesis}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6d5943]">
                      {aiProvider && (
                        <span>
                          {copy.oracleProviderLabel}: {aiProvider}
                        </span>
                      )}
                      <p className="italic">{t(locale, 'ai.disclaimer')}</p>
                    </div>
                  </div>
                ) : isAuthenticated ? (
                  <div className="space-y-2.5">
                    {onRequestAiSynthesis && (
                      <button
                        type="button"
                        data-testid="ai-synthesis-trigger"
                        disabled={isAiLoading || remainingAiQuota === 0}
                        onClick={() => {
                          void onRequestAiSynthesis();
                        }}
                        className="inline-flex cursor-pointer items-center gap-2 border border-[#231b15] bg-[#231b15] px-3.5 py-2 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isAiLoading ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
                        )}
                        <span>{isAiLoading ? copy.oracleLoading : copy.oracleAction}</span>
                      </button>
                    )}

                    {(aiFallbackNotice || remainingAiQuota === 0) && (
                      <p
                        role="status"
                        data-testid="ai-fallback-notice"
                        className="flex items-start gap-2 border border-[#7c5822]/50 bg-[#efe3c6] px-3 py-2 text-xs leading-relaxed text-[#4b3c2d]"
                      >
                        <WifiOff
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7c5822]"
                          aria-hidden="true"
                        />
                        <span>{aiFallbackNotice ?? copy.oracleQuotaExhausted}</span>
                      </p>
                    )}

                    <p className="text-xs italic text-[#6d5943]">{t(locale, 'ai.disclaimer')}</p>
                  </div>
                ) : (
                  <div className="space-y-2 text-xs text-[#6d5943]">
                    <p
                      data-testid="ai-guest-prompt"
                      className="flex items-start gap-2 border border-[#231b15]/25 bg-[#efe3c6]/60 px-3 py-2 text-[#4b3c2d]"
                    >
                      <Lock
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7c5822]"
                        aria-hidden="true"
                      />
                      <span>{copy.oracleGuestHint}</span>
                    </p>
                    <p className="italic">{t(locale, 'ai.disclaimer')}</p>
                  </div>
                )}
              </section>

              {/* Personal Note Editor */}
              <section className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="reading-personal-notes"
                    className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#4b3c2d] uppercase"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
                    <span>{copy.notesLabel}</span>
                  </label>
                  <span className="text-[11px] text-[#6d5943] tabular-nums">
                    {notes.length}/{MAX_NOTE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="reading-personal-notes"
                  rows={3}
                  maxLength={MAX_NOTE_LENGTH}
                  value={notes}
                  onChange={(e) => onNotesChange(e.target.value)}
                  placeholder={copy.notesPlaceholder}
                  className="w-full border border-[#231b15] bg-[#f4ecd8] px-3 py-2 text-sm text-[#231b15] placeholder:text-[#6d5943]/60 focus:outline-2 focus:outline-[#7c5822]"
                />
              </section>

              {saveError && (
                <p
                  role="alert"
                  className="border border-[#7f1d1d]/60 bg-[#fef2f2] px-3 py-2 text-xs text-[#7f1d1d]"
                >
                  {saveError}
                </p>
              )}
            </>
          ) : (
            <div className="border border-[#231b15]/30 bg-[#efe3c6] px-4 py-3 text-xs text-[#4b3c2d]">
              {copy.revealMoreHint}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#231b15]/30 bg-[#efe3c6] px-6 py-4">
          <button
            type="button"
            onClick={onNewReading}
            className="inline-flex cursor-pointer items-center gap-2 border border-[#231b15] bg-[#faf4e4] px-4 py-2 text-xs font-semibold tracking-wider text-[#231b15] uppercase transition hover:bg-[#e5d4ad]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(locale, 'reading.newReading')}</span>
          </button>

          {interpretation && (
            <button
              type="button"
              disabled={isSaving}
              onClick={() => {
                void onSaveToJournal(notes);
              }}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#231b15] bg-[#231b15] px-4 py-2 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23] disabled:opacity-50"
            >
              {isSaved ? (
                <Check className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
              ) : (
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {isSaving ? copy.saving : isSaved ? copy.savedToJournal : copy.saveToJournal}
              </span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}
