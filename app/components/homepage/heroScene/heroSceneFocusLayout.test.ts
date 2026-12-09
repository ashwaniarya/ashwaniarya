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
  it("keeps the desktop focus depth, corner pills and chip offset", () => {
    const layout = heroSceneFocusLayout({ stageWidth: 1280, stageHeight: 700, stageScale: 1.5, focusedCardHeight: 146, tagCount: 4 });
    expect(layout.focusDepth).toBe(260);
    expect(layout.chipTop).toBe(350 + 128 * 1.5);
    expect(layout.tags[0]).toMatchObject({ dotX: 640 - 177, dotY: 350 - 108, pillX: 640 - 321, pillY: 350 - 225, pillTranslate: "-100% -50%", side: "left" });
    expect(layout.tags[3]).toMatchObject({ pillX: 640 + 321, pillMaxWidth: 1280 - 961 - 8, pillTranslate: "0 -50%", side: "right" });
  });

  it.each([320, 375, 390, 639])("zooms the focused card to 82%% of a %ipx phone stage", (stageWidth) => {
    const stage = phoneStage(stageWidth);
    const layout = heroSceneFocusLayout(stage);
    expect(focusedCardWidth({ stageScale: stage.stageScale, focusDepth: layout.focusDepth })).toBeCloseTo(0.82 * stageWidth, 6);
  });

  it("stacks two pills above and two below the card, inside the card's width", () => {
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
      expect(tag.pillMaxWidth).toBeLessThan(cardHalfWidth);
    }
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
