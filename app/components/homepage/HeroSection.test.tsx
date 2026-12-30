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

  it("shows no icon between the profile photo and the headline", () => {
    const copyMarkup = renderedMarkup.slice(renderedMarkup.indexOf("data-hero-copy"), renderedMarkup.indexOf("<h1"));
    expect(copyMarkup).toContain("<img");
    expect(copyMarkup).not.toContain("<svg");
  });

  it("renders the hero scene with every card keyboard-reachable", () => {
    const stageOpeningTag = renderedMarkup.match(/<div[^>]*\bdata-hero-scene-stage\b[^>]*>/)?.[0];
    expect(stageOpeningTag).not.toContain("aria-hidden");
    expect(renderedMarkup.match(/role="button" tabindex="0"/g)).toHaveLength(getHeroSceneCards().length);
    expect(renderedMarkup.match(/data-hero-scene-card="/g)).toHaveLength(getHeroSceneCards().length);
    expect(renderedMarkup).toContain("data-hero-scene-track");
    expect(new Set(renderedMarkup.match(/translate3d\([^)]*\)/g)).size).toBe(getHeroSceneCards().length);
  });

  // jsdom has no layout, so focus() never scrolls; pin the class that stops the real browser doing it.
  it("clips the scene shell so Tab focus cannot scroll it sideways", () => {
    const shellOpeningTag = renderedMarkup.match(/<div data-hero-scene-track[^>]*><div[^>]*>/)?.[0];
    expect(shellOpeningTag?.split(/["\s]/)).toContain("overflow-clip!");
  });
});
