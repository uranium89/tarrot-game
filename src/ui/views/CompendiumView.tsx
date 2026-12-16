import { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  Droplets,
  EyeOff,
  Flame,
  Lock,
  Mountain,
  Search,
  Sparkles,
  Wind,
  X,
} from 'lucide-react';
import { t } from '@domain/i18n/dictionary';
import type { CompendiumEntry, PersistenceRepository } from '@domain/persistence/types';
import {
  ALL_TAROT_CARDS,
  CUPS_CARDS,
  MAJOR_ARCANA_CARDS,
  PENTACLES_CARDS,
  SWORDS_CARDS,
  WANDS_CARDS,
  getCardById,
} from '@domain/tarot/cards';
import { getElementLabel } from '@domain/tarot/interpreter';
import type { Element, Locale, Suit, TarotCard } from '@domain/tarot/types';
import { resolveRwsAssetUrl } from '@game/cards/CardView';

export interface CompendiumViewProps {
  readonly repository: PersistenceRepository;
  readonly locale: Locale;
}

type GroupFilter = 'all' | 'major' | Suit;
type UnlockFilter = 'all' | 'unlocked' | 'locked';

interface CardGroup {
  readonly id: Exclude<GroupFilter, 'all'>;
  readonly title: { readonly en: string; readonly vi: string };
  readonly cards: readonly TarotCard[];
}

const CARD_GROUPS: readonly CardGroup[] = [
  {
    id: 'major',
    title: { en: t('en', 'arcana.major'), vi: t('vi', 'arcana.major') },
    cards: MAJOR_ARCANA_CARDS,
  },
  {
    id: 'wands',
    title: { en: t('en', 'suit.wands'), vi: t('vi', 'suit.wands') },
    cards: WANDS_CARDS,
  },
  {
    id: 'cups',
    title: { en: t('en', 'suit.cups'), vi: t('vi', 'suit.cups') },
    cards: CUPS_CARDS,
  },
  {
    id: 'swords',
    title: { en: t('en', 'suit.swords'), vi: t('vi', 'suit.swords') },
    cards: SWORDS_CARDS,
  },
  {
    id: 'pentacles',
    title: { en: t('en', 'suit.pentacles'), vi: t('vi', 'suit.pentacles') },
    cards: PENTACLES_CARDS,
  },
];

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

function isEntryUnlocked(entry: CompendiumEntry | undefined): entry is CompendiumEntry {
  return Boolean(entry && entry.timesDrawnUpright + entry.timesDrawnReversed > 0);
}

export function CompendiumView({ repository, locale }: CompendiumViewProps) {
  const [entries, setEntries] = useState<CompendiumEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all');
  const [unlockFilter, setUnlockFilter] = useState<UnlockFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Readonly<Record<string, boolean>>>({});

  const copy =
    locale === 'vi'
      ? {
          eyebrow: 'Kho Tàng Biểu Tượng 1909 RWS',
          subtitle:
            'Mỗi lá bài bạn rút trên bàn Tarot sẽ vén màn bức khắc họa RWS, ghi nhận số lần rút xuôi/ngược và mở khóa chú giải biểu tượng.',
          loading: 'Đang kiểm kê kho tàng 78 lá…',
          discoveredLabel: (count: number) => `${count} / ${ALL_TAROT_CARDS.length} lá đã mở khóa`,
          totalDrawsLabel: (upright: number, reversed: number) =>
            `Xuôi: ${upright} · Ngược: ${reversed}`,
          groupAll: 'Tất Cả (78)',
          statusAll: 'Tất Cả Trạng Thái',
          statusUnlocked: 'Đã Mở Khóa',
          statusLocked: 'Chưa Khám Phá',
          veiledSubtitle: 'Bị che phủ · Chưa rút',
          veiledCardHeading: 'Lá Bài Chưa Vén Màn',
          veiledInspectionBody:
            'Hãy rút lá bài này trong một trải bài hoặc chương cốt truyện để mở khóa tranh RWS 1909, tương ứng nguyên tố và luận giải biểu tượng.',
          elementCorrespondence: 'Tương Ứng Nguyên Tố',
          drawStats: 'Thống Kê Rút Bài',
          uprightCount: 'Số Lần Xuôi',
          reversedCount: 'Số Lần Ngược',
          noMatchingCards: 'Không có lá bài nào khớp với bộ lọc hiện tại.',
          resetFilters: 'Đặt Lại Bộ Lọc',
          closeDetail: 'Đóng chi tiết lá bài',
          uprightSection: 'Thông Điệp Xuôi',
          reversedSection: 'Thông Điệp Ngược',
        }
      : {
          eyebrow: '1909 Rider-Waite-Smith Archive',
          subtitle:
            'Each card drawn at the reading table lifts the veil—revealing RWS artwork, upright/reversed draw counts, elemental correspondences, and symbolism.',
          loading: 'Cataloging the 78-card archive…',
          discoveredLabel: (count: number) =>
            `${count} / ${ALL_TAROT_CARDS.length} cards discovered`,
          totalDrawsLabel: (upright: number, reversed: number) =>
            `Upright: ${upright} · Reversed: ${reversed}`,
          groupAll: 'All (78)',
          statusAll: 'All States',
          statusUnlocked: 'Discovered',
          statusLocked: 'Veiled',
          veiledSubtitle: 'Veiled · Undrawn',
          veiledCardHeading: 'Veiled Arcana Card',
          veiledInspectionBody:
            'Draw this card in a reading or story chapter to lift the veil and reveal its 1909 RWS artwork, elemental correspondence, and deep symbolism.',
          elementCorrespondence: 'Elemental Correspondence',
          drawStats: 'Draw Statistics',
          uprightCount: 'Upright Draws',
          reversedCount: 'Reversed Draws',
          noMatchingCards: 'No cards match your active filters.',
          resetFilters: 'Reset Filters',
          closeDetail: 'Close card detail',
          uprightSection: 'Upright Lore & Symbolism',
          reversedSection: 'Reversed Lore & Symbolism',
        };

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setLoadError(null);

    void repository
      .listCompendium()
      .then((rows) => {
        if (!cancelled) {
          setEntries(rows);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : 'Failed to load compendium.');
        }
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

  const entryByCardId = useMemo(
    () => new Map<string, CompendiumEntry>(entries.map((entry) => [entry.cardId, entry])),
    [entries],
  );

  const stats = useMemo(() => {
    let discovered = 0;
    let totalUpright = 0;
    let totalReversed = 0;
    for (const card of ALL_TAROT_CARDS) {
      const entry = entryByCardId.get(card.id);
      if (isEntryUnlocked(entry)) {
        discovered += 1;
        totalUpright += entry.timesDrawnUpright;
        totalReversed += entry.timesDrawnReversed;
      }
    }
    return { discovered, totalUpright, totalReversed };
  }, [entryByCardId]);

  const filteredGroups = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return CARD_GROUPS.filter((group) => groupFilter === 'all' || group.id === groupFilter)
      .map((group) => {
        const cards = group.cards.filter((card) => {
          const entry = entryByCardId.get(card.id);
          const unlocked = isEntryUnlocked(entry);

          if (unlockFilter === 'unlocked' && !unlocked) {
            return false;
          }
          if (unlockFilter === 'locked' && unlocked) {
            return false;
          }
          if (!query) {
            return true;
          }

          if (!unlocked) {
            // Do not leak hidden symbolism/keywords when searching veiled cards; match number/group only.
            const veiledText = `${card.number} ${card.arcana} ${card.suit ?? ''}`.toLowerCase();
            return veiledText.includes(query);
          }

          const keywordHaystack = [
            ...card.upright.keywords.map((kw) => `${kw.en} ${kw.vi}`),
            ...card.reversed.keywords.map((kw) => `${kw.en} ${kw.vi}`),
          ].join(' ');
          const haystack = [
            card.name.en,
            card.name.vi,
            getElementLabel(card.element, 'en'),
            getElementLabel(card.element, 'vi'),
            keywordHaystack,
          ]
            .join(' ')
            .toLowerCase();

          return haystack.includes(query);
        });

        return { ...group, cards };
      })
      .filter((group) => group.cards.length > 0);
  }, [entryByCardId, groupFilter, unlockFilter, searchQuery]);

  const selectedCard = selectedCardId ? getCardById(selectedCardId) : undefined;
  const selectedEntry = selectedCard ? entryByCardId.get(selectedCard.id) : undefined;
  const selectedUnlocked = isEntryUnlocked(selectedEntry);
  const progressPct = Math.round((stats.discovered / ALL_TAROT_CARDS.length) * 100);

  return (
    <section
      aria-label={t(locale, 'nav.compendium')}
      data-testid="compendium-view"
      className="mx-auto max-w-[1380px] space-y-5"
    >
      {/* Header */}
      <header className="border-2 border-[#231b15] bg-[#faf4e4] px-5 py-4 shadow-[4px_4px_0_#231b15]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.22em] text-[#6d5943] uppercase">{copy.eyebrow}</p>
            <h2 className="mt-0.5 flex items-center gap-2 text-2xl font-semibold tracking-wide text-[#231b15]">
              <BookMarked className="h-5 w-5 text-[#7c5822]" aria-hidden="true" />
              <span>{t(locale, 'compendium.title')}</span>
            </h2>
            <p className="mt-1 max-w-3xl text-xs leading-relaxed text-[#4b3c2d]">{copy.subtitle}</p>
          </div>

          <div className="min-w-[210px] border border-[#231b15] bg-[#efe3c6] px-3.5 py-2.5">
            <div className="flex items-center justify-between gap-3 text-xs font-semibold text-[#231b15]">
              <span>{copy.discoveredLabel(stats.discovered)}</span>
              <span>{progressPct}%</span>
            </div>
            <div className="mt-1.5 h-2 w-full border border-[#231b15] bg-[#faf4e4]">
              <div
                className="h-full bg-[#7c5822] transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-[#4b3c2d]">
              {copy.totalDrawsLabel(stats.totalUpright, stats.totalReversed)}
            </p>
          </div>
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

      {/* Filter Controls */}
      <div className="space-y-3 border-2 border-[#231b15] bg-[#faf4e4] p-4 shadow-[4px_4px_0_#231b15]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Group tabs */}
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Arcana and suit filter">
            {(
              [
                { id: 'all', label: copy.groupAll },
                ...CARD_GROUPS.map((g) => ({ id: g.id, label: g.title[locale] })),
              ] as const
            ).map((tab) => {
              const active = groupFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setGroupFilter(tab.id)}
                  className={`cursor-pointer border px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? 'border-[#231b15] bg-[#231b15] text-[#faf4e4]'
                      : 'border-[#231b15]/60 bg-[#efe3c6] text-[#231b15] hover:bg-[#e5d4ad]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Status Filter */}
            <select
              aria-label="Unlock status filter"
              value={unlockFilter}
              onChange={(e) => setUnlockFilter(e.target.value as UnlockFilter)}
              className="cursor-pointer border border-[#231b15] bg-[#efe3c6] px-2.5 py-1.5 text-xs font-semibold text-[#231b15] focus:ring-2 focus:ring-[#7c5822] focus:outline-none"
            >
              <option value="all">{copy.statusAll}</option>
              <option value="unlocked">{copy.statusUnlocked}</option>
              <option value="locked">{copy.statusLocked}</option>
            </select>

            {/* Search */}
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-2 left-2.5 h-3.5 w-3.5 text-[#6d5943]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label={t(locale, 'compendium.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(locale, 'compendium.searchPlaceholder')}
                className="w-60 border border-[#231b15] bg-[#fffaf0] py-1 pr-3 pl-8 text-xs text-[#231b15] placeholder:text-[#8c7861] focus:ring-2 focus:ring-[#7c5822] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="border-2 border-[#231b15] bg-[#faf4e4] px-6 py-14 text-center text-sm text-[#4b3c2d] shadow-[4px_4px_0_#231b15]">
          {copy.loading}
        </div>
      ) : filteredGroups.length === 0 ? (
        <div className="border-2 border-[#231b15] bg-[#faf4e4] px-6 py-10 text-center shadow-[4px_4px_0_#231b15]">
          <p className="text-sm font-semibold text-[#231b15]">{copy.noMatchingCards}</p>
          <button
            type="button"
            onClick={() => {
              setGroupFilter('all');
              setUnlockFilter('all');
              setSearchQuery('');
            }}
            className="mt-3 cursor-pointer border border-[#231b15] bg-[#efe3c6] px-3 py-1.5 text-xs font-semibold uppercase hover:bg-[#e5d4ad]"
          >
            {copy.resetFilters}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredGroups.map((group) => {
            const unlockedInGroup = group.cards.filter((c) =>
              isEntryUnlocked(entryByCardId.get(c.id)),
            ).length;

            return (
              <section
                key={group.id}
                aria-label={group.title[locale]}
                className="border-2 border-[#231b15] bg-[#faf4e4] p-4 shadow-[4px_4px_0_#231b15]"
              >
                <div className="mb-3 flex items-center justify-between border-b border-[#231b15]/25 pb-2">
                  <h3 className="text-base font-semibold tracking-wide text-[#231b15]">
                    {group.title[locale]}
                  </h3>
                  <span className="text-xs font-semibold text-[#6d5943]">
                    {unlockedInGroup} / {group.cards.length}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7">
                  {group.cards.map((card) => {
                    const entry = entryByCardId.get(card.id);
                    const unlocked = isEntryUnlocked(entry);
                    const imageUrl = getSafeCardImageUrl(card.imageKey);
                    const showImage = unlocked && Boolean(imageUrl) && !failedImages[card.imageKey];

                    return (
                      <button
                        key={card.id}
                        type="button"
                        data-testid={`compendium-card-${card.id}`}
                        data-unlocked={unlocked ? 'true' : 'false'}
                        onClick={() => setSelectedCardId(card.id)}
                        className={`group flex cursor-pointer flex-col border-2 p-2 text-left transition ${
                          unlocked
                            ? 'border-[#231b15] bg-[#fffaf0] shadow-[3px_3px_0_#231b15] hover:-translate-y-0.5 hover:bg-[#efe3c6]'
                            : 'border-dashed border-[#231b15]/55 bg-[#efe3c6]/60 opacity-85 hover:border-[#231b15] hover:opacity-100'
                        }`}
                      >
                        {unlocked ? (
                          <>
                            <div className="relative aspect-[7/12] w-full overflow-hidden border border-[#231b15] bg-[#e9dcc0]">
                              {showImage ? (
                                <img
                                  src={imageUrl!}
                                  alt={card.name[locale]}
                                  loading="lazy"
                                  onError={() =>
                                    setFailedImages((prev) => ({
                                      ...prev,
                                      [card.imageKey]: true,
                                    }))
                                  }
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <div className="flex h-full items-center justify-center p-2 text-center text-xs font-semibold text-[#7c5822]">
                                  {card.name[locale]}
                                </div>
                              )}
                            </div>

                            <p className="mt-2 truncate text-xs font-semibold text-[#231b15]">
                              {card.name[locale]}
                            </p>

                            <div className="mt-1 flex items-center justify-between gap-1 text-[10px] text-[#6d5943]">
                              <span className="inline-flex items-center gap-0.5">
                                {renderElementIcon(card.element)}
                                <span>{getElementLabel(card.element, locale)}</span>
                              </span>
                              <span className="font-semibold text-[#231b15]">
                                ↑{entry.timesDrawnUpright} ↓{entry.timesDrawnReversed}
                              </span>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="flex aspect-[7/12] w-full flex-col items-center justify-center border border-dashed border-[#7c5822]/60 bg-[#e6d6b3]/50 p-2 text-center">
                              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#7c5822]/60 bg-[#faf4e4]/80">
                                <Lock className="h-4 w-4 text-[#7c5822]" aria-hidden="true" />
                              </div>
                              <span className="mt-2 text-[10px] font-semibold tracking-wider text-[#6d5943] uppercase">
                                #{card.number}
                              </span>
                              <span className="mt-1 text-[10px] text-[#6d5943]">
                                {t(locale, 'compendium.locked')}
                              </span>
                            </div>
                            <p className="mt-2 truncate text-xs font-medium text-[#6d5943]">
                              {copy.veiledCardHeading}
                            </p>
                            <p className="mt-0.5 text-[10px] text-[#8c7861]">
                              {copy.veiledSubtitle}
                            </p>
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Card Detail Modal */}
      {selectedCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="compendium-detail-title"
          data-testid="compendium-card-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231b15]/60 p-4 backdrop-blur-[1px]"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border-2 border-[#231b15] bg-[#faf4e4] text-[#231b15] shadow-[6px_6px_0_#231b15]">
            <header className="flex items-start justify-between gap-4 border-b border-[#231b15]/30 bg-[#efe3c6] px-5 py-4">
              <div>
                <p className="text-[11px] tracking-[0.2em] text-[#6d5943] uppercase">
                  {selectedCard.arcana === 'major'
                    ? t(locale, 'arcana.major')
                    : t(locale, `suit.${selectedCard.suit ?? 'wands'}`)}
                </p>
                <h3 id="compendium-detail-title" className="mt-0.5 text-xl font-semibold">
                  {selectedUnlocked ? selectedCard.name[locale] : copy.veiledCardHeading}
                </h3>
              </div>

              <button
                type="button"
                aria-label={copy.closeDetail}
                onClick={() => setSelectedCardId(null)}
                className="cursor-pointer border border-[#231b15] bg-[#faf4e4] p-1.5 hover:bg-[#e5d4ad]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            {!selectedUnlocked ? (
              <div className="space-y-4 px-6 py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-[#7c5822] bg-[#efe3c6]">
                  <EyeOff className="h-6 w-6 text-[#7c5822]" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold tracking-wider text-[#6d5943] uppercase">
                  #{selectedCard.number} · {t(locale, 'compendium.locked')}
                </p>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-[#4b3c2d]">
                  {copy.veiledInspectionBody}
                </p>
              </div>
            ) : (
              <div className="space-y-5 p-5">
                <div className="grid gap-5 sm:grid-cols-[170px_minmax(0,1fr)]">
                  <div className="border-2 border-[#231b15] bg-[#e9dcc0] p-1.5">
                    {(() => {
                      const url = getSafeCardImageUrl(selectedCard.imageKey);
                      const canShow = Boolean(url) && !failedImages[selectedCard.imageKey];
                      return canShow ? (
                        <img
                          src={url!}
                          alt={selectedCard.name[locale]}
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [selectedCard.imageKey]: true,
                            }))
                          }
                          className="w-full object-cover"
                        />
                      ) : (
                        <div className="flex aspect-[7/12] items-center justify-center p-3 text-center text-xs font-semibold text-[#7c5822]">
                          {selectedCard.name[locale]}
                        </div>
                      );
                    })()}
                  </div>

                  <div className="space-y-3">
                    <div className="border border-[#231b15]/40 bg-[#fffaf0] p-3">
                      <p className="text-[11px] font-semibold tracking-wider text-[#6d5943] uppercase">
                        {copy.elementCorrespondence}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#231b15]">
                        {renderElementIcon(selectedCard.element)}
                        <span>{getElementLabel(selectedCard.element, locale)}</span>
                      </p>
                    </div>

                    <div className="border border-[#231b15]/40 bg-[#fffaf0] p-3">
                      <p className="text-[11px] font-semibold tracking-wider text-[#6d5943] uppercase">
                        {copy.drawStats}
                      </p>
                      <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                        <div className="border border-[#231b15]/30 bg-[#efe3c6] px-2.5 py-1.5">
                          <span className="text-[#6d5943]">{copy.uprightCount}: </span>
                          <strong className="text-[#231b15]">
                            {selectedEntry.timesDrawnUpright}
                          </strong>
                        </div>
                        <div className="border border-[#231b15]/30 bg-[#efe3c6] px-2.5 py-1.5">
                          <span className="text-[#6d5943]">{copy.reversedCount}: </span>
                          <strong className="text-[#231b15]">
                            {selectedEntry.timesDrawnReversed}
                          </strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Upright Lore & Symbolism */}
                <div className="border border-[#231b15]/40 bg-[#fffaf0] p-4">
                  <h4 className="text-xs font-semibold tracking-wider text-[#231b15] uppercase">
                    {copy.uprightSection}
                  </h4>
                  <p className="mt-1.5 text-xs font-medium text-[#7c5822]">
                    {selectedCard.upright.keywords.map((k) => k[locale]).join(' · ')}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#231b15]">
                    {selectedCard.upright.summary[locale]}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#4b3c2d]">
                    <strong>{t(locale, 'reading.symbolism')}:</strong>{' '}
                    {selectedCard.upright.symbolism[locale]}
                  </p>
                </div>

                {/* Reversed Lore & Symbolism */}
                <div className="border border-[#8e3b2e]/40 bg-[#fdf4f1] p-4">
                  <h4 className="text-xs font-semibold tracking-wider text-[#8e3b2e] uppercase">
                    {copy.reversedSection}
                  </h4>
                  <p className="mt-1.5 text-xs font-medium text-[#8e3b2e]">
                    {selectedCard.reversed.keywords.map((k) => k[locale]).join(' · ')}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#231b15]">
                    {selectedCard.reversed.summary[locale]}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#4b3c2d]">
                    <strong>{t(locale, 'reading.symbolism')}:</strong>{' '}
                    {selectedCard.reversed.symbolism[locale]}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
