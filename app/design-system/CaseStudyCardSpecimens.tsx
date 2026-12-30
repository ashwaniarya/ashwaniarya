import { LuActivity, LuFlaskConical, LuTable, LuWorkflow } from "react-icons/lu";
import { TbChartLine, TbEye } from "react-icons/tb";

import { FactCard, MetricCard, PanelCard } from "@/app/components/work/CaseStudyCards";
import { Heading } from "@/design-system/tokens/Typography";

export function CaseStudyCardSpecimens() {
  return (
    <section className="space-y-6" aria-labelledby="case-study-cards-heading">
      <Heading level="h2" id="case-study-cards-heading">
        Case study cards
      </Heading>
      <div className="space-y-2">
        <p className="text-small font-medium text-textPrimary">MetricCard: one key figure</p>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <MetricCard icon={LuTable} label="Table" value="Virtualized" context="Only visible rows in the DOM" />
          <MetricCard icon={LuActivity} label="Frames" value="In budget" context="Measured by Cypress" />
          <MetricCard
            icon={LuFlaskConical}
            label="Tests"
            value="4 tiers"
            context="Unit, two behavioural tiers and smoke"
          />
          <MetricCard icon={LuWorkflow} label="CI" value="4 jobs" context="Quality, Storybook tests, build and e2e" />
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-small font-medium text-textPrimary">FactCard: title and one line, icon optional</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FactCard
            icon={TbEye}
            title="Chart hues checked"
            description="A colour-vision deficiency check guards chart colours."
          />
          <FactCard
            icon={TbChartLine}
            title="Charts on currentColor"
            description="SVG attributes reject var(), so a wrapper class sets the colour."
          />
          <FactCard title="Unit" description="Vitest, pure logic" />
          <FactCard title="Smoke" description="Cypress e2e specs" />
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-small font-medium text-textPrimary">PanelCard: title and text, link and note optional</p>
        <div className="space-y-3">
          <PanelCard
            title="Virtualized table"
            externalLink={{ label: "Run it", href: "https://github.com/ashwaniarya" }}
          >
            Virtualized table benchmark, measured by Cypress on a production build.
          </PanelCard>
          <PanelCard
            title="Bundle budgets, enforced in CI"
            note="Date picker and Radix stay in the shell on purpose."
          >
            Set with size-limit and checked in CI for the app entry, the Overview (visx) and Calls (TanStack)
            chunks, and CSS.
          </PanelCard>
        </div>
      </div>
    </section>
  );
}
