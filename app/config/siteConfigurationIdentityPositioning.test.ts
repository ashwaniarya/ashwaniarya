import { readFileSync } from "fs";
import path from "path";

import { describe, expect, it } from "vitest";

import { homepageAboutMeCopyConfiguration, homepageHeroCopyConfiguration } from "@/app/config/homepageConfiguration";
import { homepageContactSectionCopyConfiguration } from "@/app/config/homepageContactConfiguration";
import { homepageServicesSectionCopyConfiguration } from "@/app/config/homepageServicesConfiguration";
import { footerConfiguration, siteIdentityConfiguration } from "@/app/config/siteConfiguration";

describe("siteIdentityConfiguration positioning", () => {
  it("presents the owner as a frontend engineer in JSON-LD and the share card", () => {
    expect(siteIdentityConfiguration.ownerJobTitle).toBe("Frontend Engineer");
  });

  it("lists frontend skills first in knowsAbout", () => {
    expect(siteIdentityConfiguration.expertiseAreas[0]).toBe("Frontend engineering");
    for (const expertiseArea of ["React", "Next.js", "TypeScript"]) {
      expect(siteIdentityConfiguration.expertiseAreas).toContain(expertiseArea);
    }
  });

  it("drops the design-engineer framing from title and descriptions", () => {
    for (const copyField of [
      siteIdentityConfiguration.homepageTitle,
      siteIdentityConfiguration.siteDescription,
      siteIdentityConfiguration.homepageDescription,
    ]) {
      expect(copyField).not.toMatch(/design engineer/i);
    }
  });

  it("keeps the homepage title inside the search-result truncation budget", () => {
    expect(siteIdentityConfiguration.homepageTitle.length).toBeLessThanOrEqual(60);
  });

  it("opens the hero with the frontend engineer line and what he builds", () => {
    expect(homepageHeroCopyConfiguration.descriptionLines[0]).toBe(
      "Frontend engineer in Bengaluru, 6 years. I build data-heavy dashboards, embeddable widgets and real-time UI.",
    );
  });

  it("leads title, descriptions and hero with frontend engineer, never fractional, part-time, product engineer or a generic full stack title", () => {
    const identityCopyFields = [
      siteIdentityConfiguration.homepageTitle,
      siteIdentityConfiguration.siteDescription,
      siteIdentityConfiguration.homepageDescription,
      siteIdentityConfiguration.ownerJobTitle,
      ...homepageHeroCopyConfiguration.descriptionLines,
      ...homepageAboutMeCopyConfiguration.paragraphs,
      ...homepageContactSectionCopyConfiguration.sectionIntroLines,
      ...homepageServicesSectionCopyConfiguration.sectionIntroLines,
      footerConfiguration.footerCopyrightAttributionLine,
    ];
    for (const copyField of identityCopyFields) {
      expect(copyField).not.toMatch(/product engineer/i);
      expect(copyField).not.toMatch(/fractional/i);
      expect(copyField).not.toMatch(/part[ -]time/i);
    }
    // The README experience table names the AIClicks job title, Product Engineer.
    expect(readFileSync(path.join(process.cwd(), "README.md"), "utf8")).not.toMatch(/fractional|part[ -]time/i);
    for (const copyField of [
      siteIdentityConfiguration.homepageTitle,
      siteIdentityConfiguration.siteDescription,
      siteIdentityConfiguration.homepageDescription,
      ...homepageHeroCopyConfiguration.descriptionLines,
    ]) {
      expect(copyField).not.toMatch(/full[ -]?stack|software engineer/i);
    }
    expect(siteIdentityConfiguration.homepageTitle).toMatch(/Frontend Engineer/);
    expect(siteIdentityConfiguration.homepageTitle).not.toMatch(/Fractional/);
    expect(siteIdentityConfiguration.siteDescription).toMatch(/^Portfolio of Ashwani Arya, frontend engineer/);
    expect(siteIdentityConfiguration.homepageDescription).toMatch(/^Frontend engineer/);
    expect(siteIdentityConfiguration.expertiseAreas).not.toContain("Product engineering");
  });

  it("keeps the hero to two lines: positioning, then stack and open-to-work", () => {
    expect(homepageHeroCopyConfiguration.descriptionLines).toHaveLength(2);
    expect(homepageHeroCopyConfiguration.descriptionLines[1]).toMatch(/Next\.js/);
    expect(homepageHeroCopyConfiguration.descriptionLines[1]).toMatch(/Open to remote or Bengaluru/);
  });

  it("keeps hero, SEO and footer copy free of em dashes (retired claims: retiredClaimPatterns.test.ts)", () => {
    const publicCopy = [
      ...homepageHeroCopyConfiguration.descriptionLines,
      siteIdentityConfiguration.homepageTitle,
      siteIdentityConfiguration.siteDescription,
      siteIdentityConfiguration.homepageDescription,
      footerConfiguration.footerCopyrightAttributionLine,
    ].join(" ");
    expect(publicCopy).not.toContain("\u2014");
  });
});
