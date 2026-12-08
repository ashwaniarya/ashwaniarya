import { describe, expect, it } from "vitest";

import { getCaseStudyBySlug } from "@/app/config/portfolioCaseStudiesConfiguration";
import { getHeroSceneCards } from "@/app/config/portfolioHeroSceneConfiguration";
import { getAllSelectedWork } from "@/app/config/portfolioSelectedWorkConfiguration";

describe("hero scene cards", () => {
  const heroSceneCards = getHeroSceneCards();

  it("resolves every card to a real portfolio entry with a title and link", () => {
    expect(heroSceneCards).toHaveLength(12);
    for (const card of heroSceneCards) {
      expect(card.title, card.slug).not.toEqual("");
      expect(card.linkHref, card.slug).toMatch(/^(https:\/\/|\/work\/)/);
    }
  });

  it("matches every card slug to a real selected-work or case-study slug", () => {
    const selectedWorkSlugs = new Set(getAllSelectedWork().map((work) => work.slug));
    for (const card of heroSceneCards) {
      const sourceSlug =
        card.source === "caseStudy" ? getCaseStudyBySlug(card.slug)?.slug : selectedWorkSlugs.has(card.slug) ? card.slug : undefined;
      expect(sourceSlug, card.slug).toBe(card.slug);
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
