import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Check,
  FileText,
  Filter,
  Save,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { t } from '@domain/i18n/dictionary';
import type { PersistenceRepository, ReadingMode, ReadingRecord } from '@domain/persistence/types';
import { getCardById } from '@domain/tarot/cards';
import {
  ALL_READING_TOPICS,
  MAX_NOTE_LENGTH,
  getTopicLabel,
  sanitizeUserNote,
} from '@domain/tarot/interpreter';
import { getSpreadById } from '@domain/tarot/spreads';
import type { Locale, ReadingTopic } from '@domain/tarot/types';
import { resolveRwsAssetUrl } from '@game/cards/CardView';

export interface JournalViewProps {
  readonly repository: PersistenceRepository;
  readonly locale: Locale;
  readonly onBackToTable?: () => void;
}

type ModeFilter = 'all' | ReadingMode;
type TopicFilter = 'all' | ReadingTopic;

function sortChronologicalDesc(readings: readonly ReadingRecord[]): ReadingRecord[] {
  return [...readings].sort((a, b) => {
    const timeA = Date.parse(a.createdAt);
    const timeB = Date.parse(b.createdAt);
    if (!Number.isNaN(timeA) && !Number.isNaN(timeB) && timeA !== timeB) {
      return timeB - timeA;
    }
    return b.createdAt.localeCompare(a.createdAt);
  });
}

function formatDateTime(iso: string, locale: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }
  return new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : 'en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

function getSafeCardImageUrl(imageKey: string): string | null {
  try {
    return resolveRwsAssetUrl(imageKey);
  } catch {
    return null;
  }
}

function resolveTopicDisplay(topic: string, locale: Locale): string {
  if ((ALL_READING_TOPICS as readonly string[]).includes(topic)) {
    return getTopicLabel(topic as ReadingTopic, locale);
  }
  return topic;
}

export function JournalView({ repository, locale, onBackToTable }: JournalViewProps) {
  const [readings, setReadings] = useState<ReadingRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [modeFilter, setModeFilter] = useState<ModeFilter>('all');
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [draftNotes, setDraftNotes] = useState('');
  const [isSavingNotes, setIsSavingNotes] = useState(false);
  const [notesSaved, setNotesSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Readonly<Record<string, boolean>>>({});

  const copy =
    locale === 'vi'
      ? {
          eyebrow: 'Sổ Lưu Trữ Trải Bài',
          subtitle:
            'Tra cứu lịch sử trải bài theo thời gian, lọc theo chủ đề hoặc từ khóa và ghi lại chiêm nghiệm cá nhân.',
          loading: 'Đang mở sổ nhật ký…',
          emptyTitle: 'Nhật Ký Trải Bài Còn Trống',
          emptyBody:
            'Mỗi trải bài hoàn tất trên bàn Tarot hoặc trong Cốt Truyện sẽ tự động được ghi lại tại đây.',
          backToTable: 'Quay Lại Bàn Trải Bài',
          searchLabel: 'Tìm theo từ khóa',
          searchPlaceholder: 'Tìm câu hỏi, lá bài, ghi chú hoặc luận giải…',
          modeLabel: 'Chế Độ',
          modeAll: 'Tất Cả',
          modeFree: 'Trải Tự Do',
          modeStory: 'Cốt Truyện',
          topicLabel: 'Chủ Đề',
          topicAll: 'Tất Cả Chủ Đề',
          noMatchTitle: 'Không có trải bài phù hợp bộ lọc',
          noMatchHint: 'Hãy thử xóa từ khóa hoặc chọn lại bộ lọc chế độ và chủ đề.',
          clearFilters: 'Xóa Bộ Lọc',
          countLabel: (shown: number, total: number) => `${shown} / ${total} trải bài`,
          noQuestion: 'Không ghi câu hỏi cụ thể',
          drawnCardsTitle: 'Các Lá Bài Đã Rút',
          summaryTitle: 'Tổng Hợp Luận Giải (Rule-Based)',
          aiSynthesisTitle: 'Tổng Hợp Chuyên Sâu (Oracle AI)',
          notesTitle: 'Ghi Chú Chiêm Nghiệm Cá Nhân',
          notesPlaceholder: 'Ghi lại cảm nhận, sự kiện ứng nghiệm hoặc bài học sau trải bài…',
          saveNotes: 'Lưu Ghi Chú',
          savingNotes: 'Đang lưu…',
          savedNotes: 'Đã Lưu Ghi Chú',
          deleteReading: 'Xóa Trải Bài',
          confirmDelete: 'Xác Nhận Xóa',
          cancelDelete: 'Giữ Lại',
          cardsCount: (count: number) => `${count} lá`,
        }
      : {
          eyebrow: 'Chronological Reading Ledger',
          subtitle:
            'Browse your reading history chronologically, filter by mode, topic, or keyword, and record personal reflections.',
          loading: 'Opening your reading journal…',
          emptyTitle: 'Your Reading Journal Is Empty',
          emptyBody:
            'Every completed spread from the Reading Table or Story Campaign is recorded here automatically.',
          backToTable: 'Return to Reading Table',
          searchLabel: 'Search readings',
          searchPlaceholder: 'Search question, card name, notes, or interpretation…',
          modeLabel: 'Mode',
          modeAll: 'All Modes',
          modeFree: 'Free Reading',
          modeStory: 'Story Mode',
          topicLabel: 'Topic',
          topicAll: 'All Topics',
          noMatchTitle: 'No readings match your filters',
          noMatchHint: 'Try clearing the search query or resetting the mode and topic filters.',
          clearFilters: 'Reset Filters',
          countLabel: (shown: number, total: number) => `${shown} of ${total} readings`,
          noQuestion: 'No specific question recorded',
          drawnCardsTitle: 'Drawn Cards',
          summaryTitle: 'Rule-Based Interpretation',
          aiSynthesisTitle: 'Oracle AI Synthesis',
          notesTitle: 'Personal Reflection Notes',
          notesPlaceholder: 'Record your impressions, unfolding events, or follow-up thoughts…',
          saveNotes: 'Save Notes',
          savingNotes: 'Saving…',
          savedNotes: 'Notes Saved',
          deleteReading: 'Delete Reading',
          confirmDelete: 'Confirm Delete',
          cancelDelete: 'Keep',
          cardsCount: (count: number) => `${count} card${count === 1 ? '' : 's'}`,
        };

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setLoadError(null);

    void repository
      .listReadings()
      .then((rows) => {
        if (cancelled) {
          return;
        }
        const sorted = sortChronologicalDesc(rows);
        setReadings(sorted);
        setSelectedId((prev) =>
          prev && sorted.some((entry) => entry.id === prev) ? prev : (sorted[0]?.id ?? null),
        );
      })
      .catch((err) => {
        if (cancelled) {
          return;
        }
        const message = err instanceof Error ? err.message : 'Failed to load readings.';
        setLoadError(message);
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [repository]);

  const filteredReadings = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return readings.filter((reading) => {
      if (modeFilter !== 'all' && reading.mode !== modeFilter) {
        return false;
      }
      if (topicFilter !== 'all' && reading.topic !== topicFilter) {
        return false;
      }
      if (!query) {
        return true;
      }

      const spread = getSpreadById(reading.spreadId);
      const cardNames = reading.drawnCards
        .map((dc) => {
          const card = getCardById(dc.cardId);
          return card ? `${card.name.en} ${card.name.vi}` : dc.cardId;
        })
        .join(' ');

      const haystack = [
        reading.question,
        reading.userNotes,
        reading.interpretationSummary,
        reading.aiSynthesis ?? '',
        spread?.name.en ?? '',
        spread?.name.vi ?? '',
        reading.spreadId,
        reading.topic,
        resolveTopicDisplay(reading.topic, 'en'),
        resolveTopicDisplay(reading.topic, 'vi'),
        cardNames,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [readings, modeFilter, topicFilter, searchQuery]);

  const selectedReading = useMemo(() => {
    if (filteredReadings.length === 0) {
      return null;
    }
    return filteredReadings.find((entry) => entry.id === selectedId) ?? filteredReadings[0] ?? null;
  }, [filteredReadings, selectedId]);

  useEffect(() => {
    setDraftNotes(selectedReading?.userNotes ?? '');
    setNotesSaved(false);
    setSaveError(null);
    setConfirmDeleteId(null);
  }, [selectedReading?.id, selectedReading?.userNotes]);

  const handleSaveNotes = async () => {
    if (!selectedReading) {
      return;
    }
    setIsSavingNotes(true);
    setSaveError(null);
    setNotesSaved(false);

    const cleanedNotes = sanitizeUserNote(draftNotes);
    const updated: ReadingRecord = {
      ...selectedReading,
      userNotes: cleanedNotes,
    };

    try {
      await repository.saveReading(updated);
      setReadings((prev) => prev.map((entry) => (entry.id === updated.id ? updated : entry)));
      setDraftNotes(cleanedNotes);
      setNotesSaved(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save notes.';
      setSaveError(message);
    } finally {
      setIsSavingNotes(false);
    }
  };

  const handleDeleteReading = async (readingId: string) => {
    setSaveError(null);
    try {
      await repository.deleteReading(readingId);
      setReadings((prev) => {
        const remaining = prev.filter((entry) => entry.id !== readingId);
        if (selectedId === readingId) {
          setSelectedId(remaining[0]?.id ?? null);
        }
        return remaining;
      });
      setConfirmDeleteId(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete reading.';
      setSaveError(message);
    }
  };

  return (
    <section
      aria-label={t(locale, 'nav.journal')}
      data-testid="journal-view"
      className="mx-auto max-w-[1380px] space-y-5"
    >
      {/* Header Banner */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-2 border-[#231b15] bg-[#faf4e4] px-5 py-4 shadow-[4px_4px_0_#231b15]">
        <div>
          <p className="text-[11px] tracking-[0.22em] text-[#6d5943] uppercase">{copy.eyebrow}</p>
          <h2 className="mt-0.5 flex items-center gap-2 text-2xl font-semibold tracking-wide text-[#231b15]">
            <BookOpen className="h-5 w-5 text-[#7c5822]" aria-hidden="true" />
            <span>{t(locale, 'nav.journal')}</span>
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#4b3c2d]">{copy.subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          {!isLoading && readings.length > 0 && (
            <span className="border border-[#231b15]/50 bg-[#efe3c6] px-3 py-1 text-xs font-semibold text-[#231b15]">
              {copy.countLabel(filteredReadings.length, readings.length)}
            </span>
          )}
          {onBackToTable && (
            <button
              type="button"
              onClick={onBackToTable}
              className="cursor-pointer border border-[#231b15] bg-[#231b15] px-3.5 py-2 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23]"
            >
              {copy.backToTable}
            </button>
          )}
        </div>
      </header>

      {loadError && (
        <div
          role="alert"
          className="border-2 border-[#7f1d1d] bg-[#fef2f2] px-4 py-3 text-xs font-medium text-[#7f1d1d]"
        >
          {loadError}
        </div>
      )}

      {isLoading ? (
        <div className="border-2 border-[#231b15] bg-[#faf4e4] px-6 py-14 text-center text-sm text-[#4b3c2d] shadow-[4px_4px_0_#231b15]">
          {copy.loading}
        </div>
      ) : readings.length === 0 ? (
        <div className="mx-auto my-6 max-w-xl border-2 border-[#231b15] bg-[#faf4e4] p-2 shadow-[6px_6px_0_#231b15]">
          <div className="border border-[#231b15]/60 px-8 py-10 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-[#7c5822]" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-semibold text-[#231b15]">{copy.emptyTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4b3c2d]">{copy.emptyBody}</p>
            {onBackToTable && (
              <button
                type="button"
                onClick={onBackToTable}
                className="mt-5 cursor-pointer border border-[#231b15] bg-[#231b15] px-4 py-2 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23]"
              >
                {copy.backToTable}
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Filter Bar */}
          <div className="grid gap-3 border-2 border-[#231b15] bg-[#faf4e4] p-4 shadow-[4px_4px_0_#231b15] md:grid-cols-[minmax(0,1fr)_auto_auto]">
            <div>
              <label
                htmlFor="journal-search-input"
                className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#6d5943] uppercase"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.searchLabel}</span>
              </label>
              <input
                id="journal-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className="w-full border border-[#231b15] bg-[#fffaf0] px-3 py-1.5 text-sm text-[#231b15] placeholder:text-[#8c7861] focus:ring-2 focus:ring-[#7c5822] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="journal-mode-filter"
                className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#6d5943] uppercase"
              >
                <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.modeLabel}</span>
              </label>
              <select
                id="journal-mode-filter"
                value={modeFilter}
                onChange={(e) => setModeFilter(e.target.value as ModeFilter)}
                className="w-full cursor-pointer border border-[#231b15] bg-[#efe3c6] px-3 py-1.5 text-sm font-medium text-[#231b15] focus:ring-2 focus:ring-[#7c5822] focus:outline-none"
              >
                <option value="all">{copy.modeAll}</option>
                <option value="free">{copy.modeFree}</option>
                <option value="story">{copy.modeStory}</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="journal-topic-filter"
                className="mb-1 block text-[11px] font-semibold tracking-wider text-[#6d5943] uppercase"
              >
                {copy.topicLabel}
              </label>
              <select
                id="journal-topic-filter"
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value as TopicFilter)}
                className="w-full cursor-pointer border border-[#231b15] bg-[#efe3c6] px-3 py-1.5 text-sm font-medium text-[#231b15] focus:ring-2 focus:ring-[#7c5822] focus:outline-none"
              >
                <option value="all">{copy.topicAll}</option>
                {ALL_READING_TOPICS.map((topicItem) => (
                  <option key={topicItem} value={topicItem}>
                    {getTopicLabel(topicItem, locale)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredReadings.length === 0 ? (
            <div className="border-2 border-[#231b15] bg-[#faf4e4] px-6 py-10 text-center shadow-[4px_4px_0_#231b15]">
              <p className="text-base font-semibold text-[#231b15]">{copy.noMatchTitle}</p>
              <p className="mt-1 text-xs text-[#4b3c2d]">{copy.noMatchHint}</p>
              <button
                type="button"
                onClick={() => {
                  setModeFilter('all');
                  setTopicFilter('all');
                  setSearchQuery('');
                }}
                className="mt-4 cursor-pointer border border-[#231b15] bg-[#efe3c6] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#231b15] uppercase hover:bg-[#e5d4ad]"
              >
                {copy.clearFilters}
              </button>
            </div>
          ) : (
            <div className="grid gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
              {/* Chronological Reading List */}
              <div
                role="list"
                aria-label={t(locale, 'nav.journal')}
                className="max-h-[70vh] space-y-2.5 overflow-y-auto pr-1"
              >
                {filteredReadings.map((reading) => {
                  const spread = getSpreadById(reading.spreadId);
                  const isSelected = selectedReading?.id === reading.id;
                  const modeLabel = reading.mode === 'story' ? copy.modeStory : copy.modeFree;

                  return (
                    <button
                      key={reading.id}
                      type="button"
                      role="listitem"
                      aria-current={isSelected ? 'true' : undefined}
                      onClick={() => setSelectedId(reading.id)}
                      className={`w-full cursor-pointer border-2 p-3.5 text-left transition ${
                        isSelected
                          ? 'border-[#231b15] bg-[#231b15] text-[#faf4e4] shadow-[4px_4px_0_#7c5822]'
                          : 'border-[#231b15] bg-[#faf4e4] text-[#231b15] shadow-[3px_3px_0_#231b15] hover:bg-[#efe3c6]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className={`inline-flex items-center gap-1 ${
                            isSelected ? 'text-[#e6be68]' : 'text-[#6d5943]'
                          }`}
                        >
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          <span>{formatDateTime(reading.createdAt, locale)}</span>
                        </span>
                        <span
                          className={`border px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                            isSelected
                              ? 'border-[#e6be68]/70 bg-[#3a2d23] text-[#e6be68]'
                              : 'border-[#231b15]/50 bg-[#efe3c6] text-[#231b15]'
                          }`}
                        >
                          {modeLabel}
                        </span>
                      </div>

                      <h3 className="mt-1.5 text-sm font-semibold">
                        {spread ? spread.name[locale] : reading.spreadId}
                      </h3>

                      <p
                        className={`mt-1 line-clamp-2 text-xs ${
                          isSelected ? 'text-[#efe3c6]' : 'text-[#4b3c2d]'
                        }`}
                      >
                        {reading.question.trim() || copy.noQuestion}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px]">
                        <span
                          className={`border px-1.5 py-0.5 ${
                            isSelected
                              ? 'border-[#faf4e4]/35 text-[#faf4e4]'
                              : 'border-[#7c5822]/50 bg-[#fffaf0] text-[#4b3c2d]'
                          }`}
                        >
                          {resolveTopicDisplay(reading.topic, locale)}
                        </span>
                        <span className={isSelected ? 'text-[#e6be68]' : 'text-[#6d5943]'}>
                          {copy.cardsCount(reading.drawnCards.length)}
                        </span>
                        {reading.userNotes.trim().length > 0 && (
                          <span
                            className={`inline-flex items-center gap-1 ${
                              isSelected ? 'text-[#e6be68]' : 'text-[#7c5822]'
                            }`}
                          >
                            <FileText className="h-3 w-3" aria-hidden="true" />
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Detail View */}
              {selectedReading && (
                <article
                  data-testid="journal-reading-detail"
                  className="space-y-5 border-2 border-[#231b15] bg-[#faf4e4] p-5 shadow-[5px_5px_0_#231b15]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#231b15]/25 pb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#6d5943]">
                        <span className="border border-[#231b15] bg-[#efe3c6] px-2 py-0.5 font-semibold text-[#231b15] uppercase">
                          {selectedReading.mode === 'story' ? copy.modeStory : copy.modeFree}
                        </span>
                        <span className="border border-[#7c5822]/60 bg-[#fffaf0] px-2 py-0.5 text-[#4b3c2d]">
                          {resolveTopicDisplay(selectedReading.topic, locale)}
                        </span>
                        <span>{formatDateTime(selectedReading.createdAt, locale)}</span>
                      </div>

                      <h3 className="mt-2 text-xl font-semibold text-[#231b15]">
                        {getSpreadById(selectedReading.spreadId)?.name[locale] ??
                          selectedReading.spreadId}
                      </h3>

                      <p className="mt-1 text-sm text-[#4b3c2d]">
                        {selectedReading.question.trim() || copy.noQuestion}
                      </p>
                    </div>

                    <div>
                      {confirmDeleteId === selectedReading.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => void handleDeleteReading(selectedReading.id)}
                            className="cursor-pointer border border-[#7f1d1d] bg-[#7f1d1d] px-2.5 py-1 text-xs font-semibold text-[#faf4e4] uppercase hover:bg-[#991b1b]"
                          >
                            {copy.confirmDelete}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="cursor-pointer border border-[#231b15] bg-[#efe3c6] px-2.5 py-1 text-xs font-semibold text-[#231b15] uppercase hover:bg-[#e5d4ad]"
                          >
                            {copy.cancelDelete}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(selectedReading.id)}
                          className="inline-flex cursor-pointer items-center gap-1 border border-[#231b15]/50 bg-[#efe3c6] px-2.5 py-1 text-xs font-medium text-[#231b15] hover:border-[#7f1d1d] hover:text-[#7f1d1d]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.deleteReading}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Drawn Cards */}
                  <div>
                    <h4 className="mb-2.5 text-xs font-semibold tracking-wider text-[#6d5943] uppercase">
                      {copy.drawnCardsTitle}
                    </h4>
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {selectedReading.drawnCards.map((drawn, idx) => {
                        const card = getCardById(drawn.cardId);
                        const spread = getSpreadById(selectedReading.spreadId);
                        const posIndex = Number(drawn.positionId);
                        const position = Number.isInteger(posIndex)
                          ? spread?.positions[posIndex]
                          : spread?.positions[idx];
                        const imageUrl = card ? getSafeCardImageUrl(card.imageKey) : null;
                        const showImage =
                          Boolean(card) && Boolean(imageUrl) && !failedImages[card!.imageKey];

                        return (
                          <div
                            key={`${drawn.cardId}-${drawn.positionId}-${idx}`}
                            className="flex items-center gap-3 border border-[#231b15]/60 bg-[#efe3c6]/60 p-2.5"
                          >
                            {showImage ? (
                              <img
                                src={imageUrl!}
                                alt={card!.name[locale]}
                                onError={() =>
                                  setFailedImages((prev) => ({
                                    ...prev,
                                    [card!.imageKey]: true,
                                  }))
                                }
                                className={`h-16 w-10 shrink-0 border border-[#231b15] object-cover ${
                                  drawn.isReversed ? 'rotate-180' : ''
                                }`}
                              />
                            ) : (
                              <div className="flex h-16 w-10 shrink-0 items-center justify-center border border-[#231b15] bg-[#faf4e4] text-[10px] font-semibold text-[#7c5822]">
                                {idx + 1}
                              </div>
                            )}

                            <div className="min-w-0">
                              <p className="text-[11px] font-medium text-[#6d5943]">
                                {idx + 1}. {position ? position.label[locale] : drawn.positionId}
                              </p>
                              <p className="truncate text-sm font-semibold text-[#231b15]">
                                {card ? card.name[locale] : drawn.cardId}
                              </p>
                              <span
                                className={`mt-0.5 inline-block border px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                                  drawn.isReversed
                                    ? 'border-[#8e3b2e]/60 bg-[#f7e2dd] text-[#8e3b2e]'
                                    : 'border-[#231b15]/40 bg-[#faf4e4] text-[#231b15]'
                                }`}
                              >
                                {drawn.isReversed
                                  ? t(locale, 'reading.reversed')
                                  : t(locale, 'reading.upright')}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Rule-Based Summary */}
                  <div className="border border-[#231b15]/35 bg-[#fffaf0] p-4">
                    <h4 className="text-xs font-semibold tracking-wider text-[#6d5943] uppercase">
                      {copy.summaryTitle}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap text-[#231b15]">
                      {selectedReading.interpretationSummary}
                    </p>
                  </div>

                  {/* Optional AI Synthesis */}
                  {selectedReading.aiSynthesis && selectedReading.aiSynthesis.trim().length > 0 && (
                    <div className="border border-[#7c5822] bg-[#efe3c6]/70 p-4">
                      <h4 className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#7c5822] uppercase">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.aiSynthesisTitle}</span>
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap text-[#231b15]">
                        {selectedReading.aiSynthesis}
                      </p>
                    </div>
                  )}

                  {/* Personal Notes Editor (plain text only) */}
                  <div className="border-t border-[#231b15]/25 pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="journal-user-notes"
                        className="text-xs font-semibold tracking-wider text-[#231b15] uppercase"
                      >
                        {copy.notesTitle}
                      </label>
                      <span className="text-[11px] text-[#6d5943]">
                        {draftNotes.length}/{MAX_NOTE_LENGTH}
                      </span>
                    </div>

                    <textarea
                      id="journal-user-notes"
                      rows={4}
                      maxLength={MAX_NOTE_LENGTH}
                      value={draftNotes}
                      onChange={(e) => {
                        setDraftNotes(e.target.value);
                        setNotesSaved(false);
                      }}
                      placeholder={copy.notesPlaceholder}
                      className="mt-2 w-full border border-[#231b15] bg-[#fffaf0] p-3 text-sm leading-relaxed text-[#231b15] placeholder:text-[#8c7861] focus:ring-2 focus:ring-[#7c5822] focus:outline-none"
                    />

                    {saveError && (
                      <p role="alert" className="mt-2 text-xs font-medium text-[#7f1d1d]">
                        {saveError}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        disabled={isSavingNotes}
                        onClick={() => void handleSaveNotes()}
                        className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#231b15] px-4 py-2 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23] disabled:opacity-50"
                      >
                        {notesSaved ? (
                          <Check className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
                        ) : (
                          <Save className="h-3.5 w-3.5 text-[#e6be68]" aria-hidden="true" />
                        )}
                        <span>
                          {isSavingNotes
                            ? copy.savingNotes
                            : notesSaved
                              ? copy.savedNotes
                              : copy.saveNotes}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}
