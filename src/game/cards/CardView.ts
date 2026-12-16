import {
  Assets,
  Container,
  Filter,
  Graphics,
  GraphicsContext,
  Rectangle,
  Text,
  Sprite,
  Texture,
} from 'pixi.js';
import type { Locale, TarotCard } from '@domain/tarot/types';

export const CARD_WIDTH = 140;
export const CARD_HEIGHT = 240;
export const CARD_RADIUS = 8;
export const ART_WIDTH = 114;
export const ART_HEIGHT = 190;

const SAFE_IMAGE_KEY_RE = /^[a-z0-9_]+\.jpg$/;

export interface CardBackPalette {
  readonly base: number;
  readonly innerFill: number;
  readonly ink: number;
  readonly gold: number;
  readonly accent: number;
}

const CARD_BACK_PALETTES: Readonly<Record<string, CardBackPalette>> = {
  classic_ivory: {
    base: 0xf1e6cc,
    innerFill: 0xe6d6b3,
    ink: 0x261c14,
    gold: 0xb68635,
    accent: 0x6f5129,
  },
  astral_woodcut: {
    base: 0x18233a,
    innerFill: 0x11192b,
    ink: 0x090e19,
    gold: 0xd8bd74,
    accent: 0x4d6796,
  },
  gilded_rose: {
    base: 0x4b181f,
    innerFill: 0x371016,
    ink: 0x1b070a,
    gold: 0xd9a857,
    accent: 0x9b4b53,
  },
  alchemist_sigil: {
    base: 0x1e1a18,
    innerFill: 0x151210,
    ink: 0x0b0908,
    gold: 0xd5a94e,
    accent: 0x8e6b2b,
  },
  obsidian_gold: {
    base: 0x1e1a18,
    innerFill: 0x151210,
    ink: 0x0b0908,
    gold: 0xd5a94e,
    accent: 0x8e6b2b,
  },
  crimson_velvet: {
    base: 0x4b181f,
    innerFill: 0x371016,
    ink: 0x1b070a,
    gold: 0xd2a454,
    accent: 0x8d4048,
  },
  celestial_indigo: {
    base: 0x18233a,
    innerFill: 0x11192b,
    ink: 0x090e19,
    gold: 0xd8bd74,
    accent: 0x4d6796,
  },
};

export function resolveCardBackPalette(cardBackId: string): CardBackPalette {
  return CARD_BACK_PALETTES[cardBackId] ?? CARD_BACK_PALETTES.classic_ivory;
}

export function resolveRwsAssetUrl(imageKey: string): string {
  if (!SAFE_IMAGE_KEY_RE.test(imageKey)) {
    throw new Error(`Unsafe card imageKey rejected: "${imageKey}"`);
  }
  const baseUrl = import.meta.env?.BASE_URL ?? '/';
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalizedBase}assets/cards/rws/${imageKey}`;
}

/**
 * Builds a reusable `GraphicsContext` for a Vintage Engraving card back pattern.
 */
export function createCardBackContext(cardBackId: string): GraphicsContext {
  const palette = resolveCardBackPalette(cardBackId);
  const hw = CARD_WIDTH / 2;
  const hh = CARD_HEIGHT / 2;
  const ctx = new GraphicsContext();

  // Outer card plate & engraved frame
  ctx
    .roundRect(-hw, -hh, CARD_WIDTH, CARD_HEIGHT, CARD_RADIUS)
    .fill(palette.base)
    .stroke({ width: 1.5, color: palette.ink });

  ctx
    .roundRect(-hw + 6, -hh + 6, CARD_WIDTH - 12, CARD_HEIGHT - 12, 5)
    .fill(palette.innerFill)
    .stroke({ width: 1.2, color: palette.gold });

  ctx
    .roundRect(-hw + 11, -hh + 11, CARD_WIDTH - 22, CARD_HEIGHT - 22, 3)
    .stroke({ width: 0.9, color: palette.ink, alpha: 0.85 });

  // Subtle woodcut diamond lattice inside the inner border
  const left = -hw + 14;
  const right = hw - 14;
  const top = -hh + 14;
  const bottom = hh - 14;
  const step = 16;

  for (let y = top; y <= bottom; y += step) {
    for (let x = left; x <= right; x += step) {
      if (x + step <= right && y + step <= bottom) {
        ctx
          .moveTo(x + step / 2, y)
          .lineTo(x + step, y + step / 2)
          .lineTo(x + step / 2, y + step)
          .lineTo(x, y + step / 2)
          .closePath();
      }
    }
  }
  ctx.stroke({ width: 0.65, color: palette.accent, alpha: 0.42 });

  // Corner rosettes
  const cornerInsetX = hw - 18;
  const cornerInsetY = hh - 18;
  const corners = [
    [-cornerInsetX, -cornerInsetY],
    [cornerInsetX, -cornerInsetY],
    [-cornerInsetX, cornerInsetY],
    [cornerInsetX, cornerInsetY],
  ] as const;

  for (const [cx, cy] of corners) {
    ctx.circle(cx, cy, 4.2).fill(palette.base).stroke({ width: 1, color: palette.gold });
    ctx.circle(cx, cy, 1.4).fill(palette.ink);
  }

  // Central celestial medallion & astrolabe ring
  ctx
    .circle(0, 0, 34)
    .fill({ color: palette.base, alpha: 0.92 })
    .stroke({ width: 1.3, color: palette.gold });
  ctx.circle(0, 0, 28).stroke({ width: 0.9, color: palette.ink });
  ctx.circle(0, 0, 18).stroke({ width: 0.9, color: palette.gold, alpha: 0.85 });

  // Motif-specific engraving details for distinct vintage card backs
  if (cardBackId === 'astral_woodcut' || cardBackId === 'celestial_indigo') {
    ctx.circle(0, 0, 42).stroke({ width: 0.8, color: palette.gold, alpha: 0.55 });
    for (let i = 0; i < 12; i += 1) {
      const a = (i * Math.PI) / 6;
      ctx.circle(Math.cos(a) * 42, Math.sin(a) * 42, 1.4).fill(palette.gold);
    }
  } else if (cardBackId === 'gilded_rose' || cardBackId === 'crimson_velvet') {
    for (let i = 0; i < 8; i += 1) {
      const a = (i * Math.PI) / 4;
      ctx
        .circle(Math.cos(a) * 23, Math.sin(a) * 23, 6)
        .stroke({ width: 0.85, color: palette.gold, alpha: 0.72 });
    }
  } else if (cardBackId === 'alchemist_sigil' || cardBackId === 'obsidian_gold') {
    for (const dir of [-1, 1] as const) {
      ctx
        .moveTo(0, dir * -26)
        .lineTo(22.5, dir * 13)
        .lineTo(-22.5, dir * 13)
        .closePath();
    }
    ctx.stroke({ width: 0.9, color: palette.gold, alpha: 0.8 });
  }

  // 8-point engraving compass star
  const rays = 8;
  for (let i = 0; i < rays; i += 1) {
    const angle = (i * Math.PI) / 4;
    const outerR = i % 2 === 0 ? 26 : 17;
    const sideAngle = 0.22;
    ctx
      .moveTo(0, 0)
      .lineTo(Math.cos(angle - sideAngle) * 6, Math.sin(angle - sideAngle) * 6)
      .lineTo(Math.cos(angle) * outerR, Math.sin(angle) * outerR)
      .lineTo(Math.cos(angle + sideAngle) * 6, Math.sin(angle + sideAngle) * 6)
      .closePath();
  }
  ctx.fill({ color: palette.gold, alpha: 0.85 }).stroke({ width: 0.8, color: palette.ink });
  ctx.circle(0, 0, 3.5).fill(palette.ink);

  // Top & bottom filigree diamonds
  for (const dir of [-1, 1] as const) {
    const cy = dir * (hh - 36);
    ctx
      .moveTo(0, cy - 10)
      .lineTo(7, cy)
      .lineTo(0, cy + 10)
      .lineTo(-7, cy)
      .closePath()
      .fill(palette.base)
      .stroke({ width: 1, color: palette.gold });
    ctx.circle(0, cy, 2).fill(palette.ink);
  }

  return ctx;
}

/**
 * Shared front-plate frame context (parchment mat, filigree corners, title ribbon recess).
 */
export function createCardFrontFrameContext(): GraphicsContext {
  const hw = CARD_WIDTH / 2;
  const hh = CARD_HEIGHT / 2;
  const ctx = new GraphicsContext();

  // Parchment base
  ctx
    .roundRect(-hw, -hh, CARD_WIDTH, CARD_HEIGHT, CARD_RADIUS)
    .fill(0xf6ecd3)
    .stroke({ width: 1.6, color: 0x261c14 });

  // Inner antique gold & ink double line
  ctx.roundRect(-hw + 5, -hh + 5, CARD_WIDTH - 10, CARD_HEIGHT - 10, 5).stroke({
    width: 1,
    color: 0xb68635,
  });

  // Artwork window frame
  const artTop = -9 - ART_HEIGHT / 2 - 2;
  ctx
    .rect(-ART_WIDTH / 2 - 2, artTop, ART_WIDTH + 4, ART_HEIGHT + 4)
    .fill(0xe9dcc0)
    .stroke({ width: 1.1, color: 0x2a1f16 });

  // Corner flourishes
  const corners = [
    [-hw + 8, -hh + 8, 1, 1],
    [hw - 8, -hh + 8, -1, 1],
    [-hw + 8, hh - 8, 1, -1],
    [hw - 8, hh - 8, -1, -1],
  ] as const;

  for (const [x, y, sx, sy] of corners) {
    ctx
      .moveTo(x, y + sy * 10)
      .lineTo(x, y)
      .lineTo(x + sx * 10, y)
      .stroke({ width: 1.2, color: 0x9b6e26 });
  }

  // Bottom title ribbon plate
  ctx
    .roundRect(-hw + 9, 92, CARD_WIDTH - 18, 22, 3)
    .fill(0xefe1bf)
    .stroke({ width: 1, color: 0x2a1f16 });
  ctx.roundRect(-hw + 11, 94, CARD_WIDTH - 22, 18, 2).stroke({
    width: 0.6,
    color: 0xb68635,
    alpha: 0.85,
  });

  return ctx;
}

interface BurstParticle {
  readonly graphic: Graphics;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  spin: number;
}

export interface CardViewOptions {
  readonly card?: TarotCard;
  readonly isReversed?: boolean;
  readonly locale?: Locale;
  readonly cardBackId?: string;
  readonly engravingFilter?: Filter | null;
  readonly sharedBackContext?: GraphicsContext;
  readonly sharedFrontFrameContext?: GraphicsContext;
  readonly sharedParticleContext?: GraphicsContext;
}

export class CardView extends Container {
  private readonly flipRoot: Container;
  private readonly shadowGraphic: Graphics;
  private readonly highlightRing: Graphics;
  private readonly backGraphic: Graphics;
  private readonly frontContainer: Container;
  private readonly frontFrameGraphic: Graphics;
  private readonly artContainer: Container;
  private readonly artPlaceholder: Graphics;
  private readonly artSprite: Sprite;
  private readonly titleText: Text;
  private readonly reversedBadge: Graphics;
  private readonly burstContainer: Container;

  private ownsBackContext: boolean;
  private ownsFrontFrameContext: boolean;
  private ownsParticleContext: boolean;
  private particleContext: GraphicsContext;

  private cardData: TarotCard | null = null;
  private isReversedFlag = false;
  private locale: Locale;
  private engravingFilter: Filter | null;
  private faceUp = false;
  private flipping = false;
  private flipElapsedMs = 0;
  private readonly flipDurationMs = 420;
  private flippedMidpointTriggered = false;
  private onFlipMidpointCallback: (() => void) | null = null;
  private onFlipCompleteCallback: (() => void) | null = null;
  private loadRequestId = 0;
  private isCardDestroyed = false;

  private readonly burstParticles: BurstParticle[] = [];

  constructor(options: CardViewOptions = {}) {
    super();

    this.locale = options.locale ?? 'en';
    this.engravingFilter = options.engravingFilter ?? null;
    this.isReversedFlag = options.isReversed ?? false;

    this.flipRoot = new Container();
    this.addChild(this.flipRoot);

    this.burstContainer = new Container();
    this.addChild(this.burstContainer);

    // Soft drop shadow beneath card
    this.shadowGraphic = new Graphics()
      .roundRect(-CARD_WIDTH / 2 + 3, -CARD_HEIGHT / 2 + 5, CARD_WIDTH, CARD_HEIGHT, CARD_RADIUS)
      .fill({ color: 0x0b0806, alpha: 0.36 });
    this.flipRoot.addChild(this.shadowGraphic);

    // Gold hover / interactive highlight outline
    this.highlightRing = new Graphics()
      .roundRect(-CARD_WIDTH / 2 - 4, -CARD_HEIGHT / 2 - 4, CARD_WIDTH + 8, CARD_HEIGHT + 8, 10)
      .stroke({ width: 2.2, color: 0xe6be68, alpha: 0.95 });
    this.highlightRing.alpha = 0;
    this.flipRoot.addChild(this.highlightRing);

    // Card back
    if (options.sharedBackContext) {
      this.ownsBackContext = false;
      this.backGraphic = new Graphics(options.sharedBackContext);
    } else {
      this.ownsBackContext = true;
      this.backGraphic = new Graphics(createCardBackContext(options.cardBackId ?? 'classic_ivory'));
    }
    this.flipRoot.addChild(this.backGraphic);

    // Card front
    this.frontContainer = new Container();
    this.frontContainer.visible = false;
    this.flipRoot.addChild(this.frontContainer);

    if (options.sharedFrontFrameContext) {
      this.ownsFrontFrameContext = false;
      this.frontFrameGraphic = new Graphics(options.sharedFrontFrameContext);
    } else {
      this.ownsFrontFrameContext = true;
      this.frontFrameGraphic = new Graphics(createCardFrontFrameContext());
    }
    this.frontContainer.addChild(this.frontFrameGraphic);

    if (options.sharedParticleContext) {
      this.ownsParticleContext = false;
      this.particleContext = options.sharedParticleContext;
    } else {
      this.ownsParticleContext = true;
      this.particleContext = new GraphicsContext().circle(0, 0, 2.2).fill(0xf3d47d);
    }

    // Art container (centered in the upper artwork window)
    this.artContainer = new Container();
    this.artContainer.position.set(0, -9);
    this.frontContainer.addChild(this.artContainer);

    this.artPlaceholder = new Graphics()
      .circle(0, 0, 18)
      .stroke({ width: 1, color: 0x9b6e26, alpha: 0.45 })
      .circle(0, 0, 5)
      .fill({ color: 0x9b6e26, alpha: 0.4 });
    this.artContainer.addChild(this.artPlaceholder);

    this.artSprite = new Sprite(Texture.EMPTY);
    this.artSprite.anchor.set(0.5);
    this.artSprite.visible = false;
    if (this.engravingFilter) {
      this.artSprite.filters = [this.engravingFilter];
    }
    this.artContainer.addChild(this.artSprite);

    // Title ribbon text
    this.titleText = new Text({
      text: '',
      style: {
        fontFamily: 'Georgia, "Times New Roman", serif',
        fontSize: 10,
        fontWeight: '600',
        fill: 0x231b15,
        align: 'center',
      },
    });
    this.titleText.anchor.set(0.5);
    this.titleText.position.set(0, 103);
    this.frontContainer.addChild(this.titleText);

    // Small inverted indicator triangle/crescent next to ribbon when reversed
    this.reversedBadge = new Graphics()
      .moveTo(0, 4)
      .lineTo(-4, -3)
      .lineTo(4, -3)
      .closePath()
      .fill(0x8e3b2e);
    this.reversedBadge.position.set(CARD_WIDTH / 2 - 17, 103);
    this.reversedBadge.visible = false;
    this.frontContainer.addChild(this.reversedBadge);

    this.hitArea = new Rectangle(-CARD_WIDTH / 2, -CARD_HEIGHT / 2, CARD_WIDTH, CARD_HEIGHT);

    if (options.card) {
      this.setCard(options.card, this.isReversedFlag);
    }
  }

  get card(): TarotCard | null {
    return this.cardData;
  }

  get isReversed(): boolean {
    return this.isReversedFlag;
  }

  get isFaceUp(): boolean {
    return this.faceUp;
  }

  get isFlipping(): boolean {
    return this.flipping;
  }

  setHighlight(alpha: number): void {
    this.highlightRing.alpha = Math.min(1, Math.max(0, alpha));
  }

  setCardBack(cardBackId: string, sharedContext?: GraphicsContext): void {
    if (sharedContext) {
      if (this.ownsBackContext) {
        this.backGraphic.context.destroy();
      }
      this.ownsBackContext = false;
      this.backGraphic.context = sharedContext;
      return;
    }

    const nextCtx = createCardBackContext(cardBackId);
    if (this.ownsBackContext) {
      this.backGraphic.context.destroy();
    }
    this.ownsBackContext = true;
    this.backGraphic.context = nextCtx;
  }

  setLocale(locale: Locale): void {
    this.locale = locale;
    this.updateTitleLabel();
  }

  setCard(card: TarotCard, isReversed = false): void {
    const imageChanged = this.cardData?.imageKey !== card.imageKey;
    this.cardData = card;
    this.isReversedFlag = isReversed;

    this.artContainer.rotation = isReversed ? Math.PI : 0;
    this.reversedBadge.visible = isReversed;
    this.updateTitleLabel();

    if (imageChanged) {
      this.artSprite.visible = false;
      this.artSprite.texture = Texture.EMPTY;
      this.artPlaceholder.visible = true;
    }
  }

  async preloadFrontTexture(): Promise<void> {
    if (!this.cardData || this.isCardDestroyed) {
      return;
    }

    const requestId = ++this.loadRequestId;
    const url = resolveRwsAssetUrl(this.cardData.imageKey);

    try {
      const texture = await Assets.load<Texture>(url);
      if (this.isCardDestroyed || requestId !== this.loadRequestId || !texture) {
        return;
      }

      this.artSprite.texture = texture;
      const scale = Math.min(
        ART_WIDTH / Math.max(1, texture.width),
        ART_HEIGHT / Math.max(1, texture.height),
      );
      this.artSprite.scale.set(scale);
      this.artSprite.visible = true;
      this.artPlaceholder.visible = false;
    } catch {
      // Keep engraved placeholder if image fails to load in offline/headless test environments.
    }
  }

  setFaceDown(): void {
    this.faceUp = false;
    this.flipping = false;
    this.flipElapsedMs = 0;
    this.flippedMidpointTriggered = false;
    this.onFlipMidpointCallback = null;
    this.onFlipCompleteCallback = null;
    this.backGraphic.visible = true;
    this.frontContainer.visible = false;
    this.flipRoot.scale.set(1, 1);
    this.flipRoot.position.set(0, 0);
  }

  reveal(animate = true, callbacks?: { onMidpoint?: () => void; onComplete?: () => void }): void {
    void this.preloadFrontTexture();

    if (this.faceUp && !this.flipping) {
      callbacks?.onComplete?.();
      return;
    }

    if (!animate) {
      this.faceUp = true;
      this.flipping = false;
      this.backGraphic.visible = false;
      this.frontContainer.visible = true;
      this.flipRoot.scale.set(1, 1);
      this.flipRoot.position.set(0, 0);
      this.spawnGoldBurst();
      callbacks?.onMidpoint?.();
      callbacks?.onComplete?.();
      return;
    }

    if (this.flipping) {
      return;
    }

    this.faceUp = true;
    this.flipping = true;
    this.flipElapsedMs = 0;
    this.flippedMidpointTriggered = false;
    this.onFlipMidpointCallback = callbacks?.onMidpoint ?? null;
    this.onFlipCompleteCallback = callbacks?.onComplete ?? null;
  }

  update(deltaMs: number): boolean {
    let active = false;

    if (this.flipping) {
      active = true;
      this.flipElapsedMs += Math.min(deltaMs, 60);
      const rawT = Math.min(1, this.flipElapsedMs / this.flipDurationMs);
      // Ease in-out quad
      const t = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

      if (t >= 0.5 && !this.flippedMidpointTriggered) {
        this.flippedMidpointTriggered = true;
        this.backGraphic.visible = false;
        this.frontContainer.visible = true;
        this.spawnGoldBurst();
        this.onFlipMidpointCallback?.();
        this.onFlipMidpointCallback = null;
      }

      const scaleX = Math.max(0.02, Math.abs(Math.cos(t * Math.PI)));
      const lift = Math.sin(t * Math.PI);
      this.flipRoot.scale.set(scaleX, 1 + 0.06 * lift);
      this.flipRoot.position.y = -12 * lift;

      if (rawT >= 1) {
        this.flipping = false;
        this.flipRoot.scale.set(1, 1);
        this.flipRoot.position.set(0, 0);
        const done = this.onFlipCompleteCallback;
        this.onFlipCompleteCallback = null;
        done?.();
      }
    }

    if (this.burstParticles.length > 0) {
      active = true;
      const dtSec = Math.min(deltaMs, 60) / 1000;
      for (let i = this.burstParticles.length - 1; i >= 0; i -= 1) {
        const p = this.burstParticles[i];
        if (!p) {
          continue;
        }
        p.life += dtSec;
        if (p.life >= p.maxLife) {
          p.graphic.destroy();
          this.burstParticles.splice(i, 1);
          continue;
        }
        const progress = p.life / p.maxLife;
        p.graphic.position.x += p.vx * dtSec;
        p.graphic.position.y += p.vy * dtSec;
        p.vx *= 0.96;
        p.vy = p.vy * 0.96 - 12 * dtSec;
        p.graphic.rotation += p.spin * dtSec;
        p.graphic.alpha = (1 - progress) * 0.9;
        p.graphic.scale.set(1 - progress * 0.45);
      }
    }

    return active;
  }

  private spawnGoldBurst(): void {
    const count = 22;
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + ((i % 3) - 1) * 0.14;
      const speed = 38 + (i % 5) * 20;
      const graphic = new Graphics(this.particleContext);
      graphic.position.set(Math.cos(angle) * 14, Math.sin(angle) * 22);
      graphic.alpha = 0.95;
      graphic.scale.set(0.75 + (i % 3) * 0.32);
      this.burstContainer.addChild(graphic);

      this.burstParticles.push({
        graphic,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 12,
        life: 0,
        maxLife: 0.55 + (i % 4) * 0.12,
        spin: ((i % 2 === 0 ? 1 : -1) * (1.2 + (i % 3))) / 2,
      });
    }
  }

  private updateTitleLabel(): void {
    if (!this.cardData) {
      this.titleText.text = '';
      return;
    }

    const baseName = this.cardData.name[this.locale];
    this.titleText.text = baseName;

    // Fit cleanly inside bottom ribbon (with space for reversed badge if active)
    this.titleText.scale.set(1);
    const maxRibbonWidth = this.isReversedFlag ? 102 : 114;
    if (this.titleText.width > maxRibbonWidth && this.titleText.width > 0) {
      const fitScale = maxRibbonWidth / this.titleText.width;
      this.titleText.scale.set(fitScale);
    }
    this.titleText.position.x = this.isReversedFlag ? -5 : 0;
  }

  override destroy(): void {
    if (this.isCardDestroyed) {
      return;
    }
    this.isCardDestroyed = true;
    this.loadRequestId += 1;

    // Detach shared filter before destroying children so the filter itself remains reusable.
    this.artSprite.filters = null;

    for (const p of this.burstParticles) {
      p.graphic.destroy();
    }
    this.burstParticles.length = 0;

    if (this.ownsBackContext) {
      this.backGraphic.context.destroy();
    }
    if (this.ownsFrontFrameContext) {
      this.frontFrameGraphic.context.destroy();
    }
    if (this.ownsParticleContext) {
      this.particleContext.destroy();
    }

    super.destroy({ children: true });
  }
}
