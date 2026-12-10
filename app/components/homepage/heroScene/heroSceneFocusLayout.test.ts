import { describe, expect, it } from "vitest";

import { heroSceneFocusLayout } from "./heroSceneFocusLayout";

const phoneStage = (stageWidth: number) => ({
  stageWidth,
  stageHeight: 552,
  stageScale: stageWidth / 760,
  focusedCardHeight: 182,
  tagCount: 4,
});

const focusedCardWidth = ({ stageScale, focusDepth }: { stageScale: number; focusDepth: number }) =>
  ((236 * stageScale * 900) / (900 - focusDepth));

describe("heroSceneFocusLayout", () => {
  it("puts desktop chips beside the card, dots on its side edges, chips inside the stage", () => {
    const layout = heroSceneFocusLayout({ stageWidth: 1280, stageHeight: 700, stageScale: 1.5, focusedCardHeight: 182, tagCount: 4 });
    expect(layout.focusDepth).toBe(260);
    const cardScale = focusedCardWidth({ stageScale: 1.5, focusDepth: 260 }) / 236;
    const cardHalfWidth = 118 * cardScale;
    const cardBottom = 350 + 110 * cardScale;
    expect(layout.chipTop).toBeCloseTo(cardBottom + 16 * 1.5, 6);
    for (const tag of layout.tags) {
      expect(Math.abs(tag.dotX - 640)).toBeCloseTo(cardHalfWidth, 6);
      expect(Math.abs(tag.lineEndX - 640)).toBeGreaterThan(cardHalfWidth);
      expect(tag.pillMaxWidth).toBeGreaterThanOrEqual(216);
    }
    expect(layout.tags[0]).toMatchObject({ pillTranslate: "-100% -50%" });
    expect(layout.tags[3]).toMatchObject({ pillTranslate: "0 -50%", pillMaxWidth: 1280 - layout.tags[3].pillX - 8 });
  });

  it("shrinks the desktop zoom so the widest chip still fits beside the card", () => {
    const layout = heroSceneFocusLayout({ stageWidth: 1000, stageHeight: 700, stageScale: 1000 / 760, focusedCardHeight: 182, tagCount: 4 });
    expect(layout.focusDepth).toBeLessThan(260);
    expect(layout.tags[0].pillMaxWidth).toBeGreaterThanOrEqual(216);
  });

  it("falls back to stacked chips when side chips would push the card back", () => {
    const layout = heroSceneFocusLayout({ stageWidth: 800, stageHeight: 700, stageScale: 800 / 760, focusedCardHeight: 182, tagCount: 4 });
    expect(layout.tags[0].pillTranslate).toBe("0 -100%");
    expect(focusedCardWidth({ stageScale: 800 / 760, focusDepth: layout.focusDepth })).toBeCloseTo(360, 6);
  });

  it.each([320, 375, 390, 439])("zooms the focused card to 82%% of a %ipx phone stage", (stageWidth) => {
    const stage = phoneStage(stageWidth);
    const layout = heroSceneFocusLayout(stage);
    expect(focusedCardWidth({ stageScale: stage.stageScale, focusDepth: layout.focusDepth })).toBeCloseTo(0.82 * stageWidth, 6);
  });

  it("stacks chips above and below the card, right chips one row out so no line crosses a chip", () => {
    const layout = heroSceneFocusLayout(phoneStage(375));
    const cardHalfWidth = (0.82 * 375) / 2;
    const cardTop = 276 - 72 * ((0.82 * 375) / 236);
    const cardBottom = 276 + 110 * ((0.82 * 375) / 236);
    const [topLeft, topRight, bottomLeft, bottomRight] = layout.tags;
    expect(topLeft).toMatchObject({ pillX: 187.5 - cardHalfWidth, pillTranslate: "0 -100%", dotY: cardTop });
    expect(topRight).toMatchObject({ pillX: 187.5 + cardHalfWidth, pillTranslate: "-100% -100%", dotY: cardTop });
    expect(bottomLeft).toMatchObject({ pillTranslate: "0 0" });
    expect(bottomRight).toMatchObject({ pillTranslate: "-100% 0", dotY: bottomLeft.dotY });
    expect(cardBottom - bottomLeft.dotY).toBeCloseTo(6 * ((0.82 * 375) / 236), 6);
    for (const tag of layout.tags) {
      expect(tag.lineEndX).toBe(tag.dotX);
      expect(tag.pillY).toBe(tag.lineEndY);
      expect(Math.abs(tag.dotX - 187.5)).toBeLessThan(cardHalfWidth);
      expect(tag.pillMaxWidth).toBe(2 * (cardHalfWidth - 22) - 10);
    }
    expect(topRight.lineEndY).toBe(topLeft.lineEndY - 34);
    expect(bottomRight.lineEndY).toBe(bottomLeft.lineEndY + 34);
    expect(topLeft.lineEndY).toBeLessThan(cardTop);
    expect(bottomLeft.lineEndY).toBeGreaterThan(cardBottom);
  });

  it("puts the name chip below the card and its bottom pill row", () => {
    const layout = heroSceneFocusLayout(phoneStage(390));
    const cardBottom = 276 + 110 * ((0.82 * 390) / 236);
    expect(layout.chipTop).toBeGreaterThan(layout.tags[2].pillY + 40);
    expect(layout.chipTop).toBeGreaterThan(cardBottom);
    expect(layout.chipTop + 34).toBeLessThan(552);
  });
});
