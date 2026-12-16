import {
  Application,
  Container,
  DEG_TO_RAD,
  FederatedPointerEvent,
  FillGradient,
  Filter,
  Graphics,
  GraphicsContext,
  Text,
  type Ticker,
} from 'pixi.js';
import { DICTIONARY } from '@domain/i18n/dictionary';
import {
  createRitualState,
  cutDeck,
  pickCard,
  proceedToCut,
  resetRitual,
  revealAllCards,
  revealCard,
  startShuffle,
  type RitualDrawnCard,
  type RitualPhase,
  type RitualState,
} from '@domain/tarot/ritual';
import { getSpreadById } from '@domain/tarot/spreads';
import type { Locale, SpreadDefinition, SpreadId } from '@domain/tarot/types';
import {
  CARD_HEIGHT,
  CARD_RADIUS,
  CARD_WIDTH,
  CardView,
  createCardBackContext,
  createCardFrontFrameContext,
} from './cards/CardView';
import { createVintageEngravingFilter } from './shaders/vintageEngravingFilter';

export type TarotTableSfxKey =
  | 'sfx_shuffle'
  | 'sfx_cut'
  | 'sfx_card_hover'
  | 'sfx_card_pick'
  | 'sfx_card_flip'
  | 'sfx_reading_complete'
  | 'sfx_ui_click';

export interface TarotTableCallbacks {
  readonly onRitualPhaseChange?: (phase: RitualPhase, state: RitualState) => void;
  readonly onCardPicked?: (
    drawnCard: RitualDrawnCard,
    index: number,
    remainingToPick: number,
  ) => void;
  readonly onCardFlipped?: (drawnCard: RitualDrawnCard, index: number) => void;
  readonly onCardInspected?: (drawnCard: RitualDrawnCard, index: number) => void;
  readonly onSfx?: (key: TarotTableSfxKey) => void;
}

export interface TarotTableOptions {
  readonly spreadId?: SpreadId;
  readonly locale?: Locale;
  readonly allowReversed?: boolean;
  readonly cardBackId?: string;
  readonly tableclothId?: string;
  readonly callbacks?: TarotTableCallbacks;
}

export interface TarotTableCosmetics {
  readonly cardBackId?: string;
  readonly tableclothId?: string;
}

export interface TarotTableController {
  mount(container: HTMLElement): Promise<void>;
  destroy(): void;
  startNewReading(options?: { spreadId?: SpreadId; allowReversed?: boolean }): void;
  setSpread(spreadId: SpreadId): void;
  setLocale(locale: Locale): void;
  setAllowReversed(allowReversed: boolean): void;
  setCardBack(cardBackId: string): void;
  setTablecloth(tableclothId: string): void;
  setCosmetics(cosmetics: TarotTableCosmetics): void;
  setCallbacks(callbacks: TarotTableCallbacks): void;
  triggerShuffle(): void;
  proceedToCut(): void;
  performCut(cutRatio?: number): void;
  revealNextCard(): void;
  revealAllCards(): void;
  getState(): RitualState;
}

export interface TableclothTheme {
  readonly centerColor: number;
  readonly edgeColor: number;
  readonly filigreeColor: number;
  readonly labelColor: number;
}

const TABLECLOTH_THEMES: Readonly<Record<string, TableclothTheme>> = {
  emerald_baize: {
    centerColor: 0x1a382c,
    edgeColor: 0x0a1712,
    filigreeColor: 0xc59f52,
    labelColor: 0xe9d8b4,
  },
  midnight_velvet: {
    centerColor: 0x201e29,
    edgeColor: 0x0b0a10,
    filigreeColor: 0xd4aa56,
    labelColor: 0xeadbc0,
  },
  burgundy_damask: {
    centerColor: 0x3f171e,
    edgeColor: 0x16070a,
    filigreeColor: 0xd4a558,
    labelColor: 0xf0dfbf,
  },
  aged_parchment: {
    centerColor: 0xd9cab0,
    edgeColor: 0xb19a72,
    filigreeColor: 0x5d4327,
    labelColor: 0x2b1e12,
  },
  botanical_ink: {
    centerColor: 0x1f2d24,
    edgeColor: 0x0c140f,
    filigreeColor: 0xcab072,
    labelColor: 0xede2c7,
  },
  indigo_celestial: {
    centerColor: 0x182742,
    edgeColor: 0x080e1a,
    filigreeColor: 0xdec176,
    labelColor: 0xf1e3c4,
  },
};

export function resolveTableclothTheme(tableclothId: string): TableclothTheme {
  return TABLECLOTH_THEMES[tableclothId] ?? TABLECLOTH_THEMES.emerald_baize;
}

interface DustMote {
  readonly graphic: Graphics;
  xNorm: number;
  yNorm: number;
  vxNorm: number;
  vyNorm: number;
  phase: number;
  speed: number;
  baseAlpha: number;
}

interface FanCardEntry {
  readonly cardView: CardView;
  deckIndex: number;
  baseX: number;
  baseY: number;
  baseRotation: number;
  baseScale: number;
  hoverProgress: number;
  hovered: boolean;
}

interface FlyingCardAnim {
  readonly cardView: CardView;
  readonly slotIndex: number;
  readonly startX: number;
  readonly startY: number;
  readonly startRot: number;
  readonly startScale: number;
  readonly targetX: number;
  readonly targetY: number;
  readonly targetRot: number;
  readonly targetScale: number;
  elapsedMs: number;
  readonly durationMs: number;
}

interface DeckStackCard {
  readonly graphic: Graphics;
  baseX: number;
  baseY: number;
  baseRot: number;
}

const HINT_COPY: Readonly<Record<RitualPhase, { readonly en: string; readonly vi: string }>> = {
  idle: {
    en: 'Click or hold the deck to shuffle',
    vi: 'Nhấn hoặc giữ bộ bài để xào bài',
  },
  shuffling: {
    en: 'Shuffling the 78-card deck…',
    vi: 'Đang xào bộ bài 78 lá…',
  },
  cutting: {
    en: 'Click across the deck to cut & recombine',
    vi: 'Nhấn vào vị trí bất kỳ trên bộ bài để chẻ bài',
  },
  fanning: {
    en: 'Draw cards from the arc into the spread',
    vi: 'Chọn lá bài từ vòng cung để đặt vào trải bài',
  },
  revealing: {
    en: 'Click a face-down card to reveal',
    vi: 'Nhấn vào lá bài úp để lật mở',
  },
  complete: {
    en: 'Click any revealed card to inspect',
    vi: 'Nhấn vào lá bài đã mở để soi chi tiết',
  },
};

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export class TarotTableScene implements TarotTableController {
  private app: Application | null = null;
  private initPromise: Promise<void> | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private containerEl: HTMLElement | null = null;

  private locale: Locale;
  private cardBackId: string;
  private tableclothId: string;
  private callbacks: TarotTableCallbacks;
  private ritualState: RitualState;

  private readonly backdropLayer = new Container();
  private readonly dustLayer = new Container();
  private readonly slotsLayer = new Container();
  private readonly deckLayer = new Container();
  private readonly fanLayer = new Container();
  private readonly placedLayer = new Container();
  private readonly flightLayer = new Container();
  private readonly promptLayer = new Container();

  private readonly backdropGraphics = new Graphics();
  private readonly slotsGraphics = new Graphics();
  private readonly slotLabels: Text[] = [];
  private readonly cutLineGraphic = new Graphics();
  private readonly deckHitGraphic = new Graphics();
  private readonly promptText: Text;
  private readonly promptBg = new Graphics();

  private backdropGradient: FillGradient | null = null;
  private engravingFilter: Filter | null = null;
  private readonly backContextCache = new Map<string, GraphicsContext>();
  private frontFrameContext: GraphicsContext | null = null;
  private particleContext: GraphicsContext | null = null;

  private readonly dustMotes: DustMote[] = [];
  private readonly deckStackCards: DeckStackCard[] = [];
  private readonly fanEntries: FanCardEntry[] = [];
  private readonly placedCardViews: CardView[] = [];
  private readonly flyingAnims: FlyingCardAnim[] = [];

  private shuffleAnimActive = false;
  private shuffleElapsedMs = 0;
  private isHoldingDeck = false;
  private isDraggingCut = false;
  private cutAnimActive = false;
  private cutElapsedMs = 0;
  private pendingCutRatio = 0.5;
  private hoverCutRatio = 0.5;
  private lastHoverSfxAt = 0;

  private mounted = false;
  private destroyed = false;

  private readonly handleResize = (): void => {
    this.layoutAll();
  };

  private readonly handleTick = (ticker: Ticker): void => {
    this.updateFrame(ticker.deltaMS);
  };

  constructor(options: TarotTableOptions = {}) {
    this.locale = options.locale ?? 'en';
    this.cardBackId = options.cardBackId ?? 'classic_ivory';
    this.tableclothId = options.tableclothId ?? 'emerald_baize';
    this.callbacks = options.callbacks ?? {};

    const initialSpread = getSpreadById(options.spreadId ?? 'three_card_timeline');
    if (!initialSpread) {
      throw new Error(`Invalid initial spreadId: ${String(options.spreadId)}`);
    }

    this.ritualState = createRitualState(initialSpread, {
      allowReversed: options.allowReversed ?? true,
    });

    this.promptText = new Text({
      text: '',
      style: {
        fontFamily: 'Georgia, "Times New Roman", serif',
        fontSize: 13,
        fill: 0xf1e3c4,
        letterSpacing: 0.4,
        align: 'center',
      },
    });
    this.promptText.anchor.set(0.5);
  }

  async mount(container: HTMLElement): Promise<void> {
    if (this.destroyed || this.app || this.initPromise) {
      return;
    }

    this.containerEl = container;
    const app = new Application();
    this.app = app;

    const initTask = app.init({
      resizeTo: container,
      resolution: Math.min(window.devicePixelRatio || 1, 2),
      autoDensity: true,
      antialias: true,
      preference: 'webgl',
      backgroundAlpha: 0,
    });
    this.initPromise = initTask;

    await initTask;

    if (this.destroyed) {
      this.cleanupAppResources(app);
      return;
    }

    this.mounted = true;
    container.appendChild(app.canvas);
    app.canvas.style.display = 'block';
    app.canvas.style.width = '100%';
    app.canvas.style.height = '100%';

    this.engravingFilter = createVintageEngravingFilter();
    this.frontFrameContext = createCardFrontFrameContext();
    this.particleContext = new GraphicsContext().circle(0, 0, 2.2).fill(0xf3d47d);

    this.fanLayer.sortableChildren = true;
    this.placedLayer.sortableChildren = true;

    this.backdropLayer.addChild(this.backdropGraphics);
    this.slotsLayer.addChild(this.slotsGraphics);
    this.promptLayer.addChild(this.promptBg, this.promptText);

    app.stage.addChild(
      this.backdropLayer,
      this.dustLayer,
      this.slotsLayer,
      this.deckLayer,
      this.fanLayer,
      this.placedLayer,
      this.flightLayer,
      this.promptLayer,
    );

    this.setupAmbientDust();
    this.setupDeckStack();

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => {
        app.queueResize();
      });
      this.resizeObserver.observe(container);
    }

    app.renderer.on('resize', this.handleResize);
    app.ticker.add(this.handleTick);

    this.layoutAll();
    this.updatePromptCopy();
    this.emitPhaseChange();
  }

  destroy(): void {
    if (this.destroyed) {
      return;
    }
    this.destroyed = true;

    const currentApp = this.app;
    const pendingInit = this.initPromise;
    this.app = null;
    this.initPromise = null;
    this.mounted = false;

    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }

    if (pendingInit) {
      void pendingInit
        .then(() => {
          if (currentApp) {
            this.cleanupAppResources(currentApp);
          }
        })
        .catch(() => {});
      return;
    }

    if (currentApp) {
      this.cleanupAppResources(currentApp);
    }
  }

  startNewReading(options?: { spreadId?: SpreadId; allowReversed?: boolean }): void {
    const spread = options?.spreadId ? getSpreadById(options.spreadId) : this.ritualState.spread;
    if (!spread) {
      return;
    }
    const allowReversed = options?.allowReversed ?? this.ritualState.allowReversed;

    this.clearTableCards();
    this.shuffleAnimActive = false;
    this.cutAnimActive = false;
    this.isHoldingDeck = false;
    this.ritualState = resetRitual(this.ritualState, spread, allowReversed);

    this.syncDeckVisibility();
    this.layoutAll();
    this.updatePromptCopy();
    this.emitPhaseChange();
  }

  setSpread(spreadId: SpreadId): void {
    const spread = getSpreadById(spreadId);
    if (!spread || spread.id === this.ritualState.spread.id) {
      return;
    }
    this.startNewReading({ spreadId });
  }

  setLocale(locale: Locale): void {
    if (this.locale === locale) {
      return;
    }
    this.locale = locale;
    for (const view of this.placedCardViews) {
      view.setLocale(locale);
    }
    for (const anim of this.flyingAnims) {
      anim.cardView.setLocale(locale);
    }
    this.layoutSlots();
    this.updatePromptCopy();
  }

  setAllowReversed(allowReversed: boolean): void {
    if (this.ritualState.allowReversed === allowReversed) {
      return;
    }
    if (this.ritualState.phase === 'idle') {
      this.ritualState = resetRitual(this.ritualState, this.ritualState.spread, allowReversed);
      return;
    }
    this.ritualState = {
      ...this.ritualState,
      allowReversed,
    };
  }

  setCardBack(cardBackId: string): void {
    if (this.cardBackId === cardBackId) {
      return;
    }
    this.cardBackId = cardBackId;
    const sharedCtx = this.getOrCreateCardBackContext(cardBackId);

    for (const card of this.deckStackCards) {
      card.graphic.context = sharedCtx;
    }
    for (const entry of this.fanEntries) {
      entry.cardView.setCardBack(cardBackId, sharedCtx);
    }
    for (const view of this.placedCardViews) {
      view.setCardBack(cardBackId, sharedCtx);
    }
    for (const anim of this.flyingAnims) {
      anim.cardView.setCardBack(cardBackId, sharedCtx);
    }
  }

  setTablecloth(tableclothId: string): void {
    if (this.tableclothId === tableclothId) {
      return;
    }
    this.tableclothId = tableclothId;
    this.drawBackdrop();
    this.layoutSlots();
    this.updatePromptCopy();
  }

  setCosmetics(cosmetics: TarotTableCosmetics): void {
    if (cosmetics.cardBackId) {
      this.setCardBack(cosmetics.cardBackId);
    }
    if (cosmetics.tableclothId) {
      this.setTablecloth(cosmetics.tableclothId);
    }
  }

  setCallbacks(callbacks: TarotTableCallbacks): void {
    this.callbacks = callbacks;
  }

  triggerShuffle(): void {
    const phase = this.ritualState.phase;
    if (phase !== 'idle' && phase !== 'shuffling' && phase !== 'cutting' && phase !== 'complete') {
      return;
    }

    if (phase === 'complete') {
      this.clearTableCards();
    }

    this.cutAnimActive = false;
    this.ritualState = startShuffle(this.ritualState);
    this.shuffleAnimActive = true;
    this.shuffleElapsedMs = 0;

    this.syncDeckVisibility();
    this.layoutAll();
    this.updatePromptCopy();
    this.emitSfx('sfx_shuffle');
    this.emitPhaseChange();
  }

  proceedToCut(): void {
    if (this.ritualState.phase !== 'shuffling') {
      return;
    }
    this.shuffleAnimActive = false;
    this.isHoldingDeck = false;
    this.ritualState = proceedToCut(this.ritualState);
    this.resetDeckStackTransforms();
    this.syncDeckVisibility();
    this.updatePromptCopy();
    this.emitPhaseChange();
  }

  performCut(cutRatio = 0.5): void {
    if (this.ritualState.phase !== 'cutting' || this.cutAnimActive) {
      return;
    }

    this.pendingCutRatio = Math.min(0.85, Math.max(0.15, cutRatio));
    this.cutAnimActive = true;
    this.cutElapsedMs = 0;
    this.cutLineGraphic.visible = false;
    this.emitSfx('sfx_cut');
  }

  revealNextCard(): void {
    if (this.ritualState.phase !== 'revealing') {
      return;
    }
    const nextIdx = this.ritualState.drawnCards.findIndex((entry) => !entry.isRevealed);
    if (nextIdx >= 0) {
      this.revealPlacedCard(nextIdx);
    }
  }

  revealAllCards(): void {
    if (this.ritualState.phase !== 'revealing') {
      return;
    }
    const unrevealedIndices = this.ritualState.drawnCards
      .map((entry, idx) => (entry.isRevealed ? -1 : idx))
      .filter((idx) => idx >= 0);

    if (unrevealedIndices.length === 0) {
      return;
    }

    this.ritualState = revealAllCards(this.ritualState);
    this.emitSfx('sfx_card_flip');

    let remainingCallbacks = unrevealedIndices.length;
    for (const idx of unrevealedIndices) {
      const view = this.placedCardViews[idx];
      const drawn = this.ritualState.drawnCards[idx];
      if (!view || !drawn) {
        remainingCallbacks -= 1;
        continue;
      }
      view.setHighlight(0);
      view.reveal(true, {
        onComplete: () => {
          this.callbacks.onCardFlipped?.(drawn, idx);
          remainingCallbacks -= 1;
          if (remainingCallbacks <= 0) {
            this.emitSfx('sfx_reading_complete');
          }
        },
      });
    }

    this.updatePromptCopy();
    this.emitPhaseChange();
  }

  getState(): RitualState {
    return this.ritualState;
  }

  private cleanupAppResources(app: Application): void {
    app.ticker.remove(this.handleTick);
    app.renderer.off('resize', this.handleResize);

    this.clearTableCards();

    for (const card of this.deckStackCards) {
      card.graphic.destroy();
    }
    this.deckStackCards.length = 0;

    for (const mote of this.dustMotes) {
      mote.graphic.destroy();
    }
    this.dustMotes.length = 0;

    for (const label of this.slotLabels) {
      label.destroy();
    }
    this.slotLabels.length = 0;

    for (const ctx of this.backContextCache.values()) {
      ctx.destroy();
    }
    this.backContextCache.clear();

    if (this.frontFrameContext) {
      this.frontFrameContext.destroy();
      this.frontFrameContext = null;
    }

    if (this.particleContext) {
      this.particleContext.destroy();
      this.particleContext = null;
    }

    if (this.backdropGradient) {
      this.backdropGradient.destroy();
      this.backdropGradient = null;
    }

    if (this.engravingFilter) {
      this.engravingFilter.destroy();
      this.engravingFilter = null;
    }

    if (app.canvas.parentElement === this.containerEl) {
      app.canvas.remove();
    }
    this.containerEl = null;

    app.destroy({ removeView: true, releaseGlobalResources: true }, { children: true });
  }

  private getOrCreateCardBackContext(cardBackId: string): GraphicsContext {
    const existing = this.backContextCache.get(cardBackId);
    if (existing) {
      return existing;
    }
    const created = createCardBackContext(cardBackId);
    this.backContextCache.set(cardBackId, created);
    return created;
  }

  private setupAmbientDust(): void {
    if (!this.particleContext) {
      return;
    }
    const moteCount = 38;
    for (let i = 0; i < moteCount; i += 1) {
      const graphic = new Graphics(this.particleContext);
      const baseScale = 0.45 + (i % 4) * 0.25;
      graphic.scale.set(baseScale);
      const baseAlpha = 0.14 + (i % 5) * 0.07;
      graphic.alpha = baseAlpha;
      this.dustLayer.addChild(graphic);

      this.dustMotes.push({
        graphic,
        xNorm: ((i * 73) % 100) / 100,
        yNorm: ((i * 41) % 100) / 100,
        vxNorm: (((i % 7) - 3) * 0.0032) / 1,
        vyNorm: -0.008 - (i % 5) * 0.0025,
        phase: i * 0.67,
        speed: 0.9 + (i % 4) * 0.35,
        baseAlpha,
      });
    }
  }

  private setupDeckStack(): void {
    const sharedBack = this.getOrCreateCardBackContext(this.cardBackId);
    const stackCount = 14;
    for (let i = 0; i < stackCount; i += 1) {
      const graphic = new Graphics(sharedBack);
      this.deckLayer.addChild(graphic);
      this.deckStackCards.push({
        graphic,
        baseX: 0,
        baseY: -i * 1.1,
        baseRot: ((i % 3) - 1) * 0.006,
      });
    }

    // Golden cut indicator line
    this.cutLineGraphic
      .moveTo(0, -CARD_HEIGHT / 2 - 12)
      .lineTo(0, CARD_HEIGHT / 2 + 12)
      .stroke({ width: 2.2, color: 0xe6be68, alpha: 0.9 });
    this.cutLineGraphic.visible = false;
    this.deckLayer.addChild(this.cutLineGraphic);

    // Interactive deck hit target
    this.deckHitGraphic
      .roundRect(-CARD_WIDTH / 2 - 16, -CARD_HEIGHT / 2 - 20, CARD_WIDTH + 32, CARD_HEIGHT + 34, 12)
      .fill({ color: 0xffffff, alpha: 0.001 });
    this.deckHitGraphic.eventMode = 'static';
    this.deckHitGraphic.cursor = 'pointer';

    this.deckHitGraphic.on('pointerdown', (e: FederatedPointerEvent) => {
      if (this.ritualState.phase === 'idle') {
        this.isHoldingDeck = true;
        this.triggerShuffle();
      } else if (this.ritualState.phase === 'shuffling') {
        this.isHoldingDeck = true;
      } else if (this.ritualState.phase === 'cutting' && !this.cutAnimActive) {
        this.isDraggingCut = true;
        this.updateCutPreviewFromEvent(e);
      }
    });

    this.deckHitGraphic.on('globalpointermove', (e: FederatedPointerEvent) => {
      if (this.ritualState.phase === 'cutting' && !this.cutAnimActive) {
        this.updateCutPreviewFromEvent(e);
      }
    });

    const releaseHold = () => {
      this.isHoldingDeck = false;
      if (this.isDraggingCut && this.ritualState.phase === 'cutting' && !this.cutAnimActive) {
        this.isDraggingCut = false;
        this.performCut(this.hoverCutRatio);
      }
      this.isDraggingCut = false;
    };
    this.deckHitGraphic.on('pointerup', releaseHold);
    this.deckHitGraphic.on('pointerupoutside', releaseHold);

    this.deckHitGraphic.on('pointertap', (e: FederatedPointerEvent) => {
      if (this.ritualState.phase === 'cutting' && !this.cutAnimActive) {
        this.isDraggingCut = false;
        this.updateCutPreviewFromEvent(e);
        this.performCut(this.hoverCutRatio);
      }
    });

    this.deckHitGraphic.on('pointerout', () => {
      this.cutLineGraphic.visible = false;
    });

    this.deckLayer.addChild(this.deckHitGraphic);
  }

  private updateCutPreviewFromEvent(e: FederatedPointerEvent): void {
    const local = this.deckLayer.toLocal(e.global);
    const ratio = (local.x + CARD_WIDTH / 2) / CARD_WIDTH;
    this.hoverCutRatio = Math.min(0.82, Math.max(0.18, ratio));
    this.cutLineGraphic.position.set(
      (this.hoverCutRatio - 0.5) * CARD_WIDTH * 0.9,
      -this.deckStackCards.length * 0.5,
    );
    this.cutLineGraphic.visible = true;
  }

  private syncDeckVisibility(): void {
    const phase = this.ritualState.phase;
    const showDeck = phase === 'idle' || phase === 'shuffling' || phase === 'cutting';
    this.deckLayer.visible = showDeck;
    this.deckHitGraphic.eventMode = showDeck ? 'static' : 'none';
    if (!showDeck) {
      this.cutLineGraphic.visible = false;
    }
  }

  private clearTableCards(): void {
    for (const entry of this.fanEntries) {
      entry.cardView.destroy();
    }
    this.fanEntries.length = 0;
    this.fanLayer.removeChildren();

    for (const view of this.placedCardViews) {
      view.destroy();
    }
    this.placedCardViews.length = 0;
    this.placedLayer.removeChildren();

    for (const anim of this.flyingAnims) {
      anim.cardView.destroy();
    }
    this.flyingAnims.length = 0;
    this.flightLayer.removeChildren();
  }

  private layoutAll(): void {
    if (!this.mounted || !this.app) {
      return;
    }
    this.drawBackdrop();
    this.layoutDeck();
    this.layoutSlots();
    this.layoutPlacedCards();
    this.layoutFanCards();
    this.layoutPrompt();
  }

  private drawBackdrop(): void {
    if (!this.app) {
      return;
    }
    const { width, height } = this.app.screen;
    if (width <= 0 || height <= 0) {
      return;
    }

    const theme = resolveTableclothTheme(this.tableclothId);
    const radius = Math.hypot(width, height) * 0.62;

    if (this.backdropGradient) {
      this.backdropGradient.destroy();
      this.backdropGradient = null;
    }

    this.backdropGradient = new FillGradient({
      type: 'radial',
      center: { x: width * 0.5, y: height * 0.45 },
      innerRadius: 10,
      outerCenter: { x: width * 0.5, y: height * 0.45 },
      outerRadius: radius,
      textureSpace: 'global',
      colorStops: [
        { offset: 0, color: theme.centerColor },
        { offset: 1, color: theme.edgeColor },
      ],
    });

    this.backdropGraphics.clear();
    this.backdropGraphics.rect(0, 0, width, height).fill(this.backdropGradient);

    // Subtle engraved celestial astrolabe rings in center of table
    const cx = width * 0.5;
    const cy = height * 0.45;
    const ringRadius = Math.min(width, height) * 0.34;

    this.backdropGraphics
      .circle(cx, cy, ringRadius)
      .stroke({ width: 1.2, color: theme.filigreeColor, alpha: 0.16 });
    this.backdropGraphics
      .circle(cx, cy, ringRadius * 0.78)
      .stroke({ width: 0.8, color: theme.filigreeColor, alpha: 0.12 });

    // Compass hairlines
    for (let i = 0; i < 12; i += 1) {
      const angle = (i * Math.PI) / 6;
      const innerR = ringRadius * 0.78;
      const outerR = i % 3 === 0 ? ringRadius * 1.07 : ringRadius;
      this.backdropGraphics
        .moveTo(cx + Math.cos(angle) * innerR, cy + Math.sin(angle) * innerR)
        .lineTo(cx + Math.cos(angle) * outerR, cy + Math.sin(angle) * outerR);
    }
    this.backdropGraphics.stroke({ width: 0.8, color: theme.filigreeColor, alpha: 0.15 });

    // Outer table frame hairline and corner brackets
    const inset = 14;
    if (width > inset * 4 && height > inset * 4) {
      this.backdropGraphics
        .roundRect(inset, inset, width - inset * 2, height - inset * 2, 10)
        .stroke({ width: 1, color: theme.filigreeColor, alpha: 0.24 });

      const bracketLen = 22;
      const corners = [
        [inset + 8, inset + 8, 1, 1],
        [width - inset - 8, inset + 8, -1, 1],
        [inset + 8, height - inset - 8, 1, -1],
        [width - inset - 8, height - inset - 8, -1, -1],
      ] as const;
      for (const [x, y, sx, sy] of corners) {
        this.backdropGraphics
          .moveTo(x, y + sy * bracketLen)
          .lineTo(x, y)
          .lineTo(x + sx * bracketLen, y);
      }
      this.backdropGraphics.stroke({ width: 1.4, color: theme.filigreeColor, alpha: 0.38 });
    }
  }

  private layoutDeck(): void {
    if (!this.app) {
      return;
    }
    const { width, height } = this.app.screen;
    const deckScale = Math.min(0.95, Math.max(0.58, Math.min(width, height) / 620));
    this.deckLayer.position.set(width * 0.5, height * 0.56);
    this.deckLayer.scale.set(deckScale);

    if (!this.shuffleAnimActive && !this.cutAnimActive) {
      this.resetDeckStackTransforms();
    }
  }

  private resetDeckStackTransforms(): void {
    for (const item of this.deckStackCards) {
      item.graphic.position.set(item.baseX, item.baseY);
      item.graphic.rotation = item.baseRot;
      item.graphic.alpha = 1;
    }
  }

  private computeSpreadMetrics(): {
    readonly originX: number;
    readonly originY: number;
    readonly spreadW: number;
    readonly spreadH: number;
    readonly cardScale: number;
  } {
    if (!this.app) {
      return { originX: 0, originY: 0, spreadW: 600, spreadH: 400, cardScale: 0.7 };
    }
    const { width, height } = this.app.screen;
    const phase = this.ritualState.phase;
    const isFanning = phase === 'fanning';
    const fanReserve = isFanning ? Math.max(155, height * 0.34) : 54;
    const topMargin = Math.max(24, height * 0.06);
    const sideMargin = Math.max(32, width * 0.08);

    const spreadW = Math.max(200, width - sideMargin * 2);
    const spreadH = Math.max(150, height - topMargin - fanReserve);
    const cardScale = this.computeSpreadCardScale(this.ritualState.spread, spreadW, spreadH);

    return {
      originX: sideMargin,
      originY: topMargin,
      spreadW,
      spreadH,
      cardScale,
    };
  }

  private computeSpreadCardScale(
    spread: SpreadDefinition,
    spreadW: number,
    spreadH: number,
  ): number {
    if (spread.cardCount === 1) {
      return Math.min(1.05, Math.max(0.45, (spreadH * 0.68) / CARD_HEIGHT));
    }

    let minDx = 1;
    let minDy = 1;

    for (let i = 0; i < spread.positions.length; i += 1) {
      for (let j = i + 1; j < spread.positions.length; j += 1) {
        const a = spread.positions[i];
        const b = spread.positions[j];
        if (!a || !b) {
          continue;
        }
        const dx = Math.abs(a.x - b.x);
        const dy = Math.abs(a.y - b.y);
        // Ignore intentionally overlapping cross pair (Celtic Cross 0 & 1)
        if (dx < 0.02 && dy < 0.02) {
          continue;
        }
        if (dx > 0.02 && dy < 0.14) {
          minDx = Math.min(minDx, dx);
        }
        if (dy > 0.02 && dx < 0.14) {
          minDy = Math.min(minDy, dy);
        }
      }
    }

    const maxCardW = minDx * spreadW * 0.84;
    const maxCardH = minDy * spreadH * 0.84;
    const rawScale = Math.min(maxCardW / CARD_WIDTH, maxCardH / CARD_HEIGHT);
    const cap = spread.cardCount <= 3 ? 0.96 : spread.cardCount <= 5 ? 0.72 : 0.56;
    return Math.min(cap, Math.max(0.28, rawScale));
  }

  private getSlotTransform(slotIndex: number): {
    readonly x: number;
    readonly y: number;
    readonly rotation: number;
    readonly scale: number;
  } {
    const metrics = this.computeSpreadMetrics();
    const pos = this.ritualState.spread.positions[slotIndex];
    if (!pos) {
      return {
        x: metrics.originX + metrics.spreadW * 0.5,
        y: metrics.originY + metrics.spreadH * 0.5,
        rotation: 0,
        scale: metrics.cardScale,
      };
    }

    return {
      x: metrics.originX + pos.x * metrics.spreadW,
      y: metrics.originY + pos.y * metrics.spreadH,
      rotation: pos.rotationDeg * DEG_TO_RAD,
      scale: metrics.cardScale,
    };
  }

  private layoutSlots(): void {
    const phase = this.ritualState.phase;
    const showSlots = phase === 'fanning' || phase === 'revealing' || phase === 'complete';
    this.slotsLayer.visible = showSlots;

    if (!showSlots) {
      return;
    }

    const theme = resolveTableclothTheme(this.tableclothId);
    const positions = this.ritualState.spread.positions;

    // Ensure matching pool of slot label Text nodes
    while (this.slotLabels.length < positions.length) {
      const label = new Text({
        text: '',
        style: {
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: 10,
          fill: theme.labelColor,
          align: 'center',
        },
      });
      label.anchor.set(0.5, 0);
      this.slotsLayer.addChild(label);
      this.slotLabels.push(label);
    }

    this.slotsGraphics.clear();

    for (let i = 0; i < this.slotLabels.length; i += 1) {
      const label = this.slotLabels[i];
      const pos = positions[i];
      if (!label) {
        continue;
      }
      if (!pos) {
        label.visible = false;
        continue;
      }

      const { x, y, rotation, scale } = this.getSlotTransform(i);
      const w = CARD_WIDTH * scale;
      const h = CARD_HEIGHT * scale;

      this.slotsGraphics.save();
      this.slotsGraphics.rotateTransform(rotation).translateTransform(x, y);
      this.slotsGraphics
        .roundRect(-w / 2, -h / 2, w, h, CARD_RADIUS * scale)
        .fill({ color: 0x000000, alpha: 0.14 })
        .stroke({ width: 1.1, color: theme.filigreeColor, alpha: 0.48 });
      this.slotsGraphics.restore();

      label.visible = pos.rotationDeg === 0;
      label.text = `${i + 1}. ${pos.label[this.locale]}`;
      label.style.fill = theme.labelColor;
      label.style.fontSize = scale < 0.45 ? 9 : 10.5;
      label.position.set(x, y + h / 2 + 5);
    }
  }

  private buildFanCards(): void {
    for (const entry of this.fanEntries) {
      entry.cardView.destroy();
    }
    this.fanEntries.length = 0;
    this.fanLayer.removeChildren();

    const sharedBack = this.getOrCreateCardBackContext(this.cardBackId);
    const count = this.ritualState.deck.length;

    for (let i = 0; i < count; i += 1) {
      const cardView = new CardView({
        cardBackId: this.cardBackId,
        locale: this.locale,
        engravingFilter: this.engravingFilter,
        sharedBackContext: sharedBack,
        sharedFrontFrameContext: this.frontFrameContext ?? undefined,
        sharedParticleContext: this.particleContext ?? undefined,
      });
      cardView.eventMode = 'static';
      cardView.cursor = 'pointer';
      cardView.zIndex = i;

      const entry: FanCardEntry = {
        cardView,
        deckIndex: i,
        baseX: 0,
        baseY: 0,
        baseRotation: 0,
        baseScale: 0.6,
        hoverProgress: 0,
        hovered: false,
      };

      cardView.on('pointerover', () => {
        if (this.ritualState.phase !== 'fanning') {
          return;
        }
        entry.hovered = true;
        cardView.zIndex = 200;
        cardView.setHighlight(0.95);
        const now = performance.now();
        if (now - this.lastHoverSfxAt > 65) {
          this.lastHoverSfxAt = now;
          this.emitSfx('sfx_card_hover');
        }
      });

      cardView.on('pointerout', () => {
        entry.hovered = false;
        cardView.zIndex = entry.deckIndex;
        cardView.setHighlight(0);
      });

      cardView.on('pointertap', () => {
        if (this.ritualState.phase !== 'fanning') {
          return;
        }
        this.pickFanCard(entry);
      });

      this.fanLayer.addChild(cardView);
      this.fanEntries.push(entry);
    }

    this.layoutFanCards();
  }

  private layoutFanCards(): void {
    const showFan = this.ritualState.phase === 'fanning';
    this.fanLayer.visible = showFan;
    if (!showFan || !this.app || this.fanEntries.length === 0) {
      return;
    }

    const { width, height } = this.app.screen;
    const count = this.fanEntries.length;
    const fanScale = Math.min(0.68, Math.max(0.36, (width / 1200) * 0.62));
    const arcRadius = Math.max(320, width * 0.56);
    const totalSpan = Math.min(Math.PI * 0.62, Math.max(0.45, count * 0.0155));
    const cx = width * 0.5;
    const bottomEdgeMargin = Math.max(18, height * 0.03);
    const cardHalfH = (CARD_HEIGHT * fanScale) / 2;
    const cy = height - bottomEdgeMargin - cardHalfH + arcRadius - 22;

    for (let i = 0; i < count; i += 1) {
      const entry = this.fanEntries[i];
      if (!entry) {
        continue;
      }
      entry.deckIndex = i;
      const t = count <= 1 ? 0.5 : i / (count - 1);
      const angle = lerp(-totalSpan / 2, totalSpan / 2, t);
      const x = cx + Math.sin(angle) * arcRadius;
      const y = cy - Math.cos(angle) * arcRadius;

      entry.baseX = x;
      entry.baseY = y;
      entry.baseRotation = angle;
      entry.baseScale = fanScale;
      if (!entry.hovered) {
        entry.cardView.zIndex = i;
      }
      this.applyFanEntryTransform(entry);
    }
  }

  private applyFanEntryTransform(entry: FanCardEntry): void {
    const lift = entry.hoverProgress * 24;
    const nx = Math.sin(entry.baseRotation);
    const ny = -Math.cos(entry.baseRotation);
    entry.cardView.position.set(entry.baseX + nx * lift, entry.baseY + ny * lift);
    entry.cardView.rotation = entry.baseRotation;
    entry.cardView.scale.set(entry.baseScale * (1 + entry.hoverProgress * 0.1));
  }

  private pickFanCard(entry: FanCardEntry): void {
    if (this.ritualState.phase !== 'fanning') {
      return;
    }

    const entryIdx = this.fanEntries.indexOf(entry);
    if (entryIdx < 0) {
      return;
    }

    const slotIndex = this.ritualState.drawnCards.length;
    this.ritualState = pickCard(this.ritualState, entryIdx);
    const drawnCard = this.ritualState.drawnCards[slotIndex];
    if (!drawnCard) {
      return;
    }

    // Remove from fan pool
    this.fanEntries.splice(entryIdx, 1);
    const cardView = entry.cardView;
    cardView.off('pointerover');
    cardView.off('pointerout');
    cardView.off('pointertap');
    cardView.setHighlight(0);
    cardView.eventMode = 'none';
    cardView.setCard(drawnCard.card, drawnCard.isReversed);
    void cardView.preloadFrontTexture();

    // Move to flightLayer while animating toward spread slot
    this.flightLayer.addChild(cardView);
    const startX = cardView.position.x;
    const startY = cardView.position.y;
    const startRot = cardView.rotation;
    const startScale = cardView.scale.x;

    // Relayout slots/placed cards in case phase just transitioned to 'revealing'
    const target = this.getSlotTransform(slotIndex);

    this.flyingAnims.push({
      cardView,
      slotIndex,
      startX,
      startY,
      startRot,
      startScale,
      targetX: target.x,
      targetY: target.y,
      targetRot: target.rotation,
      targetScale: target.scale,
      elapsedMs: 0,
      durationMs: 440,
    });

    this.placedCardViews[slotIndex] = cardView;

    this.emitSfx('sfx_card_pick');
    const remainingToPick = Math.max(
      0,
      this.ritualState.spread.cardCount - this.ritualState.drawnCards.length,
    );
    this.callbacks.onCardPicked?.(drawnCard, slotIndex, remainingToPick);

    if (this.ritualState.phase === 'revealing') {
      // Phase transitioned: fan closes and spread expands smoothly
      for (const rem of this.fanEntries) {
        rem.cardView.destroy();
      }
      this.fanEntries.length = 0;
      this.fanLayer.removeChildren();
      this.layoutSlots();
      this.layoutPlacedCards();
      this.updatePromptCopy();
      this.emitPhaseChange();
    } else {
      this.layoutFanCards();
    }
  }

  private layoutPlacedCards(): void {
    for (let i = 0; i < this.placedCardViews.length; i += 1) {
      const view = this.placedCardViews[i];
      if (!view) {
        continue;
      }
      const inFlight = this.flyingAnims.some((anim) => anim.cardView === view);
      const target = this.getSlotTransform(i);
      if (inFlight) {
        continue;
      }
      view.position.set(target.x, target.y);
      view.rotation = target.rotation;
      view.scale.set(target.scale);
      view.zIndex = i + 1;
    }
  }

  private wirePlacedCardInteraction(cardView: CardView, slotIndex: number): void {
    cardView.eventMode = 'static';
    cardView.cursor = 'pointer';

    cardView.on('pointerover', () => {
      cardView.setHighlight(0.75);
    });

    cardView.on('pointerout', () => {
      cardView.setHighlight(0);
    });

    cardView.on('pointertap', () => {
      const drawn = this.ritualState.drawnCards[slotIndex];
      if (!drawn) {
        return;
      }
      if (!drawn.isRevealed) {
        this.revealPlacedCard(slotIndex);
      } else {
        this.emitSfx('sfx_ui_click');
        this.callbacks.onCardInspected?.(drawn, slotIndex);
      }
    });
  }

  private revealPlacedCard(slotIndex: number): void {
    const view = this.placedCardViews[slotIndex];
    const current = this.ritualState.drawnCards[slotIndex];
    if (!view || !current || current.isRevealed) {
      return;
    }

    this.ritualState = revealCard(this.ritualState, slotIndex);
    const updated = this.ritualState.drawnCards[slotIndex];
    if (!updated) {
      return;
    }

    view.setHighlight(0);
    this.emitSfx('sfx_card_flip');

    const nowComplete = this.ritualState.phase === 'complete';
    view.reveal(true, {
      onComplete: () => {
        this.callbacks.onCardFlipped?.(updated, slotIndex);
        if (nowComplete) {
          this.emitSfx('sfx_reading_complete');
        }
      },
    });

    if (nowComplete) {
      this.updatePromptCopy();
      this.emitPhaseChange();
    }
  }

  private updateFrame(deltaMs: number): void {
    const dtSec = Math.min(deltaMs, 60) / 1000;

    // 1. Ambient gold dust motes
    if (this.app) {
      const { width, height } = this.app.screen;
      for (const mote of this.dustMotes) {
        mote.xNorm = (mote.xNorm + mote.vxNorm * dtSec + 1) % 1;
        mote.yNorm = (mote.yNorm + mote.vyNorm * dtSec + 1) % 1;
        mote.phase += dtSec * mote.speed;
        mote.graphic.position.set(
          mote.xNorm * width + Math.sin(mote.phase) * 8,
          mote.yNorm * height,
        );
        mote.graphic.alpha = mote.baseAlpha * (0.6 + 0.4 * Math.sin(mote.phase * 1.4));
      }
    }

    // 2. Shuffle riffle / orbit animation
    if (this.shuffleAnimActive) {
      this.shuffleElapsedMs += deltaMs;
      const t = this.shuffleElapsedMs / 920;
      const count = this.deckStackCards.length;

      for (let i = 0; i < count; i += 1) {
        const item = this.deckStackCards[i];
        if (!item) {
          continue;
        }
        const side = i % 2 === 0 ? -1 : 1;
        const phaseAngle = t * Math.PI * 2 + (i / count) * Math.PI * 0.8;
        const spreadFactor = this.isHoldingDeck ? 1 : Math.sin(Math.min(1, t) * Math.PI);
        const offsetX = side * 68 * Math.sin(phaseAngle) * spreadFactor;
        const offsetY = Math.cos(phaseAngle * 2) * 14 * spreadFactor;
        item.graphic.position.set(item.baseX + offsetX, item.baseY + offsetY);
        item.graphic.rotation = item.baseRot + side * 0.14 * Math.sin(phaseAngle) * spreadFactor;
      }

      if (this.shuffleElapsedMs >= 920 && !this.isHoldingDeck) {
        this.proceedToCut();
      }
    }

    // 3. Cut 3-pile split & recombine animation
    if (this.cutAnimActive) {
      this.cutElapsedMs += deltaMs;
      const rawT = Math.min(1, this.cutElapsedMs / 620);
      const count = this.deckStackCards.length;
      const firstSplit = Math.max(
        2,
        Math.min(count - 4, Math.round(count * this.pendingCutRatio * 0.75)),
      );
      const secondSplit = Math.max(
        firstSplit + 2,
        Math.min(count - 2, Math.round(count * (0.45 + this.pendingCutRatio * 0.4))),
      );

      for (let i = 0; i < count; i += 1) {
        const item = this.deckStackCards[i];
        if (!item) {
          continue;
        }
        const arc = Math.sin(rawT * Math.PI);
        const pile = i < firstSplit ? -1 : i < secondSplit ? 0 : 1;
        const shiftX = pile * 82 * arc;
        const shiftY = (pile === 0 ? -24 : pile === 1 ? -8 : 10) * arc;
        item.graphic.position.set(item.baseX + shiftX, item.baseY + shiftY);
        item.graphic.rotation = item.baseRot + pile * 0.08 * arc;
      }

      if (rawT >= 1) {
        this.cutAnimActive = false;
        this.resetDeckStackTransforms();
        this.ritualState = cutDeck(this.ritualState, this.pendingCutRatio);
        this.syncDeckVisibility();
        this.buildFanCards();
        this.layoutAll();
        this.updatePromptCopy();
        this.emitPhaseChange();
      }
    }

    // 4. Fan card hover smoothing
    if (this.ritualState.phase === 'fanning') {
      for (const entry of this.fanEntries) {
        const target = entry.hovered ? 1 : 0;
        if (Math.abs(entry.hoverProgress - target) > 0.005) {
          entry.hoverProgress = lerp(entry.hoverProgress, target, Math.min(1, dtSec * 14));
          this.applyFanEntryTransform(entry);
        }
      }
    }

    // 5. Flying cards from fan -> spread slot
    for (let i = this.flyingAnims.length - 1; i >= 0; i -= 1) {
      const anim = this.flyingAnims[i];
      if (!anim) {
        continue;
      }
      anim.elapsedMs += deltaMs;
      const rawT = Math.min(1, anim.elapsedMs / anim.durationMs);
      const eased = easeOutCubic(rawT);

      // Keep target synced to current layout in case window resized mid-flight
      const liveTarget = this.getSlotTransform(anim.slotIndex);
      const arcLift = Math.sin(easeInOutQuad(rawT) * Math.PI) * -46;

      anim.cardView.position.set(
        lerp(anim.startX, liveTarget.x, eased),
        lerp(anim.startY, liveTarget.y, eased) + arcLift,
      );
      anim.cardView.rotation = lerp(anim.startRot, liveTarget.rotation, eased);
      anim.cardView.scale.set(lerp(anim.startScale, liveTarget.scale, eased));

      if (rawT >= 1) {
        this.flyingAnims.splice(i, 1);
        this.placedLayer.addChild(anim.cardView);
        anim.cardView.zIndex = anim.slotIndex + 1;
        anim.cardView.position.set(liveTarget.x, liveTarget.y);
        anim.cardView.rotation = liveTarget.rotation;
        anim.cardView.scale.set(liveTarget.scale);
        this.wirePlacedCardInteraction(anim.cardView, anim.slotIndex);
      }
    }

    // 6. Placed card flip & gold burst animations
    for (const view of this.placedCardViews) {
      view.update(deltaMs);
    }
  }

  private updatePromptCopy(): void {
    const phase = this.ritualState.phase;
    let copy = HINT_COPY[phase][this.locale];

    if (phase === 'fanning') {
      const remaining = Math.max(
        0,
        this.ritualState.spread.cardCount - this.ritualState.drawnCards.length,
      );
      const prefix = DICTIONARY['reading.cardsRemaining'][this.locale];
      copy = `${HINT_COPY.fanning[this.locale]} · ${prefix}: ${remaining}`;
    }

    this.promptText.text = copy;
    this.layoutPrompt();
  }

  private layoutPrompt(): void {
    if (!this.app) {
      return;
    }
    const { width, height } = this.app.screen;
    const theme = resolveTableclothTheme(this.tableclothId);
    this.promptText.style.fill = theme.labelColor;

    const padX = 16;
    const padY = 6;
    const boxW = Math.max(160, this.promptText.width + padX * 2);
    const boxH = this.promptText.height + padY * 2;
    const yPos = this.ritualState.phase === 'fanning' ? 28 : height - 28;

    this.promptLayer.position.set(width * 0.5, yPos);
    this.promptBg.clear();
    this.promptBg
      .roundRect(-boxW / 2, -boxH / 2, boxW, boxH, boxH / 2)
      .fill({ color: theme.edgeColor, alpha: 0.72 })
      .stroke({ width: 0.9, color: theme.filigreeColor, alpha: 0.45 });
  }

  private emitPhaseChange(): void {
    this.callbacks.onRitualPhaseChange?.(this.ritualState.phase, this.ritualState);
  }

  private emitSfx(key: TarotTableSfxKey): void {
    this.callbacks.onSfx?.(key);
  }
}
