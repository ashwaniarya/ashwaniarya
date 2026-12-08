import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { homepageHeroCopyConfiguration } from "@/app/config/homepageConfiguration";
import { getHeroSceneCards } from "@/app/config/portfolioHeroSceneConfiguration";

import { HeroSection } from "./HeroSection";

describe("HeroSection smoke", () => {
  const renderedMarkup = renderToStaticMarkup(<HeroSection />);

  it("keeps the headline and the View work call to action", () => {
    expect(renderedMarkup).toContain("<h1");
    expect(renderedMarkup).toContain(homepageHeroCopyConfiguration.headline);
    expect(renderedMarkup).toContain("View work");
  });

  it("renders the hero scene hidden from assistive technology with every card", () => {
    const stageOpeningTag = renderedMarkup.match(/<div[^>]*\bdata-hero-scene-stage\b[^>]*>/)?.[0];
    expect(stageOpeningTag).toContain('aria-hidden="true"');
    expect(renderedMarkup.match(/data-hero-scene-card="/g)).toHaveLength(getHeroSceneCards().length);
    expect(renderedMarkup).toContain("data-hero-scene-track");
  });
});
