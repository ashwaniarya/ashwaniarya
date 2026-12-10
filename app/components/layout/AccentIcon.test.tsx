import { renderToStaticMarkup } from "react-dom/server";
import { LuMail } from "react-icons/lu";
import { describe, expect, it } from "vitest";

import { CaseStudySection } from "@/app/components/work/CaseStudySection";

import { AccentIcon, resolveSectionTitleIcon } from "./AccentIcon";

describe("AccentIcon (unit)", () => {
  it("renders a decorative accent-coloured svg of the requested size", () => {
    const html = renderToStaticMarkup(<AccentIcon icon={LuMail} size={24} />);
    expect(html).toContain("<svg");
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain("text-accentPrimary");
    expect(html).toContain('width="24"');
  });

  it("defaults to 20px and falls back for unknown section titles", () => {
    expect(renderToStaticMarkup(<AccentIcon icon={LuMail} />)).toContain('width="20"');
    expect(resolveSectionTitleIcon("Anything else")).toBeTypeOf("function");
    expect(resolveSectionTitleIcon("Problem")).not.toBe(resolveSectionTitleIcon("My role"));
  });
});

describe("CaseStudySection (behaviour)", () => {
  it("puts an aria-hidden icon before the section heading", () => {
    const html = renderToStaticMarkup(
      <CaseStudySection title="Problem" titleId="problem-heading">
        body
      </CaseStudySection>,
    );
    expect(html.indexOf('<svg')).toBeGreaterThan(-1);
    expect(html.indexOf("<svg")).toBeLessThan(html.indexOf("<h2"));
    expect(html).toContain('aria-hidden="true"');
  });

  it("baseline-aligns the icon with the heading instead of stacking prose margins on it", () => {
    const html = renderToStaticMarkup(
      <CaseStudySection title="Engagement overview">body</CaseStudySection>,
    );
    expect(html).toContain('<div class="flex items-baseline gap-3">');
    expect(html).not.toContain("prose-rhythm");
    expect(html).not.toMatch(/<svg[^>]*class="[^"]*\bmt-/);
  });
});
