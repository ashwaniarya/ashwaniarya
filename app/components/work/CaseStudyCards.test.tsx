import { renderToStaticMarkup } from "react-dom/server";
import { LuTarget } from "react-icons/lu";
import { describe, expect, it } from "vitest";

import { FactCard, MetricCard, PanelCard } from "./CaseStudyCards";

const metricMarkup = (value: string) =>
  renderToStaticMarkup(<MetricCard icon={LuTarget} label="Table" value={value} context="Only visible rows" />);

describe("MetricCard", () => {
  it("shows figures large and words at title size", () => {
    expect(metricMarkup("4 tiers")).toContain("sm:text-[2.5rem]");
    expect(metricMarkup("Virtualized")).toContain("text-h3");
    expect(metricMarkup("Virtualized")).not.toContain("sm:text-[2.5rem]");
  });
});

describe("FactCard", () => {
  it("renders the icon only when one is given", () => {
    expect(renderToStaticMarkup(<FactCard title="Unit" description="Vitest" />)).not.toContain("<svg");
    expect(renderToStaticMarkup(<FactCard icon={LuTarget} title="Unit" description="Vitest" />)).toContain("<svg");
  });
});

describe("PanelCard", () => {
  it("opens its link in a new tab and says so", () => {
    const markup = renderToStaticMarkup(
      <PanelCard title="Virtualized table" externalLink={{ label: "Run it", href: "https://example.com" }}>
        Measured by Cypress.
      </PanelCard>,
    );
    expect(markup).toContain('target="_blank"');
    expect(markup).toContain("(opens in a new tab)");
  });

  it("leaves out the link and note when they are not given", () => {
    const markup = renderToStaticMarkup(<PanelCard title="Bundle budgets">Checked in CI.</PanelCard>);
    expect(markup).not.toContain("<a ");
    expect(markup).not.toContain("text-caption");
  });
});
