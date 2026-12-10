import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import {
  button3DPolicy,
  caseStudyArticleShellPolicy,
  caseStudyProductChapterPolicy,
  chipPolicy,
  contentCardPolicy,
  homepageExperienceSectionPolicy,
  homepageSelectedWorkSectionPolicy,
  homepageServicesSectionPolicy,
  meshEditorialSurfacePolicy,
  homepageProductionProofSectionPolicy,
  homepageTechnologyStackSectionPolicy,
  pulseboardCaseStudyPagePolicy,
  siteHeaderNavigationPolicy,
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
  productChapterCard: caseStudyProductChapterPolicy.shellFlexClassName,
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

  it("content card carries no lift", () => {
    expect(contentCardPolicy.containerBaseClassName).not.toMatch(/-translate-y/);
  });

  it("policy.ts holds no dark-theme shadow", () => {
    const source = readFileSync(new URL("./policy.ts", import.meta.url), "utf8");
    expect(source).not.toContain("rgb(0 0 0");
    expect(source).not.toContain("rgb(0_0_0");
  });
});

const primaryButtonKeys = {
  button3DPrimary: button3DPolicy.variantClassName.primary,
  servicesSubmit: homepageServicesSectionPolicy.submitButtonClassName,
  servicesBookLink: homepageServicesSectionPolicy.bookLinkClassName,
};

const secondaryButtonKeys = {
  button3DPillLink: button3DPolicy.variantClassName.pillLink,
  headerPhonePill: siteHeaderNavigationPolicy.phoneCallToActionPillClassName,
};

const iconButtonKeys = {
  selectedWorkScroll: homepageSelectedWorkSectionPolicy.scrollControlButtonClassName,
  proofCarouselArrow: homepageProductionProofSectionPolicy.carouselArrowButtonClassName,
  servicesDialogClose: homepageServicesSectionPolicy.dialogCloseButtonClassName,
};

describe("button policy keys", () => {
  it.each(Object.entries(primaryButtonKeys))("%s uses button-primary", (_, className) => {
    expect(className.split(/\s+/)).toContain("button-primary");
  });

  it.each(Object.entries(secondaryButtonKeys))("%s uses button-secondary", (_, className) => {
    expect(className.split(/\s+/)).toContain("button-secondary");
  });

  it.each(Object.entries(iconButtonKeys))("%s uses button-icon", (_, className) => {
    expect(className.split(/\s+/)).toContain("button-icon");
  });

  it.each(Object.entries({ ...primaryButtonKeys, ...secondaryButtonKeys, ...iconButtonKeys }))(
    "%s carries no pill radius, blur or accent fill",
    (_, className) => {
      expect(className).not.toMatch(/rounded-full|backdrop-blur|bg-accentPrimary|hover:bg-/);
    },
  );

  it("the three icon button keys are identical", () => {
    const [first, ...rest] = Object.values(iconButtonKeys);
    for (const className of rest) expect(className).toBe(first);
  });
});

describe("chip and input policy keys", () => {
  const neutralChipKeys = {
    technologyItemRow: homepageTechnologyStackSectionPolicy.technologyItemRowClassName,
    experienceEngagementTag: homepageExperienceSectionPolicy.timelineEngagementTagClassName,
    selectedWorkStackChip: homepageSelectedWorkSectionPolicy.stackChipClassName,
    productionProofBuiltAt: homepageProductionProofSectionPolicy.metricBuiltAtPillClassName,
    servicesTag: homepageServicesSectionPolicy.tagClassName,
  };
  const accentChipKeys = {
    productionProofInProduction: homepageProductionProofSectionPolicy.metricInProductionPillClassName,
    pulseboardHighlighted: pulseboardCaseStudyPagePolicy.highlightedChipClassName,
  };

  it.each(Object.entries(neutralChipKeys))("%s uses the neutral chip", (_, className) => {
    expect(className).toContain(chipPolicy.neutralClassName);
  });

  it.each(Object.entries(accentChipKeys))("%s uses the accent chip", (_, className) => {
    expect(className).toContain(chipPolicy.accentClassName);
  });

  it("neutral chip is a tokenised borderless chip", () => {
    expect(chipPolicy.neutralClassName).toContain("rounded-chip");
    expect(chipPolicy.neutralClassName).not.toContain("border");
  });

  it("form input uses control radius, default border, surface fill and a focus state", () => {
    const className = homepageServicesSectionPolicy.fieldInputClassName;
    expect(className).toContain("rounded-control");
    expect(className).toContain("border-textMuted");
    expect(className).toContain("bg-surface");
    expect(className).toContain("focus-visible:");
    expect(className).not.toContain("textSecondary/50");
  });
});
