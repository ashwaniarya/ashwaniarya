import { describe, expect, it } from "vitest";

import { getHeroSceneCards } from "@/app/config/portfolioHeroSceneConfiguration";

describe("hero scene cards", () => {
  const heroSceneCards = getHeroSceneCards();

  it("resolves every card to a real portfolio entry with a title and link", () => {
    expect(heroSceneCards).toHaveLength(12);
    for (const card of heroSceneCards) {
      expect(card.title, card.slug).not.toEqual("");
      expect(card.linkHref, card.slug).toMatch(/^(https:\/\/|\/work\/)/);
    }
  });

  it("gives every card three or four feature tags", () => {
    for (const card of heroSceneCards) {
      expect(card.featureTags.length, card.slug).toBeGreaterThanOrEqual(3);
      expect(card.featureTags.length, card.slug).toBeLessThanOrEqual(4);
    }
  });

  it("links case-study cards to their case-study page", () => {
    const getBujoCard = heroSceneCards.find((card) => card.slug === "getbujo")!;
    expect(getBujoCard.linkHref).toBe("/work/getbujo");
  });

  it("uses unique slugs", () => {
    const slugs = heroSceneCards.map((card) => card.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
