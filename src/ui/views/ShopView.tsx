import { useEffect, useMemo, useState } from 'react';
import { Award, Check, Lock, Sparkles, Store } from 'lucide-react';
import {
  equipCosmetic,
  getCosmeticById,
  getCosmeticsByKind,
  isCosmeticOwned,
  unlockCosmetic,
  type CosmeticItem,
} from '@domain/cosmetics/catalog';
import {
  createDefaultProfile,
  type CosmeticUnlockRecord,
  type PersistenceRepository,
  type UserProfileState,
} from '@domain/persistence/types';
import type { Locale } from '@domain/tarot/types';

export interface ShopViewProps {
  readonly repository: PersistenceRepository;
  readonly locale: Locale;
  readonly profile: UserProfileState | null;
  readonly onProfileUpdate: (nextProfile: UserProfileState) => void;
  readonly onBackToTable?: () => void;
}

export function ShopView({
  repository,
  locale,
  profile,
  onProfileUpdate,
  onBackToTable,
}: ShopViewProps) {
  const [unlockedRecords, setUnlockedRecords] = useState<CosmeticUnlockRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pendingConfirmItem, setPendingConfirmItem] = useState<CosmeticItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);
  const [feedbackSuccess, setFeedbackSuccess] = useState<string | null>(null);

  const effectiveProfile = useMemo(() => profile ?? createDefaultProfile(), [profile]);

  const cardBacks = useMemo(() => getCosmeticsByKind('card_back'), []);
  const tablecloths = useMemo(() => getCosmeticsByKind('tablecloth'), []);

  const equippedBackItem = getCosmeticById(effectiveProfile.equippedCardBack);
  const equippedClothItem = getCosmeticById(effectiveProfile.equippedTablecloth);

  const copy =
    locale === 'vi'
      ? {
          eyebrow: 'Xưởng Chế Tác Cổ Vật Atelier',
          title: 'Cửa Hàng Cổ Vật',
          subtitle:
            'Dùng Điểm Danh Tiếng (RP) tích lũy từ các lần trải bài để mở khóa mặt lưng lá bài và khăn trải bàn khắc đồng, áp dụng tức thì lên bàn Tarot.',
          reputationLabel: 'Danh Tiếng Hiện Có',
          reputationUnit: 'RP',
          equippedBackLabel: 'Mặt Lưng Đang Dùng',
          equippedClothLabel: 'Khăn Trải Bàn Đang Dùng',
          backToTable: 'Quay Lại Bàn Trải Bài',
          cardBacksSection: 'Mặt Lưng Lá Bài Cổ Điển',
          tableclothsSection: 'Khăn Trải Bàn Nghi Thức',
          loading: 'Đang kiểm tra tủ cổ vật…',
          statusEquipped: 'Đang Trang Bị',
          statusOwned: 'Đã Sở Hữu',
          statusLocked: 'Chưa Mở Khóa',
          equipBtn: 'Trang Bị',
          equippedBtn: 'Đang Dùng',
          unlockBtn: 'Mở Khóa',
          insufficientRep: 'Chưa đủ Danh Tiếng',
          confirmTitle: 'Xác Nhận Mở Khóa Cổ Vật',
          confirmBody: (name: string, cost: number, remaining: number) =>
            `Bạn có muốn dùng ${cost} RP để mở khóa "${name}"? Số dư còn lại sẽ là ${remaining} RP.`,
          confirmAction: 'Xác Nhận Mua',
          cancelAction: 'Hủy Bỏ',
          purchaseSuccess: (name: string) => `Đã mở khóa "${name}". Bạn có thể trang bị ngay!`,
          equipSuccess: (name: string) => `Đã trang bị "${name}" lên bàn Tarot.`,
          errInsufficient: 'Bạn chưa đủ Điểm Danh Tiếng để mở khóa vật phẩm này.',
          errAlreadyOwned: 'Bạn đã sở hữu vật phẩm này rồi.',
          errNotOwned: 'Vật phẩm chưa được mở khóa nên không thể trang bị.',
          errNotFound: 'Không tìm thấy vật phẩm trong danh mục.',
        }
      : {
          eyebrow: 'Atelier Curio & Cosmetic Ledger',
          title: 'Atelier Shop',
          subtitle:
            'Spend Reputation Points (RP) earned from completed readings to unlock vintage card backs and ritual tablecloths applied live on the table.',
          reputationLabel: 'Reputation Balance',
          reputationUnit: 'RP',
          equippedBackLabel: 'Equipped Card Back',
          equippedClothLabel: 'Equipped Tablecloth',
          backToTable: 'Return to Reading Table',
          cardBacksSection: 'Vintage Card Backs',
          tableclothsSection: 'Ritual Tablecloths',
          loading: 'Inspecting the Atelier curios…',
          statusEquipped: 'Equipped',
          statusOwned: 'Owned',
          statusLocked: 'Locked',
          equipBtn: 'Equip',
          equippedBtn: 'Equipped',
          unlockBtn: 'Unlock',
          insufficientRep: 'Insufficient Reputation',
          confirmTitle: 'Confirm Cosmetic Purchase',
          confirmBody: (name: string, cost: number, remaining: number) =>
            `Spend ${cost} RP to unlock "${name}"? Your remaining balance will be ${remaining} RP.`,
          confirmAction: 'Confirm Purchase',
          cancelAction: 'Cancel',
          purchaseSuccess: (name: string) => `Unlocked "${name}". Ready to equip!`,
          equipSuccess: (name: string) => `Equipped "${name}" onto your Tarot table.`,
          errInsufficient: 'Insufficient Reputation points to unlock this item.',
          errAlreadyOwned: 'You already own this cosmetic item.',
          errNotOwned: 'You must unlock this cosmetic before equipping it.',
          errNotFound: 'Cosmetic item was not found in the catalog.',
        };

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setFeedbackError(null);

    void repository
      .listCosmeticUnlocks()
      .then((records) => {
        if (!cancelled) {
          setUnlockedRecords(records);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setFeedbackError(
            err instanceof Error ? err.message : 'Failed to load unlocked cosmetics.',
          );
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

  const handleConfirmPurchase = async () => {
    if (!pendingConfirmItem || isSubmitting) {
      return;
    }
    setFeedbackError(null);
    setFeedbackSuccess(null);

    const validation = unlockCosmetic({
      profile: effectiveProfile,
      unlockedCosmetics: unlockedRecords,
      cosmeticId: pendingConfirmItem.id,
    });

    if (!validation.ok) {
      const msg =
        validation.reason === 'insufficient_reputation'
          ? copy.errInsufficient
          : validation.reason === 'already_owned'
            ? copy.errAlreadyOwned
            : copy.errNotFound;
      setFeedbackError(msg);
      setPendingConfirmItem(null);
      return;
    }

    setIsSubmitting(true);
    try {
      await repository.unlockCosmetic(validation.unlockRecord);
      await repository.saveProfile(validation.nextProfile);
      setUnlockedRecords((prev) => [...prev, validation.unlockRecord]);
      onProfileUpdate(validation.nextProfile);
      setFeedbackSuccess(copy.purchaseSuccess(validation.item.name[locale]));
      setPendingConfirmItem(null);
    } catch (err) {
      setFeedbackError(err instanceof Error ? err.message : 'Failed to complete purchase.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEquip = async (item: CosmeticItem) => {
    if (isSubmitting) {
      return;
    }
    setFeedbackError(null);
    setFeedbackSuccess(null);

    const validation = equipCosmetic({
      profile: effectiveProfile,
      unlockedCosmetics: unlockedRecords,
      cosmeticId: item.id,
    });

    if (!validation.ok) {
      setFeedbackError(validation.reason === 'not_owned' ? copy.errNotOwned : copy.errNotFound);
      return;
    }

    setIsSubmitting(true);
    try {
      await repository.saveProfile(validation.nextProfile);
      onProfileUpdate(validation.nextProfile);
      setFeedbackSuccess(copy.equipSuccess(validation.item.name[locale]));
    } catch (err) {
      setFeedbackError(err instanceof Error ? err.message : 'Failed to equip cosmetic.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderCosmeticCard = (item: CosmeticItem) => {
    const owned = isCosmeticOwned(item.id, unlockedRecords);
    const isEquipped =
      item.kind === 'card_back'
        ? effectiveProfile.equippedCardBack === item.id
        : effectiveProfile.equippedTablecloth === item.id;
    const canAfford = effectiveProfile.reputationPoints >= item.cost;
    const [primary, secondary, accent] = item.previewColors;

    return (
      <article
        key={item.id}
        data-testid={`shop-item-${item.id}`}
        className={`flex flex-col justify-between border-2 p-4 transition ${
          isEquipped
            ? 'border-[#231b15] bg-[#fffaf0] shadow-[4px_4px_0_#7c5822]'
            : 'border-[#231b15] bg-[#faf4e4] shadow-[4px_4px_0_#231b15]'
        }`}
      >
        <div>
          <div className="flex items-start gap-3.5">
            {/* Vintage Preview Swatch */}
            {item.kind === 'card_back' ? (
              <div
                aria-hidden="true"
                className="flex h-24 w-14 shrink-0 items-center justify-center rounded-md border-2 border-[#231b15] p-1"
                style={{ backgroundColor: primary }}
              >
                <div
                  className="flex h-full w-full items-center justify-center rounded-sm border"
                  style={{ backgroundColor: secondary, borderColor: accent }}
                >
                  <div
                    className="h-5 w-5 rotate-45 border"
                    style={{ borderColor: accent, backgroundColor: primary }}
                  />
                </div>
              </div>
            ) : (
              <div
                aria-hidden="true"
                className="flex h-20 w-24 shrink-0 items-center justify-center rounded-sm border-2 border-[#231b15]"
                style={{
                  background: `radial-gradient(circle, ${primary} 0%, ${secondary} 100%)`,
                }}
              >
                <div
                  className="h-10 w-10 rounded-full border border-dashed"
                  style={{ borderColor: accent }}
                />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-base font-semibold text-[#231b15]">{item.name[locale]}</h4>
                {isEquipped ? (
                  <span className="inline-flex items-center gap-1 border border-[#231b15] bg-[#231b15] px-2 py-0.5 text-[10px] font-semibold text-[#e6be68] uppercase">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    <span>{copy.statusEquipped}</span>
                  </span>
                ) : owned ? (
                  <span className="border border-[#7c5822] bg-[#efe3c6] px-2 py-0.5 text-[10px] font-semibold text-[#231b15] uppercase">
                    {copy.statusOwned}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 border border-[#231b15]/60 bg-[#fffaf0] px-2 py-0.5 text-[10px] font-semibold text-[#7c5822] uppercase">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    <span>
                      {item.cost} {copy.reputationUnit}
                    </span>
                  </span>
                )}
              </div>

              <p className="mt-1.5 text-xs leading-relaxed text-[#4b3c2d]">
                {item.description[locale]}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-end gap-2 border-t border-[#231b15]/20 pt-3">
          {owned ? (
            <button
              type="button"
              disabled={isEquipped || isSubmitting}
              onClick={() => void handleEquip(item)}
              className={`cursor-pointer border px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase transition disabled:cursor-default ${
                isEquipped
                  ? 'border-[#231b15]/40 bg-[#efe3c6] text-[#6d5943]'
                  : 'border-[#231b15] bg-[#231b15] text-[#faf4e4] hover:bg-[#3a2d23]'
              }`}
            >
              {isEquipped ? copy.equippedBtn : copy.equipBtn}
            </button>
          ) : (
            <div className="flex w-full items-center justify-between gap-2">
              {!canAfford ? (
                <span className="text-[11px] font-medium text-[#8e3b2e]">
                  {copy.insufficientRep}
                </span>
              ) : (
                <span />
              )}
              <button
                type="button"
                disabled={!canAfford || isSubmitting}
                onClick={() => {
                  setFeedbackError(null);
                  setFeedbackSuccess(null);
                  setPendingConfirmItem(item);
                }}
                className="cursor-pointer border border-[#231b15] bg-[#efe3c6] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#231b15] uppercase transition hover:bg-[#e5d4ad] disabled:cursor-not-allowed disabled:opacity-45"
              >
                {copy.unlockBtn} · {item.cost} {copy.reputationUnit}
              </button>
            </div>
          )}
        </div>
      </article>
    );
  };

  return (
    <section
      aria-label={copy.title}
      data-testid="shop-view"
      className="mx-auto max-w-[1380px] space-y-6"
    >
      {/* Header & Reputation Ledger */}
      <header className="border-2 border-[#231b15] bg-[#faf4e4] px-5 py-4 shadow-[4px_4px_0_#231b15]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.22em] text-[#6d5943] uppercase">{copy.eyebrow}</p>
            <h2 className="mt-0.5 flex items-center gap-2 text-2xl font-semibold tracking-wide text-[#231b15]">
              <Store className="h-5 w-5 text-[#7c5822]" aria-hidden="true" />
              <span>{copy.title}</span>
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#4b3c2d]">{copy.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              data-testid="shop-reputation-balance"
              className="border-2 border-[#231b15] bg-[#231b15] px-4 py-2 text-[#faf4e4] shadow-[3px_3px_0_#7c5822]"
            >
              <p className="text-[10px] tracking-[0.18em] text-[#e6be68] uppercase">
                {copy.reputationLabel}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-lg font-semibold">
                <Award className="h-4 w-4 text-[#e6be68]" aria-hidden="true" />
                <span>
                  {effectiveProfile.reputationPoints} {copy.reputationUnit}
                </span>
              </p>
            </div>

            {onBackToTable && (
              <button
                type="button"
                onClick={onBackToTable}
                className="cursor-pointer border border-[#231b15] bg-[#efe3c6] px-3.5 py-2 text-xs font-semibold tracking-wider text-[#231b15] uppercase transition hover:bg-[#e5d4ad]"
              >
                {copy.backToTable}
              </button>
            )}
          </div>
        </div>

        {/* Active Loadout Strip */}
        <div className="mt-4 flex flex-wrap gap-3 border-t border-[#231b15]/20 pt-3 text-xs text-[#4b3c2d]">
          <span className="border border-[#231b15]/40 bg-[#efe3c6] px-2.5 py-1">
            <strong>{copy.equippedBackLabel}:</strong>{' '}
            {equippedBackItem?.name[locale] ?? effectiveProfile.equippedCardBack}
          </span>
          <span className="border border-[#231b15]/40 bg-[#efe3c6] px-2.5 py-1">
            <strong>{copy.equippedClothLabel}:</strong>{' '}
            {equippedClothItem?.name[locale] ?? effectiveProfile.equippedTablecloth}
          </span>
        </div>
      </header>

      {feedbackError && (
        <div
          role="alert"
          className="border-2 border-[#7f1d1d] bg-[#fef2f2] px-4 py-3 text-xs font-medium text-[#7f1d1d]"
        >
          {feedbackError}
        </div>
      )}

      {feedbackSuccess && (
        <div
          role="status"
          className="flex items-center gap-2 border-2 border-[#231b15] bg-[#efe3c6] px-4 py-3 text-xs font-semibold text-[#231b15]"
        >
          <Sparkles className="h-4 w-4 text-[#7c5822]" aria-hidden="true" />
          <span>{feedbackSuccess}</span>
        </div>
      )}

      {isLoading ? (
        <div className="border-2 border-[#231b15] bg-[#faf4e4] px-6 py-14 text-center text-sm text-[#4b3c2d] shadow-[4px_4px_0_#231b15]">
          {copy.loading}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Card Backs */}
          <section aria-label={copy.cardBacksSection} className="space-y-3">
            <h3 className="text-base font-semibold tracking-wide text-[#231b15] uppercase">
              {copy.cardBacksSection}
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {cardBacks.map((item) => renderCosmeticCard(item))}
            </div>
          </section>

          {/* Tablecloths */}
          <section aria-label={copy.tableclothsSection} className="space-y-3">
            <h3 className="text-base font-semibold tracking-wide text-[#231b15] uppercase">
              {copy.tableclothsSection}
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {tablecloths.map((item) => renderCosmeticCard(item))}
            </div>
          </section>
        </div>
      )}

      {/* Purchase Confirmation Modal */}
      {pendingConfirmItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="shop-confirm-title"
          data-testid="shop-purchase-confirm-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231b15]/60 p-4 backdrop-blur-[1px]"
        >
          <div className="w-full max-w-md border-2 border-[#231b15] bg-[#faf4e4] p-5 text-[#231b15] shadow-[6px_6px_0_#231b15]">
            <h3 id="shop-confirm-title" className="text-lg font-semibold">
              {copy.confirmTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4b3c2d]">
              {copy.confirmBody(
                pendingConfirmItem.name[locale],
                pendingConfirmItem.cost,
                Math.max(0, effectiveProfile.reputationPoints - pendingConfirmItem.cost),
              )}
            </p>
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setPendingConfirmItem(null)}
                className="cursor-pointer border border-[#231b15] bg-[#efe3c6] px-3.5 py-2 text-xs font-semibold tracking-wider text-[#231b15] uppercase hover:bg-[#e5d4ad]"
              >
                {copy.cancelAction}
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => void handleConfirmPurchase()}
                className="cursor-pointer border border-[#231b15] bg-[#231b15] px-4 py-2 text-xs font-semibold tracking-wider text-[#faf4e4] uppercase hover:bg-[#3a2d23] disabled:opacity-50"
              >
                {copy.confirmAction}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
