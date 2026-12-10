import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { CaseStudyProductChapterConfiguration } from "@/app/config/portfolioCaseStudiesConfiguration";
import { caseStudyProductChapterPolicy, chipPolicy } from "@/app/constants/policy";

import { CaseStudyProductChapter } from "./CaseStudyProductChapter";

const minimalProductChapter: CaseStudyProductChapterConfiguration = {
  heading: "Chapter title",
  segmentLabel: "B2B",
  bodyParagraphs: ["Body paragraph for layout test."],
  impactBullets: [],
  skills: [],
};

describe("CaseStudyProductChapter", () => {
  it("drops the left accent bar and redundant divider rules around the body", () => {
    const html = renderToStaticMarkup(
      <CaseStudyProductChapter
        chapter={{
          ...minimalProductChapter,
          productImpactSnapshot: {
            stageLabel: "Early",
            dailyReachLabel: "~1k/day",
          },
        }}
      />,
    );
    expect(
      html.startsWith(
        `<div class="${caseStudyProductChapterPolicy.shellFlexClassName}"><div class="min-w-0 flex-1">`,
      ),
    ).toBe(true);
    expect(html).toContain(
      `class="${caseStudyProductChapterPolicy.productChapterBodyStackClassName}"`,
    );
    expect(html).not.toContain("border-t");
  });

  it("keeps a single divider above skills", () => {
    const html = renderToStaticMarkup(
      <CaseStudyProductChapter
        chapter={{ ...minimalProductChapter, skills: ["TypeScript"] }}
      />,
    );
    expect(html.match(/border-t/g)).toHaveLength(1);
  });

  it("puts impact and skills under one divider, impact as icon rows before the chips", () => {
    const html = renderToStaticMarkup(
      <CaseStudyProductChapter
        chapter={{
          ...minimalProductChapter,
          impactBullets: ["One request instead of many."],
          skills: ["TypeScript", "Postgres"],
        }}
      />,
    );
    expect(html.match(/border-t/g)).toHaveLength(1);
    const footHtml = html.slice(
      html.indexOf(`class="${caseStudyProductChapterPolicy.productChapterFootClassName}"`),
    );
    expect(footHtml).toContain("Impact</h4>");
    expect(footHtml).not.toContain("list-disc");
    expect(footHtml.indexOf("One request instead of many.")).toBeLessThan(
      footHtml.indexOf("TypeScript"),
    );
    expect(footHtml).toContain('aria-label="Skills"');
    expect(footHtml).toContain(caseStudyProductChapterPolicy.productChapterSkillsListClassName);
  });

  it("renders the segment label as the shared neutral chip next to the title", () => {
    const html = renderToStaticMarkup(<CaseStudyProductChapter chapter={minimalProductChapter} />);
    expect(html).toContain(`<span class="${chipPolicy.neutralClassName}">B2B</span>`);
    expect(html).not.toContain("rounded-full");
  });

  it("renders introduction sections as h4 headings with body text before bodyParagraphs", () => {
    const html = renderToStaticMarkup(
      <CaseStudyProductChapter
        chapter={{
          ...minimalProductChapter,
          introductionSections: [
            { sectionHeading: "Overview", sectionBody: "Overview body copy." },
            { sectionHeading: "Problem", sectionBody: "Problem body copy." },
            { sectionHeading: "My role", sectionBody: "My role body copy." },
          ],
          bodyParagraphs: ["Technical paragraph one."],
        }}
      />,
    );
    expect(html).toContain("<h4");
    expect(html).toContain("Overview</h4>");
    expect(html).toContain("Problem</h4>");
    expect(html).toContain("My role</h4>");
    expect(html).toContain("Overview body copy.");
    expect(html).toContain("Problem body copy.");
    expect(html).toContain("My role body copy.");
    expect(html).toContain("Technical paragraph one.");
    expect(html).toContain(
      `class="${caseStudyProductChapterPolicy.productChapterIntroductionOuterStackClassName}"`,
    );
    expect(html).toContain(
      caseStudyProductChapterPolicy.productChapterIntroductionSectionBlockClassName,
    );
    expect(html).toContain(
      caseStudyProductChapterPolicy.productChapterIntroductionHeadingClassName,
    );
    expect(html.match(/<svg[^>]*aria-hidden="true"/g)).toHaveLength(3);
    const introductionHtml = html.slice(
      html.indexOf(
        `<div class="${caseStudyProductChapterPolicy.productChapterIntroductionOuterStackClassName}">`,
      ),
      html.indexOf("Technical paragraph one."),
    );
    const introductionClassNames = [...introductionHtml.matchAll(/class="([^"]*)"/g)];
    expect(introductionClassNames.length).toBeGreaterThan(0);
    for (const [, className] of introductionClassNames) {
      expect(className).not.toMatch(/(^|\s)(border|bg-|rounded|p-\d|px-|py-)/);
    }
  });
});
