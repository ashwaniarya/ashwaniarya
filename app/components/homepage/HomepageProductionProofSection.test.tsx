import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import {
  homepageProductionProofMetricsConfiguration,
  homepageProductionProofSectionCopyConfiguration,
  type ProductionProofMetricRecord,
} from "@/app/config/homepageProductionProofConfiguration";
import {
  homepageProductionProofSectionPolicy,
  homepageScrollHighlightPolicy,
} from "@/app/constants/policy";

import { HomepageProductionProofSection } from "./HomepageProductionProofSection";

const renderedMarkup = renderToStaticMarkup(<HomepageProductionProofSection />);
/** Static markup escapes "&" inside arbitrary Tailwind variants. */
const asMarkup = (className: string) => className.replaceAll("&", "&amp;");

describe("HomepageProductionProofSection", () => {
  it("labels the section for assistive technology and end-to-end selectors", () => {
    expect(renderedMarkup).toContain('data-test="homepage-production-proof-section"');
    expect(renderedMarkup).toContain('aria-labelledby="homepage-outcomes-achieved-heading"');
    expect(renderedMarkup).toContain('id="homepage-outcomes-achieved-heading"');
  });

  it("renders the section heading and intro copy", () => {
    expect(renderedMarkup).toContain(homepageProductionProofSectionCopyConfiguration.sectionHeading);
    for (const introLine of homepageProductionProofSectionCopyConfiguration.sectionIntroLines) {
      expect(renderedMarkup).toContain(introLine);
    }
  });

  it("renders each configured metric once per layout (compact and wide)", () => {
    const listItemCount = renderedMarkup.match(/<li[\s>]/g)?.length ?? 0;
    expect(listItemCount).toBe(homepageProductionProofMetricsConfiguration.length * 2);
  });

  it("renders labelled, keyboard-focusable carousels with arrow and dot controls", () => {
    expect(renderedMarkup).toContain('aria-roledescription="carousel"');
    expect(renderedMarkup).toContain(
      `aria-label="${homepageProductionProofSectionCopyConfiguration.carouselLabel}"`,
    );
    expect(renderedMarkup).toContain('tabindex="0"');
    expect(renderedMarkup).toContain('aria-label="Previous page of outcomes"');
    expect(renderedMarkup).toContain('aria-label="Next page of outcomes"');
    expect(renderedMarkup).toContain('aria-label="Go to page 2 of 2"');
    expect(renderedMarkup).toContain('aria-live="polite"');
  });

  it("pages eight cards as two 2x2 pages below lg and two 3x2 pages at lg", () => {
    expect(homepageProductionProofMetricsConfiguration).toHaveLength(8);
    expect(renderedMarkup).toContain(
      'class="carousel-bleed-frame lg:hidden" data-test="outcomes-carousel" data-layout="compact" data-page-size="4" data-page-count="2"',
    );
    expect(renderedMarkup).toContain(
      'class="carousel-bleed-frame hidden lg:block" data-test="outcomes-carousel" data-layout="wide" data-page-size="6" data-page-count="2"',
    );
    expect(renderedMarkup.split('data-test="outcomes-carousel-page"').length - 1).toBe(4);
    expect(renderedMarkup.split('data-test="outcomes-carousel-controls"').length - 1).toBe(2);
    expect(renderedMarkup.split('data-test="outcomes-carousel-dot"').length - 1).toBe(4);
  });

  it("renders every metric label, value and context line", () => {
    for (const metric of homepageProductionProofMetricsConfiguration) {
      expect(renderedMarkup).toContain(metric.metricLabel);
      const contextLine = (metric as ProductionProofMetricRecord).contextLine;
      if (contextLine) expect(renderedMarkup).toContain(contextLine);
    }
  });

  it("renders a Built at pill and an In production pill on every shipped card, as text with no images", () => {
    // Two layouts are server-rendered, so each card appears twice.
    const cardCount = homepageProductionProofMetricsConfiguration.length * 2;
    expect(renderedMarkup.split('data-test="outcome-built-at-pill"').length - 1).toBe(cardCount);
    expect(renderedMarkup.split('data-test="outcome-in-production-pill"').length - 1).toBe(
      homepageProductionProofMetricsConfiguration.filter((metric) => metric.inProduction).length * 2,
    );
    for (const company of ["Cignara", "UiPath", "AIClicks", "Tap Invest"]) {
      expect(renderedMarkup).toContain(`Built at ${company}</span>`);
    }
    expect(renderedMarkup).toContain(asMarkup(homepageProductionProofSectionPolicy.metricInProductionPillClassName));
    expect(renderedMarkup).not.toMatch(/<img/);
  });

  it("does not render internal source references", () => {
    for (const metric of homepageProductionProofMetricsConfiguration) {
      if (metric.sourceReference.includes("/workspace")) {
        expect(renderedMarkup).not.toContain(metric.sourceReference);
      }
    }
  });

  it("wires the presentation policy classes rather than inline strings", () => {
    expect(renderedMarkup).toContain(asMarkup(homepageProductionProofSectionPolicy.carouselScrollerClassName));
    expect(renderedMarkup).toContain(asMarkup(homepageProductionProofSectionPolicy.carouselPageClassName));
    expect(renderedMarkup).toContain(homepageProductionProofSectionPolicy.metricLabelClassName);
    expect(renderedMarkup).toContain(homepageProductionProofSectionPolicy.metricValueClassName);
  });

  it("ships the scroll highlight hooks without a hidden state in server markup", () => {
    expect(renderedMarkup).not.toContain("data-scroll-highlight");
    expect(renderedMarkup).toContain(homepageScrollHighlightPolicy.accentBarClassName);
    expect(renderedMarkup).toContain(homepageScrollHighlightPolicy.headingClassName);
    expect(renderedMarkup).toContain(homepageScrollHighlightPolicy.keyFigureClassName);
    expect(renderedMarkup).toContain(homepageScrollHighlightPolicy.staggerItemClassName);
    expect(renderedMarkup).toContain("transition-delay:240ms");
  });

  it("puts an aria-hidden icon before the section heading and before every metric label", () => {
    const headingIndex = renderedMarkup.indexOf('id="homepage-outcomes-achieved-heading"');
    const iconBeforeHeading = renderedMarkup.lastIndexOf('<svg', headingIndex);
    expect(iconBeforeHeading).toBeGreaterThan(-1);
    expect(renderedMarkup.slice(iconBeforeHeading, headingIndex)).toContain('aria-hidden="true"');
    const labelRowMarkup = renderedMarkup.split(homepageProductionProofSectionPolicy.metricLabelRowClassName);
    for (const rowMarkup of labelRowMarkup.slice(1)) {
      expect(rowMarkup.startsWith('"><svg')).toBe(true);
    }
  });

  it("renders the metric value at 40px on wider screens", () => {
    expect(homepageProductionProofSectionPolicy.metricValueClassName).toContain("sm:text-[2.5rem]!");
    expect(homepageProductionProofSectionPolicy.metricValueClassName).toContain("tabular-nums");
  });
});
