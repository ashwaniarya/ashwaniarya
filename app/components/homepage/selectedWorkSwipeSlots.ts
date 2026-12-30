export type CarouselMeasurements = Readonly<{
  containerWidth: number;
  cardWidth: number;
  /** Distance from one card's left edge to the next: card width plus gap. */
  cardPitch: number;
  cardCount: number;
}>;

export type SwipeSlots = Readonly<{
  visibleCardCount: number;
  /** Scroll position of each slot. The last one stops where the last card meets the container's right edge. */
  scrollPositions: readonly number[];
}>;

/** Absorbs sub-pixel rounding, so three cards that fill the row exactly still count as three. */
const roundingTolerancePx = 1;

export function calculateSwipeSlots({ containerWidth, cardWidth, cardPitch, cardCount }: CarouselMeasurements): SwipeSlots {
  if (cardCount < 1 || cardPitch <= 0) return { visibleCardCount: 1, scrollPositions: [0] };
  const gap = cardPitch - cardWidth;
  const visibleCardCount = Math.max(1, Math.floor((containerWidth + gap + roundingTolerancePx) / cardPitch));
  const rowWidth = cardCount * cardPitch - gap;
  const furthestScroll = Math.max(0, rowWidth - containerWidth);
  const slotCount = Math.ceil(cardCount / visibleCardCount);
  return {
    visibleCardCount,
    scrollPositions: Array.from({ length: slotCount }, (_, slotIndex) =>
      Math.min(slotIndex * visibleCardCount * cardPitch, furthestScroll),
    ),
  };
}

export function findNearestSlotIndex(scrollPositions: readonly number[], scrollLeft: number): number {
  return scrollPositions.reduce(
    (nearestIndex, position, index) =>
      Math.abs(position - scrollLeft) < Math.abs(scrollPositions[nearestIndex] - scrollLeft) ? index : nearestIndex,
    0,
  );
}
