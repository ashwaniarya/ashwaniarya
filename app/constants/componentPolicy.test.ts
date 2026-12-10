import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import {
  button3DPolicy,
  caseStudyArticleShellPolicy,
  contentCardPolicy,
  homepageSelectedWorkSectionPolicy,
  homepageServicesSectionPolicy,
  meshEditorialSurfacePolicy,
  pulseboardCaseStudyPagePolicy,
} from "@/app/constants/policy";

const shellKeys = {
  meshShell: meshEditorialSurfacePolicy.shellBaseClassName,
  carouselShell: meshEditorialSurfacePolicy.carouselShellBaseClassName,
  caseStudyHeaderCard: caseStudyArticleShellPolicy.caseStudyHeaderCardClassName,
  servicesDialog: homepageServicesSectionPolicy.dialogClassName,
};

const cardKeys = {
  contentCard: contentCardPolicy.containerBaseClassName,
  button3DCard: button3DPolicy.variantClassName.card,
  selectedWorkTile: homepageSelectedWorkSectionPolicy.tileCardClassName,
  pulseboardFact: pulseboardCaseStudyPagePolicy.factCardClassName,
  pulseboardPerformance: pulseboardCaseStudyPagePolicy.performanceCardClassName,
};

describe("card policy keys", () => {
  it.each(Object.entries(cardKeys))("%s uses surface-card with no lift or legacy shadow", (_, className) => {
    expect(className.split(/\s+/)).toContain("surface-card");
    expect(className).not.toMatch(/-translate-y|rgb\(0 0 0|rgb\(0_0_0|shadow-\[|rounded-(xl|lg)\b|bg-gradient-to/);
  });

  it.each(Object.entries(shellKeys))("%s uses rounded-shell radius", (_, className) => {
    expect(className.split(/\s+/)).toContain("rounded-shell");
    expect(className).not.toMatch(/rounded-(xl|2xl)\b/);
  });

  it("selected-work tile keeps its focus-visible outline", () => {
    expect(homepageSelectedWorkSectionPolicy.tileCardClassName).toContain(
      "has-[.work-primary-link:focus-visible]:outline-accentPrimary",
    );
  });

  it("content card hover classes carry no lift", () => {
    expect(contentCardPolicy.linkInteractiveClassName).not.toMatch(/-translate-y/);
  });

  it("policy.ts holds no dark-theme shadow", () => {
    const source = readFileSync(new URL("./policy.ts", import.meta.url), "utf8");
    expect(source).not.toContain("rgb(0 0 0");
    expect(source).not.toContain("rgb(0_0_0");
  });
});
