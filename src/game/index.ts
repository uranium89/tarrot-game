import type { LayerDescriptor } from '@domain/index';

export const GAME_LAYER: LayerDescriptor = {
  id: 'game',
  label: 'PixiJS v8 Table & Shaders',
};

export {
  TarotTableScene,
  resolveTableclothTheme,
  type TableclothTheme,
  type TarotTableCallbacks,
  type TarotTableController,
  type TarotTableCosmetics,
  type TarotTableOptions,
  type TarotTableSfxKey,
} from './TarotTableScene';
export {
  CardView,
  CARD_WIDTH,
  CARD_HEIGHT,
  createCardBackContext,
  createCardFrontFrameContext,
  resolveCardBackPalette,
  resolveRwsAssetUrl,
  type CardBackPalette,
  type CardViewOptions,
} from './cards/CardView';
export {
  createVintageEngravingFilter,
  type VintageEngravingFilterOptions,
} from './shaders/vintageEngravingFilter';
