import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import {
  button3DPolicy,
  contentCardPolicy,
  homepageSelectedWorkSectionPolicy,
  pulseboardCaseStudyPagePolicy,
} from "@/app/constants/policy";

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

  it("content card hover classes carry no lift", () => {
    expect(contentCardPolicy.linkInteractiveClassName).not.toMatch(/-translate-y/);
  });

  it("policy.ts holds no dark-theme shadow", () => {
    const source = readFileSync("app/constants/policy.ts", "utf8");
    expect(source).not.toContain("rgb(0 0 0");
    expect(source).not.toContain("rgb(0_0_0");
  });
});
