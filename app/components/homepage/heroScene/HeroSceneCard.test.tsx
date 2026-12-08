import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { getHeroSceneCards } from "@/app/config/portfolioHeroSceneConfiguration";
import { findRetiredClaims } from "@/app/config/retiredClaimPatterns";

import { CountingNumber, HeroSceneCard } from "./HeroSceneCard";

const heroSceneCards = getHeroSceneCards();

describe("HeroSceneCard", () => {
  it("renders every card with its project title and slug marker", () => {
    for (const card of heroSceneCards) {
      const renderedMarkup = renderToStaticMarkup(<HeroSceneCard card={card} />);
      expect(renderedMarkup).toContain(`data-hero-scene-card-face="${card.slug}"`);
      expect(renderedMarkup).toContain(card.title);
      expect(renderedMarkup).toContain(`style="--card-accent:${card.accentColor};`);
      expect(findRetiredClaims(renderedMarkup)).toEqual([]);
    }
  });

  it("covers all eleven card variants", () => {
    expect(new Set(heroSceneCards.map((card) => card.cardVariant)).size).toBe(11);
  });

  it("renders poster cards with their word and background", () => {
    const trinetraCard = heroSceneCards.find((card) => card.slug === "trinetra")!;
    const renderedMarkup = renderToStaticMarkup(<HeroSceneCard card={trinetraCard} />);
    expect(renderedMarkup).toContain("TRINETRA");
    expect(renderedMarkup).toContain(trinetraCard.posterBackgroundColor!);
  });

  it("renders the final counter value before any animation runs", () => {
    expect(renderToStaticMarkup(<CountingNumber from={24} to={6} suffix="s" />)).toBe("<span>6s</span>");
    const getbujoCard = heroSceneCards.find((card) => card.slug === "getbujo")!;
    expect(renderToStaticMarkup(<HeroSceneCard card={getbujoCard} />)).toContain("<span>6s</span>");
  });
});
