import { describe, expect, it } from "vitest";

import { calculateSwipeSlots, findNearestSlotIndex } from "./selectedWorkSwipeSlots";

function slotsFor(containerWidth: number, cardsAcross: number, gap: number, cardCount = 6) {
  const cardWidth = (containerWidth - gap * (cardsAcross - 1)) / cardsAcross;
  return calculateSwipeSlots({ containerWidth, cardWidth, cardPitch: cardWidth + gap, cardCount });
}

describe("calculateSwipeSlots", () => {
  it.each([
    { cardsAcross: 3, containerWidth: 896, slotCount: 2 },
    { cardsAcross: 2, containerWidth: 625, slotCount: 3 },
    { cardsAcross: 1, containerWidth: 343, slotCount: 6 },
  ])("gives $slotCount slots for six cards with $cardsAcross visible", ({ cardsAcross, containerWidth, slotCount }) => {
    const { visibleCardCount, scrollPositions } = slotsFor(containerWidth, cardsAcross, 20);
    expect(visibleCardCount).toBe(cardsAcross);
    expect(scrollPositions).toHaveLength(slotCount);
    scrollPositions.forEach((position, index) => expect(position).toBeCloseTo(index * (containerWidth + 20)));
  });

  it("counts only whole cards when the next one peeks, and ends flush with the last card", () => {
    const { visibleCardCount, scrollPositions } = calculateSwipeSlots({ containerWidth: 343, cardWidth: 274.4, cardPitch: 290.4, cardCount: 6 });
    expect(visibleCardCount).toBe(1);
    expect(scrollPositions).toHaveLength(6);
    expect(scrollPositions[4]).toBeCloseTo(4 * 290.4);
    expect(scrollPositions[5]).toBeCloseTo(6 * 274.4 + 5 * 16 - 343);
  });

  it("ends an uneven last slot flush instead of leaving a hole", () => {
    const { scrollPositions } = slotsFor(896, 3, 20, 7);
    expect(scrollPositions).toHaveLength(3);
    expect(scrollPositions[2]).toBeCloseTo((4 * (896 + 20)) / 3);
  });

  it("keeps the visible count when the browser rounds card sizes", () => {
    expect(calculateSwipeSlots({ containerWidth: 896, cardWidth: 285, cardPitch: 305.4, cardCount: 6 }).visibleCardCount).toBe(3);
  });

  it("has one slot when every card fits or there is nothing to measure", () => {
    expect(slotsFor(896, 3, 20, 2).scrollPositions).toEqual([0]);
    expect(calculateSwipeSlots({ containerWidth: 0, cardWidth: 0, cardPitch: 0, cardCount: 0 }).scrollPositions).toEqual([0]);
  });
});

it("findNearestSlotIndex picks the closest slot", () => {
  expect(findNearestSlotIndex([0, 916, 1200], 400)).toBe(0);
  expect(findNearestSlotIndex([0, 916, 1200], 500)).toBe(1);
  expect(findNearestSlotIndex([0, 916, 1200], 1199)).toBe(2);
});
