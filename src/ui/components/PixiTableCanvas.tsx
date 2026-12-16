import { useEffect, useRef } from 'react';
import type { RitualDrawnCard, RitualPhase, RitualState } from '@domain/tarot/ritual';
import type { Locale, SpreadId } from '@domain/tarot/types';
import {
  TarotTableScene,
  type TarotTableCallbacks,
  type TarotTableController,
  type TarotTableSfxKey,
} from '@game/TarotTableScene';

export interface PixiTableCanvasProps {
  readonly spreadId?: SpreadId;
  readonly locale?: Locale;
  readonly allowReversed?: boolean;
  readonly cardBackId?: string;
  readonly tableclothId?: string;
  readonly className?: string;
  readonly onReady?: (controller: TarotTableController) => void;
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

/**
 * Thin React wrapper mounting and cleanly tearing down `TarotTableScene`
 * without leaking WebGL contexts or textures across StrictMode remounts.
 */
export function PixiTableCanvas({
  spreadId = 'three_card_timeline',
  locale = 'en',
  allowReversed = true,
  cardBackId = 'classic_ivory',
  tableclothId = 'emerald_baize',
  className = '',
  onReady,
  onRitualPhaseChange,
  onCardPicked,
  onCardFlipped,
  onCardInspected,
  onSfx,
}: PixiTableCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<TarotTableScene | null>(null);

  const callbacksRef = useRef<TarotTableCallbacks>({
    onRitualPhaseChange,
    onCardPicked,
    onCardFlipped,
    onCardInspected,
    onSfx,
  });
  callbacksRef.current = {
    onRitualPhaseChange,
    onCardPicked,
    onCardFlipped,
    onCardInspected,
    onSfx,
  };

  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  const initialOptionsRef = useRef({
    spreadId,
    locale,
    allowReversed,
    cardBackId,
    tableclothId,
  });

  const latestCosmeticsRef = useRef({ cardBackId, tableclothId });
  latestCosmeticsRef.current = { cardBackId, tableclothId };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    let cancelled = false;
    const scene = new TarotTableScene({
      ...initialOptionsRef.current,
      callbacks: {
        onRitualPhaseChange: (phase, state) =>
          callbacksRef.current.onRitualPhaseChange?.(phase, state),
        onCardPicked: (drawn, idx, remaining) =>
          callbacksRef.current.onCardPicked?.(drawn, idx, remaining),
        onCardFlipped: (drawn, idx) => callbacksRef.current.onCardFlipped?.(drawn, idx),
        onCardInspected: (drawn, idx) => callbacksRef.current.onCardInspected?.(drawn, idx),
        onSfx: (key) => callbacksRef.current.onSfx?.(key),
      },
    });
    sceneRef.current = scene;

    void scene.mount(container).then(() => {
      if (!cancelled) {
        scene.setCosmetics(latestCosmeticsRef.current);
        onReadyRef.current?.(scene);
      }
    });

    return () => {
      cancelled = true;
      sceneRef.current = null;
      scene.destroy();
    };
  }, []);

  useEffect(() => {
    sceneRef.current?.setSpread(spreadId);
  }, [spreadId]);

  useEffect(() => {
    sceneRef.current?.setLocale(locale);
  }, [locale]);

  useEffect(() => {
    sceneRef.current?.setAllowReversed(allowReversed);
  }, [allowReversed]);

  useEffect(() => {
    sceneRef.current?.setCosmetics({ cardBackId, tableclothId });
  }, [cardBackId, tableclothId]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden select-none ${className}`.trim()}
      data-testid="pixi-table-canvas"
      aria-label="Tarot Reading Table"
    />
  );
}
