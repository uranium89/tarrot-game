import type { CosmeticUnlockRecord, UserProfileState } from '@domain/persistence/types';
import type { LocalizedText } from '@domain/tarot/types';

export type CosmeticKind = 'card_back' | 'tablecloth';

export interface CosmeticItem {
  readonly id: string;
  readonly kind: CosmeticKind;
  readonly cost: number;
  readonly isDefault: boolean;
  readonly name: LocalizedText;
  readonly description: LocalizedText;
  /** [primary, secondary, accent] CSS hex colors for shop preview swatches. */
  readonly previewColors: readonly [string, string, string];
}

export const DEFAULT_CARD_BACK_ID = 'classic_ivory';
export const DEFAULT_TABLECLOTH_ID = 'emerald_baize';

export const COSMETIC_CATALOG: readonly CosmeticItem[] = [
  // Card Backs
  {
    id: 'classic_ivory',
    kind: 'card_back',
    cost: 0,
    isDefault: true,
    name: {
      en: 'Classic Ivory',
      vi: 'Ngà Cổ Điển',
    },
    description: {
      en: 'The Atelier’s heirloom cream stock etched with a warm brass compass rose.',
      vi: 'Chất giấy ngà gia truyền của Atelier với hoa văn la bàn đồng cổ khắc chìm.',
    },
    previewColors: ['#f1e6cc', '#e6d6b3', '#b68635'],
  },
  {
    id: 'astral_woodcut',
    kind: 'card_back',
    cost: 30,
    isDefault: false,
    name: {
      en: 'Astral Woodcut',
      vi: 'Khắc Mộc Tinh Tú',
    },
    description: {
      en: 'Deep celestial indigo ink framed by orbital astrolabe rings and gilded stars.',
      vi: 'Sắc chàm thiên văn sâu thẳm viền vòng tinh cầu và ánh sao mạ vàng.',
    },
    previewColors: ['#18233a', '#11192b', '#d8bd74'],
  },
  {
    id: 'gilded_rose',
    kind: 'card_back',
    cost: 50,
    isDefault: false,
    name: {
      en: 'Gilded Rose',
      vi: 'Hoa Hồng Mạ Vàng',
    },
    description: {
      en: 'Crimson parlor damask embossed with a blooming eight-petal rose medallion.',
      vi: 'Gấm đỏ phòng trà dập nổi huy hiệu hoa hồng tám cánh viền vàng cổ.',
    },
    previewColors: ['#4b181f', '#371016', '#d9a857'],
  },
  {
    id: 'alchemist_sigil',
    kind: 'card_back',
    cost: 80,
    isDefault: false,
    name: {
      en: 'Alchemist Sigil',
      vi: 'Ấn Triện Giả Kim',
    },
    description: {
      en: 'Obsidian lampblack card stock sealed with sacred geometric hexagrams in gold leaf.',
      vi: 'Nền mực huyền bí đóng ấn hình học giả kim lồng ghép bằng lá vàng.',
    },
    previewColors: ['#1e1a18', '#151210', '#d5a94e'],
  },

  // Tablecloths
  {
    id: 'emerald_baize',
    kind: 'tablecloth',
    cost: 0,
    isDefault: true,
    name: {
      en: 'Emerald Baize',
      vi: 'Nỉ Lục Bảo',
    },
    description: {
      en: 'Traditional parlor wool baize in deep forest emerald with soft brass linework.',
      vi: 'Mặt nỉ len phòng trà truyền thống sắc lục bảo trầm cùng đường khắc đồng mảnh.',
    },
    previewColors: ['#1a382c', '#0a1712', '#c59f52'],
  },
  {
    id: 'aged_parchment',
    kind: 'tablecloth',
    cost: 30,
    isDefault: false,
    name: {
      en: 'Aged Parchment',
      vi: 'Giấy Da Cổ',
    },
    description: {
      en: 'Sun-warmed vellum surface inked with sepia astrolabe meridians and marginalia.',
      vi: 'Mặt giấy da dê ngả màu thời gian khắc họa kinh tuyến thiên văn mực nâu cổ.',
    },
    previewColors: ['#d9cab0', '#b19a72', '#5d4327'],
  },
  {
    id: 'midnight_velvet',
    kind: 'tablecloth',
    cost: 60,
    isDefault: false,
    name: {
      en: 'Midnight Velvet',
      vi: 'Nhung Đêm Huyền',
    },
    description: {
      en: 'Plush nocturnal plum-black velvet tuned for quiet late-night readings.',
      vi: 'Nhung đen ánh tím đêm tĩnh mịch dành riêng cho những buổi trải bài khuya.',
    },
    previewColors: ['#201e29', '#0b0a10', '#d4aa56'],
  },
  {
    id: 'botanical_ink',
    kind: 'tablecloth',
    cost: 90,
    isDefault: false,
    name: {
      en: 'Botanical Ink',
      vi: 'Mực Thảo Mộc',
    },
    description: {
      en: 'Herbarium moss linen hand-ruled in antique ochre and archival pine ink.',
      vi: 'Vải lanh rêu thảo mộc kẻ chỉ hoàng thổ cổ và mực thông lưu trữ.',
    },
    previewColors: ['#1f2d24', '#0c140f', '#cab072'],
  },
];

const COSMETIC_BY_ID: ReadonlyMap<string, CosmeticItem> = new Map(
  COSMETIC_CATALOG.map((item) => [item.id, item]),
);

export function getCosmeticById(cosmeticId: string): CosmeticItem | undefined {
  return COSMETIC_BY_ID.get(cosmeticId);
}

export function getCosmeticsByKind(kind: CosmeticKind): readonly CosmeticItem[] {
  return COSMETIC_CATALOG.filter((item) => item.kind === kind);
}

export function isCosmeticOwned(
  cosmeticId: string,
  unlockedCosmetics: readonly CosmeticUnlockRecord[],
): boolean {
  const item = COSMETIC_BY_ID.get(cosmeticId);
  if (!item) {
    return false;
  }
  if (item.isDefault) {
    return true;
  }
  return unlockedCosmetics.some((record) => record.cosmeticId === cosmeticId);
}

export type UnlockCosmeticFailureReason = 'not_found' | 'already_owned' | 'insufficient_reputation';

export type UnlockCosmeticResult =
  | {
      readonly ok: true;
      readonly item: CosmeticItem;
      readonly nextProfile: UserProfileState;
      readonly unlockRecord: CosmeticUnlockRecord;
    }
  | {
      readonly ok: false;
      readonly reason: UnlockCosmeticFailureReason;
    };

export interface UnlockCosmeticParams {
  readonly profile: UserProfileState;
  readonly unlockedCosmetics: readonly CosmeticUnlockRecord[];
  readonly cosmeticId: string;
  readonly nowIso?: string;
}

/**
 * Validates Reputation balance and ownership before unlocking a cosmetic item.
 */
export function unlockCosmetic(params: UnlockCosmeticParams): UnlockCosmeticResult {
  const { profile, unlockedCosmetics, cosmeticId } = params;
  const item = COSMETIC_BY_ID.get(cosmeticId);
  if (!item) {
    return { ok: false, reason: 'not_found' };
  }

  if (isCosmeticOwned(cosmeticId, unlockedCosmetics)) {
    return { ok: false, reason: 'already_owned' };
  }

  if (profile.reputationPoints < item.cost) {
    return { ok: false, reason: 'insufficient_reputation' };
  }

  const nowIso = params.nowIso ?? new Date().toISOString();

  return {
    ok: true,
    item,
    nextProfile: {
      ...profile,
      reputationPoints: profile.reputationPoints - item.cost,
      updatedAt: nowIso,
    },
    unlockRecord: {
      cosmeticId: item.id,
      unlockedAt: nowIso,
    },
  };
}

export type EquipCosmeticFailureReason = 'not_found' | 'not_owned';

export type EquipCosmeticResult =
  | {
      readonly ok: true;
      readonly item: CosmeticItem;
      readonly nextProfile: UserProfileState;
    }
  | {
      readonly ok: false;
      readonly reason: EquipCosmeticFailureReason;
    };

export interface EquipCosmeticParams {
  readonly profile: UserProfileState;
  readonly unlockedCosmetics: readonly CosmeticUnlockRecord[];
  readonly cosmeticId: string;
  readonly nowIso?: string;
}

/**
 * Validates that a cosmetic exists and is owned before equipping it onto the user profile.
 */
export function equipCosmetic(params: EquipCosmeticParams): EquipCosmeticResult {
  const { profile, unlockedCosmetics, cosmeticId } = params;
  const item = COSMETIC_BY_ID.get(cosmeticId);
  if (!item) {
    return { ok: false, reason: 'not_found' };
  }

  if (!isCosmeticOwned(cosmeticId, unlockedCosmetics)) {
    return { ok: false, reason: 'not_owned' };
  }

  const nowIso = params.nowIso ?? new Date().toISOString();

  return {
    ok: true,
    item,
    nextProfile: {
      ...profile,
      equippedCardBack: item.kind === 'card_back' ? item.id : profile.equippedCardBack,
      equippedTablecloth: item.kind === 'tablecloth' ? item.id : profile.equippedTablecloth,
      updatedAt: nowIso,
    },
  };
}
